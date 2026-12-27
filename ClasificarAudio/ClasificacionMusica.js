// ============================================================================
// ClasificarAudio/ClasificacionMusica.js
// Orquestador central de música.
//
// - Recibe: ruta, ajustes (conPortada, verExtracion), binarios
// - Llama a ExtractorMusica y LimpiezaMusica
// - Devuelve un objeto serializable con metadatos limpios y extraídos
// ============================================================================

const fs = require('fs');
const path = require('path');
const Extractor = require('./ExtractorMusica.js');
const Limpieza = require('./LimpiezaMusica.js');
// ============================================================================
// CONSTANTES
// ============================================================================
const NO_ENCONTRADO = 'No se encontro';
const NO_ENCONTRADO_VERSION = 'No encontrado';
const NO_VERSION_COMPLETA = 'No esta activado la version completa';

const CAMPOS_COMPLETA = [
    'genero', 'anio', 'pista', 'disco', 'comentarios',
    'frecuencia', 'canales', 'codec', 'bitrate',
    'contribuidor', 'albumArtista'
];

const VERSIONES_CONOCIDAS = [
    'Official', 'Remix', 'Live', 'Acoustic', 'Cover',
    'Radio Edit', 'Extended', 'Instrumental', 'Karaoke',
    'Remastered', 'Deluxe', 'Explicit', 'Clean', 'Uncensored',
    'Visualizer', 'Lyric', 'Audio'
];

// ============================================================================
// HELPERS
// ============================================================================
function limpiarString(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    return s.length ? s : null;
}
// ============================================================================
// MIME DE PORTADA
// Centraliza el MIME de la portada. Lo toma de la extracción si existe;
// si no, cae a image/jpeg.
// ============================================================================
function obtenerPortadaMime(extraccionMeta) {
    if (extraccionMeta && typeof extraccionMeta.portadaMime === 'string' && extraccionMeta.portadaMime.trim()) {
        return extraccionMeta.portadaMime.trim();
    }
    return 'image/jpeg';
}
function formatearTamano(bytes) {
    if (bytes === null || bytes === undefined || isNaN(bytes)) return '0 B';
    const unidades = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0;
    let n = Number(bytes);
    while (n >= 1024 && i < unidades.length - 1) {
        n /= 1024;
        i++;
    }
    const decimales = i === 0 ? 0 : 2;
    return n.toFixed(decimales) + ' ' + unidades[i];
}

function formatearDuracion(segundos) {
    if (segundos === null || segundos === undefined || isNaN(segundos)) return '00:00';
    const total = Math.round(Number(segundos));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (x) => String(x).padStart(2, '0');
    if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
    return `${pad(m)}:${pad(s)}`;
}

function obtenerFechaCreacion(ruta) {
    try {
        const stats = fs.statSync(ruta);
        const fecha = stats.birthtime;
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = String(fecha.getFullYear()).slice(-2);
        return `${dia}-${mes}-${anio}`;
    } catch (e) {
        return null;
    }
}

function obtenerTamano(ruta) {
    try {
        const stats = fs.statSync(ruta);
        return stats.size;
    } catch (e) {
        return 0;
    }
}

function obtenerFormato(ruta) {
    const ext = path.extname(ruta).replace('.', '').toUpperCase();
    return ext || 'DESCONOCIDO';
}

// ============================================================================
// DETECTAR ARTISTA POSTIZO
// Regla no escrita: "Artista - Titulo" o "Artista _ Titulo".
// El primer separador ( - , - , _ ,  _ ) marca el corte.
// Devuelve { artistaPostizo, nombreSinPostizo } o { artistaPostizo: null, nombreSinPostizo: nombre }
// ============================================================================
function detectarArtistaPostizo(nombreSinExt) {
    if (!nombreSinExt) return { artistaPostizo: null, nombreSinPostizo: nombreSinExt };

    // Buscar el primer separador: " - ", "-", " _ ", "_"
    // Prioridad: " - " (guion con espacios) primero, luego " -", "- ", "_"
    const separadores = [' - ', ' -', '- ', '_', '-'];
    let idx = -1;
    let sepLen = 0;

    for (const sep of separadores) {
        const i = nombreSinExt.indexOf(sep);
        if (i > 0 && (idx === -1 || i < idx)) {
            idx = i;
            sepLen = sep.length;
        }
    }

    if (idx <= 0) {
        return { artistaPostizo: null, nombreSinPostizo: nombreSinExt };
    }

    const artistaPostizo = nombreSinExt.substring(0, idx).trim();
    const nombreSinPostizo = nombreSinExt.substring(idx + sepLen).trim();

    if (!artistaPostizo || !nombreSinPostizo) {
        return { artistaPostizo: null, nombreSinPostizo: nombreSinExt };
    }

    return { artistaPostizo, nombreSinPostizo };
}

// ============================================================================
// DETECTAR VERSION
// Se busca en el nombre original (sin extensión).
// ============================================================================
function detectarVersion(nombreOriginalSinExt) {
    if (!nombreOriginalSinExt) return NO_ENCONTRADO_VERSION;
    const nombre = String(nombreOriginalSinExt);

    for (const v of VERSIONES_CONOCIDAS) {
        const re = new RegExp(`\\b${v.replace(/\s+/g, '\\s*')}\\b`, 'i');
        if (re.test(nombre)) return v;
    }
    return NO_ENCONTRADO_VERSION;
}

// ============================================================================
// CONSTRUIR METADATOS
// ============================================================================
function construirMetadatosExtraidos(extraccionDatos, nombreOriginalSinExt) {
    const d = extraccionDatos || {};
    return {
        titulo: limpiarString(d.titulo) || nombreOriginalSinExt || NO_ENCONTRADO,
        artist: limpiarString(d.artista) || NO_ENCONTRADO,
        album: limpiarString(d.album) || NO_ENCONTRADO,
        artistSecundario: limpiarString(d.artistSecundario) || NO_ENCONTRADO,
        genero: limpiarString(d.genero) || NO_ENCONTRADO,
        anio: limpiarString(d.anio) || NO_ENCONTRADO,
        pista: limpiarString(d.pista) || NO_ENCONTRADO,
        disco: limpiarString(d.disco) || NO_ENCONTRADO,
        comentarios: limpiarString(d.comentarios) || NO_ENCONTRADO,
        frecuencia: limpiarString(d.frecuencia) || NO_ENCONTRADO,
        canales: limpiarString(d.canales) || NO_ENCONTRADO,
        codec: limpiarString(d.codec) || NO_ENCONTRADO,
        bitrate: limpiarString(d.bitrate) || NO_ENCONTRADO,
        contribuidor: limpiarString(d.contribuidor) || NO_ENCONTRADO,
        albumArtista: limpiarString(d.albumArtista) || NO_ENCONTRADO
    };
}

function construirMetadatosLimpio(datosLimpiados, extraccionDatos, verExtracion) {
    const dl = datosLimpiados || {};
    const d = extraccionDatos || {};

    const base = {
        titulo: limpiarString(dl.titulo) || limpiarString(dl.nombre) || NO_ENCONTRADO,
        artist: limpiarString(dl.artist) || limpiarString(dl.artistPostizo) || NO_ENCONTRADO,
        album: limpiarString(dl.album) || NO_ENCONTRADO,
        artistSecundario: limpiarString(dl.artistSecundario) || NO_ENCONTRADO
    };

    if (verExtracion !== 'completa') {
        for (const campo of CAMPOS_COMPLETA) {
            base[campo] = NO_VERSION_COMPLETA;
        }
        return base;
    }

    // Versión completa: limpiar cada campo (si existe en datosLimpiados, si no del extraído)
    base.genero = limpiarString(d.genero) || NO_ENCONTRADO;
    base.anio = limpiarString(d.anio) || NO_ENCONTRADO;
    base.pista = limpiarString(d.pista) || NO_ENCONTRADO;
    base.disco = limpiarString(d.disco) || NO_ENCONTRADO;
    base.comentarios = limpiarString(d.comentarios) || NO_ENCONTRADO;
    base.frecuencia = limpiarString(d.frecuencia) || NO_ENCONTRADO;
    base.canales = limpiarString(d.canales) || NO_ENCONTRADO;
    base.codec = limpiarString(d.codec) || NO_ENCONTRADO;
    base.bitrate = limpiarString(d.bitrate) || NO_ENCONTRADO;
    base.contribuidor = limpiarString(d.contribuidor) || NO_ENCONTRADO;
    base.albumArtista = limpiarString(d.albumArtista) || NO_ENCONTRADO;

    return base;
}

// ============================================================================
// FUNCION PRINCIPAL
// ============================================================================
async function clasificarMusica(rutaArchivo, ajustes, binarios) {
    // Validación básica de ruta
    if (!rutaArchivo || typeof rutaArchivo !== 'string') {
        return {
            ok: false,
            error: {
                etapa: 'extrayendo',
                codigo: 'E_RUTA',
                mensaje: 'rutaArchivo inválida o vacía'
            },
            NombreOriginal: null,
            NombreLimpio: null,
            Portada: null,
            MetadatosLimpio: null,
            MetadatosExtraidos: null,
            FechaDeCreacion: null,
            Tamano: '0 B',
            Formato: 'DESCONOCIDO',
            ruta: rutaArchivo || null,
            duracion: '00:00',
            version: NO_ENCONTRADO_VERSION
        };
    }

    const nombreOriginal = path.basename(rutaArchivo);
    const ext = path.extname(nombreOriginal);
    const nombreOriginalSinExt = ext ? nombreOriginal.slice(0, -ext.length) : nombreOriginal;

    // 1. Extraer con ExtractorMusica
    let extraccion;
    try {
        extraccion = await Extractor.extraerMusica(rutaArchivo, ajustes, binarios);
    } catch (e) {
        return {
            ok: false,
            error: {
                etapa: 'extrayendo',
                codigo: 'E_EXTRACCION',
                mensaje: e && e.message ? e.message : 'Error en extracción'
            },
            NombreOriginal: nombreOriginal,
            NombreLimpio: null,
            Portada: null,
            MetadatosLimpio: null,
            MetadatosExtraidos: null,
            FechaDeCreacion: null,
            Tamano: '0 B',
            Formato: obtenerFormato(rutaArchivo),
            ruta: rutaArchivo,
            duracion: '00:00',
            version: NO_ENCONTRADO_VERSION
        };
    }

    if (!extraccion.ok) {
        return {
            ok: false,
            error: {
                etapa: 'extrayendo',
                codigo: extraccion.error && extraccion.error.codigo,
                mensaje: extraccion.error && extraccion.error.mensaje,
                detalle: extraccion.error && extraccion.error.detalle
            },
            NombreOriginal: nombreOriginal,
            NombreLimpio: null,
            Portada: null,
            MetadatosLimpio: null,
            MetadatosExtraidos: null,
            FechaDeCreacion: obtenerFechaCreacion(rutaArchivo),
            Tamano: formatearTamano(obtenerTamano(rutaArchivo)),
            Formato: obtenerFormato(rutaArchivo),
            ruta: rutaArchivo,
            duracion: '00:00',
            version: NO_ENCONTRADO_VERSION
        };
    }

    const datosExtraidos = extraccion.datos || {};
    const verExtracion = (extraccion.meta && extraccion.meta.verExtracion) || 'reducida';
    const portadaMime = obtenerPortadaMime(extraccion.meta);

   // 2. Detectar artista del nombre SIEMPRE (para quitar el prefijo de NombreLimpio)
    let artistaPostizo = null;
    let nombreSinPostizo = nombreOriginalSinExt;

    const det = detectarArtistaPostizo(nombreOriginalSinExt);
    if (det.artistaPostizo) {
        artistaPostizo = det.artistaPostizo;
        nombreSinPostizo = det.nombreSinPostizo;
    }

    // 3. Llamar a LimpiezaMusica
    const datosEntrantesLimpieza = {
        nombre: nombreSinPostizo,
        titulo: datosExtraidos.titulo || nombreOriginalSinExt,
        artist: datosExtraidos.artista || artistaPostizo,
        album: datosExtraidos.album || null,
        artistSecundario: datosExtraidos.artistSecundario || null,
        artistPostizo: artistaPostizo || null
    };

    let limpieza;
    try {
        limpieza = Limpieza.limpiarMusica(rutaArchivo, datosEntrantesLimpieza);
    } catch (e) {
        return {
            ok: false,
            error: {
                etapa: 'limpiando',
                codigo: 'E_LIMPIEZA',
                mensaje: e && e.message ? e.message : 'Error en limpieza'
            },
            NombreOriginal: nombreOriginal,
            NombreLimpio: null,
            Portada: datosExtraidos.portada || null,
            MetadatosLimpio: null,
            MetadatosExtraidos: null,
            FechaDeCreacion: obtenerFechaCreacion(rutaArchivo),
            Tamano: formatearTamano(obtenerTamano(rutaArchivo)),
            Formato: obtenerFormato(rutaArchivo),
            ruta: rutaArchivo,
            duracion: formatearDuracion(datosExtraidos.duracion),
            version: NO_ENCONTRADO_VERSION
        };
    }

    if (!limpieza.ok) {
        return {
            ok: false,
            error: {
                etapa: 'limpiando',
                codigo: limpieza.error && limpieza.error.codigo,
                mensaje: limpieza.error && limpieza.error.mensaje
            },
            NombreOriginal: nombreOriginal,
            NombreLimpio: null,
            Portada: datosExtraidos.portada || null,
            MetadatosLimpio: null,
            MetadatosExtraidos: null,
            FechaDeCreacion: obtenerFechaCreacion(rutaArchivo),
            Tamano: formatearTamano(obtenerTamano(rutaArchivo)),
            Formato: obtenerFormato(rutaArchivo),
            ruta: rutaArchivo,
            duracion: formatearDuracion(datosExtraidos.duracion),
            version: NO_ENCONTRADO_VERSION
        };
    }

    // 4. Construir metadatos
    const metadatosExtraidos = construirMetadatosExtraidos(datosExtraidos, nombreOriginalSinExt);
    const metadatosLimpio = construirMetadatosLimpio(
        limpieza.DatosLimpiados,
        datosExtraidos,
        verExtracion
    );

    // 5. Construir salida final
    const version = detectarVersion(nombreOriginalSinExt);
    const duracion = formatearDuracion(datosExtraidos.duracion);
    const fechaCreacion = obtenerFechaCreacion(rutaArchivo);
    const tamano = formatearTamano(obtenerTamano(rutaArchivo));
    const formato = obtenerFormato(rutaArchivo);

    return {
        ok: true,
        error: null,
        NombreOriginal: nombreOriginal,
        NombreLimpio: limpieza.NombreLimpio || null,
        NombreAPI: limpieza.NombreAPI || null,  
        NombreSinExtencion: limpieza.NombreAPI || null,
        Portada: datosExtraidos.portada || null,
        PortadaMime: datosExtraidos.portada ? portadaMime : null,
        MetadatosLimpio: metadatosLimpio,
        MetadatosExtraidos: metadatosExtraidos,
        FechaDeCreacion: fechaCreacion,
        Tamano: tamano,
        Formato: formato,
        ruta: rutaArchivo,
        duracion: duracion,
        version: version
    };
}

// ============================================================================
// EXPORTS
// ============================================================================
module.exports = {
    clasificarMusica,

    // Constantes
    NO_ENCONTRADO,
    NO_ENCONTRADO_VERSION,
    NO_VERSION_COMPLETA,
    CAMPOS_COMPLETA,
    VERSIONES_CONOCIDAS,

    obtenerPortadaMime,

    // Helpers para tests / debug
    detectarArtistaPostizo,
    detectarVersion,
    formatearTamano,
    formatearDuracion,
    obtenerFechaCreacion,
    obtenerTamano,
    obtenerFormato,
    construirMetadatosExtraidos,
    construirMetadatosLimpio
};