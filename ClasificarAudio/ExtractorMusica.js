// ============================================================================
// ClasificarAudio/ExtractorMusica.js
// Extractor de metadatos de audio usando ffprobe/ffmpeg.
//
// - No hace require de ProcesosCore.js: recibe los binarios por parámetro.
// - Salida SIEMPRE serializable a JSON.
// - Versión reducida (default): duracion, artista, album, titulo, portada.
// - Versión completa: todo lo que ffprobe exponga, normalizado.
// - Portada: base64 si conPortada === true; null si no.
// ============================================================================

const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

// ============================================================================
// CATALOGO DE ERRORES
// ============================================================================
const ERRORES_EXTRACTOR = {
    PERMISO_DENEGADO: 'E_PERMISO',
    ARCHIVO_DANADO:   'E_DANADO',
    RUTA_INVALIDA:    'E_RUTA',
    FFPROBE_FALLO:    'E_FFPROBE',
    DESCONOCIDO:      'E_DESCONOCIDO'
};

// ============================================================================
// DEFAULTS DE AJUSTES
// ============================================================================
const AJUSTES_DEFAULT = {
    conPortada: false,
    verExtracion: 'reducida' // 'reducida' | 'completa'
};

function normalizarAjustes(ajust) {
    const a = (ajust && typeof ajust === 'object') ? ajust : {};
    const ver = (a.verExtracion === 'completa') ? 'completa' : 'reducida';
    return {
        conPortada: a.conPortada === true,
        verExtracion: ver
    };
}

function normalizarBinarios(binarios) {
    const b = (binarios && typeof binarios === 'object') ? binarios : {};
    return {
        ffmpeg:  typeof b.ffmpeg  === 'string' && b.ffmpeg.trim()  ? b.ffmpeg.trim()  : null,
        ffprobe: typeof b.ffprobe === 'string' && b.ffprobe.trim() ? b.ffprobe.trim() : null
    };
}

// ============================================================================
// HELPER: ejecutar ffprobe y devolver { ok, stdout, stderr, exitCode, error }
// ============================================================================
function ejecutarFFProbe(rutaArchivo, binarios, timeoutMs = 25000) {
    return new Promise((resolve) => {
        const args = [
            '-v', 'quiet',
            '-print_format', 'json',
            '-show_format',
            '-show_streams',
            rutaArchivo
        ];

        let terminado = false;
        const child = execFile(
            binarios.ffprobe,
            args,
            { timeout: timeoutMs, maxBuffer: 1024 * 1024 * 50 },
            (error, stdout, stderr) => {
                if (terminado) return;
                terminado = true;

                if (error) {
                    resolve({
                        ok: false,
                        stdout: stdout || '',
                        stderr: stderr || '',
                        exitCode: typeof error.code === 'number' ? error.code : null,
                        error
                    });
                    return;
                }

                resolve({
                    ok: true,
                    stdout: stdout || '',
                    stderr: stderr || '',
                    exitCode: 0,
                    error: null
                });
            }
        );

        // Si el binario no existe, execFile dispara error en el callback.
        // Si el timeout salta, también.
        child.on('error', (err) => {
            if (terminado) return;
            terminado = true;
            resolve({
                ok: false,
                stdout: '',
                stderr: '',
                exitCode: null,
                error: err
            });
        });
    });
}

// ============================================================================
// HELPER: parsear la salida JSON de ffprobe
// ============================================================================
function parsearSalidaFFProbe(stdout) {
    if (!stdout || typeof stdout !== 'string') return null;
    try {
        const data = JSON.parse(stdout);
        if (!data || typeof data !== 'object') return null;
        return data;
    } catch (e) {
        return null;
    }
}

// ============================================================================
// HELPER: normalizar strings (trim, null si vacio)
// ============================================================================
function limpiarString(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    return s.length ? s : null;
}

// ============================================================================
// HELPER: normalizar numero
// ============================================================================
function limpiarNumero(v) {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
}

// ============================================================================
// HELPER: extraer el primer stream de audio
// ============================================================================
function obtenerStreamAudio(data) {
    if (!data || !Array.isArray(data.streams)) return null;
    return data.streams.find(s => s && s.codec_type === 'audio') || null;
}

// ============================================================================
// HELPER: obtener tags combinados (format.tags + stream.tags)
// ============================================================================
function obtenerTags(data) {
    const tags = {};
    const ft = (data && data.format && data.format.tags) || {};
    const st = {};
    const stream = obtenerStreamAudio(data);
    if (stream && stream.tags) {
        Object.assign(st, stream.tags);
    }
    // Los tags del stream pisan a los de format si existen (suelen ser más específicos)
    Object.assign(tags, ft, st);

    // Normalizar claves a minúsculas para búsquedas
    const norm = {};
    for (const k of Object.keys(tags)) {
        norm[String(k).toLowerCase()] = tags[k];
    }
    return norm;
}

// ============================================================================
// HELPER: buscar tag por varias claves posibles
// ============================================================================
function buscarTag(tags, claves) {
    for (const k of claves) {
        const v = tags[k];
        if (v !== undefined && v !== null && String(v).trim() !== '') {
            return v;
        }
    }
    return null;
}

// ============================================================================
// HELPER: extraer portada en base64 desde ffmpeg
// Devuelve { ok, base64, mime } o { ok: false }
// ============================================================================
function extraerPortadaBase64(rutaArchivo, binarios, timeoutMs = 25000) {
    return new Promise((resolve) => {
        // ffmpeg -v quiet -i archivo -an -vcodec copy -f image2pipe -
        // Esto saca la imagen embebida (si existe) por stdout.
        const args = [
            '-v', 'quiet',
            '-i', rutaArchivo,
            '-an',
            '-vcodec', 'copy',
            '-f', 'image2pipe',
            '-'
        ];

        let terminado = false;
        const child = execFile(
            binarios.ffmpeg,
            args,
            { timeout: timeoutMs, maxBuffer: 1024 * 1024 * 50, encoding: 'buffer' },
            (error, stdout, stderr) => {
                if (terminado) return;
                terminado = true;

                if (error || !stdout || stdout.length === 0) {
                    resolve({ ok: false, base64: null, mime: null });
                    return;
                }

                const buf = Buffer.isBuffer(stdout) ? stdout : Buffer.from(stdout);
                if (buf.length === 0) {
                    resolve({ ok: false, base64: null, mime: null });
                    return;
                }

                const mime = detectarMimeImagen(buf);
                resolve({
                    ok: true,
                    base64: buf.toString('base64'),
                    mime: mime
                });
            }
        );

        child.on('error', () => {
            if (terminado) return;
            terminado = true;
            resolve({ ok: false, base64: null, mime: null });
        });
    });
}

// ============================================================================
// HELPER: detectar MIME por magic bytes
// ============================================================================
function detectarMimeImagen(buf) {
    if (!buf || buf.length < 4) return null;
    // JPEG: FF D8 FF
    if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return 'image/jpeg';
    // PNG: 89 50 4E 47
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) return 'image/png';
    // GIF: 47 49 46
    if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) return 'image/gif';
    // WEBP: RIFF....WEBP
    if (buf.length >= 12 &&
        buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
        buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) {
        return 'image/webp';
    }
    // BMP: 42 4D
    if (buf[0] === 0x42 && buf[1] === 0x4D) return 'image/bmp';
    return null;
}

// ============================================================================
// HELPER: clasificar error de ffprobe en codigo de la base
// ============================================================================
function clasificarErrorFFProbe(resultado) {
    const stderr = String(resultado.stderr || '');
    const msg = resultado.error ? String(resultado.error.message || '') : '';
    const combinado = (stderr + ' ' + msg).toLowerCase();

    if (combinado.includes('no such file') || combinado.includes('enoent')) {
        return ERRORES_EXTRACTOR.RUTA_INVALIDA;
    }
    if (combinado.includes('permission denied') || combinado.includes('eacces') || combinado.includes('eperm')) {
        return ERRORES_EXTRACTOR.PERMISO_DENEGADO;
    }
    if (
        combinado.includes('invalid data') ||
        combinado.includes('moov atom') ||
        combinado.includes('could not find codec') ||
        combinado.includes('invalid argument') ||
        combinado.includes('error while decoding')
    ) {
        return ERRORES_EXTRACTOR.ARCHIVO_DANADO;
    }
    if (resultado.exitCode === null && resultado.error) {
        // No se pudo lanzar el binario o timeout
        return ERRORES_EXTRACTOR.FFPROBE_FALLO;
    }
    if (resultado.exitCode !== 0) {
        return ERRORES_EXTRACTOR.FFPROBE_FALLO;
    }
    return ERRORES_EXTRACTOR.DESCONOCIDO;
}

// ============================================================================
// HELPER: comprobar acceso al archivo antes de lanzar ffprobe
// Devuelve null si ok, o { codigo, mensaje } si falla.
// ============================================================================
function comprobarAccesoArchivo(rutaArchivo) {
    try {
        fs.accessSync(rutaArchivo, fs.constants.R_OK);
        return null;
    } catch (e) {
        const code = e && e.code ? e.code : '';
        if (code === 'ENOENT') {
            return {
                codigo: ERRORES_EXTRACTOR.RUTA_INVALIDA,
                mensaje: 'El archivo no existe o la ruta es inválida'
            };
        }
        if (code === 'EACCES' || code === 'EPERM') {
            return {
                codigo: ERRORES_EXTRACTOR.PERMISO_DENEGADO,
                mensaje: 'Permiso denegado al acceder al archivo'
            };
        }
        return {
            codigo: ERRORES_EXTRACTOR.DESCONOCIDO,
            mensaje: e && e.message ? e.message : 'Error accediendo al archivo'
        };
    }
}

// ============================================================================
// CONSTRUIR DATOS REDUCIDOS
// ============================================================================
function construirDatosReducidos(data, tags, portada) {
    const stream = obtenerStreamAudio(data);
    const duracionRaw = (data && data.format && data.format.duration)
        || (stream && stream.duration)
        || null;

    return {
        duracion: limpiarNumero(duracionRaw),
        artista:  limpiarString(buscarTag(tags, ['artist', 'album_artist', 'albumartist'])),
        album:    limpiarString(buscarTag(tags, ['album'])),
        titulo:   limpiarString(buscarTag(tags, ['title'])),
        portada:  portada || null
    };
}

// ============================================================================
// CONSTRUIR DATOS COMPLETOS
// ============================================================================
function construirDatosCompletos(data, tags, portada) {
    const base = construirDatosReducidos(data, tags, portada);
    const stream = obtenerStreamAudio(data);

    const fechaRaw = buscarTag(tags, ['date', 'year', 'creation_time']);
    let anio = null;
    let fecha = null;
    if (fechaRaw) {
        fecha = limpiarString(fechaRaw);
        const m = String(fecha).match(/(\d{4})/);
        if (m) anio = parseInt(m[1], 10);
    }

    return {
        ...base,
        pista:         limpiarNumero(buscarTag(tags, ['track', 'tracknumber', 'track_number'])),
        disco:         limpiarNumero(buscarTag(tags, ['disc', 'discnumber', 'disc_number'])),
        comentarios:   limpiarString(buscarTag(tags, ['comment', 'comments', 'description'])),
        genero:        limpiarString(buscarTag(tags, ['genre'])),
        anio:          anio,
        fecha:         fecha,
        frecuencia:    stream ? limpiarNumero(stream.sample_rate) : null,
        canales:       stream ? limpiarNumero(stream.channels) : null,
        codec:         stream ? limpiarString(stream.codec_name) : null,
        bitrate:       stream ? limpiarNumero(stream.bit_rate) : limpiarNumero(data && data.format && data.format.bit_rate),
        contribuidor:  limpiarString(buscarTag(tags, ['composer', 'contributor', 'publisher', 'encoded_by', 'encoder', 'organization', 'copyright'])),
        albumArtista:  limpiarString(buscarTag(tags, ['album_artist', 'albumartist']))
    };
}

// ============================================================================
// FUNCION PRINCIPAL
// ============================================================================
async function extraerMusica(rutaArchivo, ajust, binarios) {
    const t0 = Date.now();
    const ajustNorm = normalizarAjustes(ajust);
    const binNorm = normalizarBinarios(binarios);

    const metaBase = {
        ruta: rutaArchivo,
        verExtracion: ajustNorm.verExtracion,
        conPortada: ajustNorm.conPortada,
        duracionMs: 0
    };

        // 0. Validar binarios (no hay fallback a PATH)
    if (!binNorm.ffprobe) {
        return {
            ok: false,
            error: {
                codigo: ERRORES_EXTRACTOR.FFPROBE_FALLO,
                mensaje: 'No se proporcionó la ruta de ffprobe en binarios'
            },
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }
    if (ajustNorm.conPortada && !binNorm.ffmpeg) {
        return {
            ok: false,
            error: {
                codigo: ERRORES_EXTRACTOR.FFPROBE_FALLO,
                mensaje: 'No se proporcionó la ruta de ffmpeg en binarios (requerido para conPortada)'
            },
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }

    // 1. Validar ruta
    if (!rutaArchivo || typeof rutaArchivo !== 'string') {
        return {
            ok: false,
            error: {
                codigo: ERRORES_EXTRACTOR.RUTA_INVALIDA,
                mensaje: 'rutaArchivo inválida o vacía'
            },
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }

    // 2. Comprobar acceso al archivo
    const accesoErr = comprobarAccesoArchivo(rutaArchivo);
    if (accesoErr) {
        return {
            ok: false,
            error: accesoErr,
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }

    // 3. Ejecutar ffprobe
    const probe = await ejecutarFFProbe(rutaArchivo, binNorm);
    if (!probe.ok) {
        const codigo = clasificarErrorFFProbe(probe);
        return {
            ok: false,
            error: {
                codigo,
                mensaje: 'ffprobe falló al procesar el archivo',
                detalle: {
                    exitCode: probe.exitCode,
                    stderr: (probe.stderr || '').slice(0, 500)
                }
            },
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }

    // 4. Parsear salida
    const data = parsearSalidaFFProbe(probe.stdout);
    if (!data) {
        return {
            ok: false,
            error: {
                codigo: ERRORES_EXTRACTOR.ARCHIVO_DANADO,
                mensaje: 'La salida de ffprobe no es JSON válido'
            },
            datos: null,
            meta: { ...metaBase, duracionMs: Date.now() - t0 }
        };
    }

    // 5. Tags
    const tags = obtenerTags(data);

    // 6. Portada (solo si conPortada === true)
    let portada = null;
    let portadaMime = null;
    if (ajustNorm.conPortada) {
        const p = await extraerPortadaBase64(rutaArchivo, binNorm);
        if (p.ok) {
            portada = p.base64;
            portadaMime = p.mime;
        }
    }

    // 7. Construir datos según versión
    const datos = (ajustNorm.verExtracion === 'completa')
        ? construirDatosCompletos(data, tags, portada)
        : construirDatosReducidos(data, tags, portada);

    const metaFinal = {
        ...metaBase,
        duracionMs: Date.now() - t0
    };
    if (portadaMime) metaFinal.portadaMime = portadaMime;

    return {
        ok: true,
        error: null,
        datos,
        meta: metaFinal
    };
}

// ============================================================================
// EXPORTS
// ============================================================================
module.exports = {
    extraerMusica,

    // Catálogo y defaults
    ERRORES_EXTRACTOR,
    AJUSTES_DEFAULT,
    normalizarAjustes,
    normalizarBinarios,

    // Helpers para debug / tests
    ejecutarFFProbe,
    parsearSalidaFFProbe,
    obtenerStreamAudio,
    obtenerTags,
    buscarTag,
    extraerPortadaBase64,
    detectarMimeImagen,
    clasificarErrorFFProbe,
    comprobarAccesoArchivo,
    construirDatosReducidos,
    construirDatosCompletos,
    limpiarString,
    limpiarNumero
};