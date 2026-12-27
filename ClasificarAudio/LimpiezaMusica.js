// ============================================================================
// ClasificarAudio/LimpiezaMusica.js
// Limpieza de nombres de música.
//
// Entrada: rutaArchivo + datosEntrantes { nombre, titulo, artist, album, artistSecundario }
// Salida:  NombreOriginal, NombreLimpio (sin ext), NombreAPI (sin ext), Ruta,
//          DatosEntrantes, DatosLimpiados, ExtraParaAPI, meta
// ============================================================================

const path = require('path');

// ============================================================================
// CATALOGO DE ERRORES
// ============================================================================
const ERRORES_LIMPIEZA = {
    RUTA_INVALIDA: 'E_RUTA',
    NOMBRE_VACIO:  'E_NOMBRE',
    DESCONOCIDO:   'E_DESCONOCIDO'
};

const NO_ENCONTRADO = 'No encontrado';

// ============================================================================
// HELPERS BASICOS
// ============================================================================
function escapeRegex(string) {
    return String(string).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sanitizeForFileSystem(str) {
    if (!str) return '';
    return String(str).replace(/[<>:"/\\|?*]+/g, '_').trim();
}

function limpiarString(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    return s.length ? s : null;
}

function quitarTildes(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function quitarEmojis(s) {
    return String(s).replace(/[\u{1F300}-\u{1FAFF}]/gu, '');
}

// Normaliza apóstrofos y separadores antes de limpiar:
//  - Can_t  -> Can't   (underscore entre letras = apóstrofo)
//  - a _ b  -> a & b   (underscore con espacios alrededor = separador de artistas)
//  - ’ ‘ `  -> '
function normalizarApostrofos(s) {
    return String(s)
        .replace(/[’‘`´]/g, "'")
        .replace(/(\p{L})_(\p{L})/gu, '$1\'$2')
        .replace(/\s+_\s+/g, ' & ');
}

// Colapsa "solo puntuacion/espacios" -> null
function soloPuntuacion(s) {
    if (!s) return true;
    return !/[\p{L}\p{N}]/u.test(String(s));
}

// ============================================================================
// LIMPIEZA DE ARTISTA
// ============================================================================
function cleanArtistName(artist, track = '') {
    if (!artist) return null;

    let cleaned = quitarEmojis(quitarTildes(normalizarApostrofos(artist)))
        .replace(/VEVO$/i, '')
        .replace(/\b(Official|Channel|Topic)$/i, '')
        .replace(/[\[\{(].*?[\]\})]/g, '')
        .replace(/\b(feat\.?|ft\.?|featuring)\b.*/i, '')
        .replace(/[_\-]+/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();

    // Separa numero de letra: Maroon5 -> Maroon 5, FifthHarmony -> FifthHarmony
    cleaned = cleaned.replace(/(\p{L})(\p{N})/gu, '$1 $2').replace(/(\p{N})(\p{L})/gu, '$1 $2');
    cleaned = cleaned.replace(/\s{2,}/g, ' ').trim();

    // Quita & colgante al inicio/final
    cleaned = cleaned.replace(/^&\s*/, '').replace(/\s*&$/, '').trim();

    if (soloPuntuacion(cleaned)) return null;
    return cleaned || null;
}

// ============================================================================
// LIMPIEZA DE TRACK / TITULO / NOMBRE
// ============================================================================
function cleanTrackName(name, artist = '') {
    if (!name) return null;

    let cleaned = quitarEmojis(quitarTildes(normalizarApostrofos(name)))
        .replace(/\.[a-z0-9]{2,4}$/i, '')
        .replace(/[\[\{\(].*?[\]\}\)]/g, '')
        .replace(/\b(mp3|flac|wav|m4a|aac|ogg|wma|opus|alac|aiff)\b[^ ]*/gi, '')
        .replace(/\b(\d{1,3}\s?kbps|\d{1,3}k)\b/gi, '')
        .replace(/\b(320k|128k|720p|1080p|4k|hd|official|music|video|audio|lyric|lyrics|remix|cover|mix|single|album|new song|style|clip|version)\b/gi, '')
        .replace(/_+/g, ' ')
        .replace(/,+/g, ', ')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .replace(/^-+/, '')
        .replace(/-+$/, '')
        .trim();

    // Numeros de pista al inicio
    cleaned = cleaned
        .replace(/^\(?\s*\d{1,3}\s*\)?[\s\-._]+/, '')
        .replace(/^\[\s*\d{1,3}\s*\][\s\-._]*/, '')
        .replace(/^\d{1,3}[\s\-._]+\d{1,3}[\s\-._]+/, '')
        .replace(/^\d{1,3}[\s\-._]+/, '')
        .trim();

    // Numeros de disco
    cleaned = cleaned.replace(/^\s*(cd|disc|disco)\s*\d{1,2}[\s\-._]*/i, '').trim();

    // Años entre paréntesis/corchetes
    cleaned = cleaned.replace(/[\[\(]\s*(19|20)\d{2}\s*[\]\)]/g, '').trim();

    // Tags de YouTube / version adicionales
    cleaned = cleaned
        .replace(/\((?:official\s*)?(?:music\s*)?(?:video|audio|lyric\s*video|lyrics\s*video|visualizer|mv|m\/v)\)/gi, '')
        .replace(/\((?:remix|cover|live|acoustic|radio\s*edit|extended|original\s*mix|club\s*mix|instrumental|karaoke|remaster(?:ed)?|deluxe|bonus\s*track|explicit|clean|uncensored)\)/gi, '')
        .replace(/\[(?:official|audio|video|hd|hq|4k|1080p)\]/gi, '')
        .replace(/\((?:hd|hq|4k|1080p|720p)\)/gi, '')
        .replace(/\((?:prod\.?\s*by|dir\.?\s*by)\s*[^)]*\)/gi, '')
        .replace(/\((?:from|de)\s+["'].*?["']\)/gi, '')
        .replace(/\((?:letra|video\s*oficial|audio\s*oficial)\)/gi, '')
        .trim();

    // "from The Fate of the Furious: The Album" -> conserva "From The Fate of the Furious"
    // Regla: si queda "from X: The Album" o "from X - The Album", corta en ": The Album"/"- The Album"
    cleaned = cleaned
        .replace(/\b(from\s+[^:\(\[]+?)\s*[:\-]\s*the\s*album\b/gi, '$1')
        .replace(/\s*[:\-]\s*the\s*album\b/gi, '')
        .trim();

    // (Volume N) / Volume N
    cleaned = cleaned.replace(/\(?\s*volume\s*\d{1,2}\s*\)?/gi, '').trim();

    // Prefijos/sufijos de sitios
    cleaned = cleaned.replace(/\b(youtube|yt|fb|ig|tiktok|spotify|apple\s*music|deezer)\b/gi, '').trim();

    // Volumen/parte
    cleaned = cleaned.replace(/\b(vol\.?|parte|part)\s*\d{1,2}\b/gi, '').trim();

    // feat. y lo que sigue (en track tambien)
    cleaned = cleaned.replace(/\b(feat\.?|ft\.?|featuring)\b.*/i, '').trim();

    // & colgante al inicio
    cleaned = cleaned.replace(/^&\s*/, '').trim();

    // Quitar el nombre del artista si aparece al inicio del track
    let finalCleaned = cleaned;
    if (artist) {
        const cleanArtist = cleanArtistName(artist);
        if (cleanArtist) {
            const artistRegex = new RegExp(`^${escapeRegex(cleanArtist)}\\s*-?\\s*`, 'i');
            finalCleaned = finalCleaned.replace(artistRegex, '').trim();
            finalCleaned = finalCleaned.replace(/^-+\s*/, '').trim();
        }
    }

    finalCleaned = finalCleaned.replace(/\s{2,}/g, ' ').replace(/[\s\-]+$/, '').trim();

    if (soloPuntuacion(finalCleaned)) return null;
    return finalCleaned || null;
}

// ============================================================================
// LIMPIEZA DE ALBUM (mas conservador: no parte por " - " ni colapsa espacios)
// ============================================================================
function cleanAlbumName(album) {
    if (!album) return null;

    let cleaned = quitarEmojis(quitarTildes(normalizarApostrofos(album)))
        .replace(/\.[a-z0-9]{2,4}$/i, '')
        .replace(/[\[\{\(].*?[\]\}\)]/g, '')
        .replace(/\b(mp3|flac|wav|m4a|aac|ogg|wma|opus|alac|aiff)\b[^ ]*/gi, '')
        .replace(/\b(\d{1,3}\s?kbps|\d{1,3}k)\b/gi, '')
        .replace(/[_]+/g, ' ')
        .replace(/\s*VEVO\s*$/i, '')              // quita VEVO al final
        //.replace(/([a-záéíóúñü])(\d)/gi, '$1 $2') // separa letra+número
        .replace(/\s{2,}/g, ' ')
        .trim();

    if (soloPuntuacion(cleaned)) return null;
    return cleaned || null;
}

// ============================================================================
// PARSEO DEL NOMBRE ORIGINAL: "Artista - Titulo.ext"
// ============================================================================
function parsearNombreOriginal(nombreSinExt) {
    const base = normalizarApostrofos(nombreSinExt || '');
    const idx = base.indexOf(' - ');
    if (idx === -1) {
        return { artistPostizoRaw: null, tituloRaw: base.trim() };
    }
    return {
        artistPostizoRaw: base.slice(0, idx).trim(),
        tituloRaw: base.slice(idx + 3).trim()
    };
}

// ============================================================================
// FUNCION PRINCIPAL
// ============================================================================
function limpiarMusica(rutaArchivo, datosEntrantes) {
    const t0 = Date.now();
    const datosIn = (datosEntrantes && typeof datosEntrantes === 'object') ? datosEntrantes : {};

    // 1. Validar ruta
    if (!rutaArchivo || typeof rutaArchivo !== 'string') {
        return {
            ok: false,
            error: {
                codigo: ERRORES_LIMPIEZA.RUTA_INVALIDA,
                mensaje: 'rutaArchivo inválida o vacía'
            },
            NombreOriginal: null,
            NombreLimpio: null,
            NombreAPI: null,
            Ruta: rutaArchivo || null,
            DatosEntrantes: null,
            DatosLimpiados: null,
            ExtraParaAPI: null,
            meta: { duracionMs: Date.now() - t0 }
        };
    }

    // 2. NombreOriginal tal cual de la ruta + extension
    const NombreOriginal = path.basename(rutaArchivo);
    const ext = path.extname(NombreOriginal);
    const nombreSinExt = ext ? NombreOriginal.slice(0, -ext.length) : NombreOriginal;

    // 3. DatosEntrantes normalizados (strings|null)
    const datosEntrantesNorm = {
        nombre: limpiarString(datosIn.nombre !== undefined ? datosIn.nombre : nombreSinExt),
        titulo: limpiarString(datosIn.titulo),
        artist: limpiarString(datosIn.artist),
        album: limpiarString(datosIn.album),
        artistSecundario: limpiarString(datosIn.artistSecundario),
        artistPostizo: limpiarString(datosIn.artistPostizo)
    };

    // 4. Parseo del nombre original: "vvvv - xxxx"
    const { artistPostizoRaw, tituloRaw } = parsearNombreOriginal(nombreSinExt);

    // 5. Limpieza de cada campo
    const artistExtraidoLimpio = cleanArtistName(datosEntrantesNorm.artist);
    const artistSecLimpio     = cleanArtistName(datosEntrantesNorm.artistSecundario);
    const artistPostizoLimpio = cleanArtistName(
        datosEntrantesNorm.artistPostizo || artistPostizoRaw
    );

    const tituloRawLimpio = cleanTrackName(datosEntrantesNorm.titulo, artistExtraidoLimpio);
    // NombreLimpio = titulo del nombre sin artista postizo
    const nombreLimpioBase = cleanTrackName(tituloRaw, artistExtraidoLimpio || artistPostizoLimpio);

    const albumLimpio = cleanAlbumName(datosEntrantesNorm.album);

    // 6. Titulo: extraido si existe, si no el NombreLimpio
    const tituloLimpio = tituloRawLimpio || nombreLimpioBase;

    // 7. Artista: extraido > secundario > postizo > "No encontrado"
    const artistFinal =
        artistExtraidoLimpio ||
        artistSecLimpio ||
        artistPostizoLimpio ||
        null;

    // 8. DatosLimpiados (con "No encontrado" en vacios)
    const datosLimpiados = {
        nombre: nombreLimpioBase || NO_ENCONTRADO,
        titulo: tituloLimpio || NO_ENCONTRADO,
        artist: artistFinal || NO_ENCONTRADO,
        album: albumLimpio || NO_ENCONTRADO,
        artistSecundario: artistSecLimpio || NO_ENCONTRADO,
        artistPostizo: artistPostizoLimpio || NO_ENCONTRADO
    };

    // 9. NombreLimpio (sin ext) y NombreAPI (sin ext)
    const vvvv = nombreLimpioBase || null;              // titulo limpio
    const xxxx = artistPostizoLimpio || artistExtraidoLimpio || null; // artista para API

    const NombreLimpio = vvvv ? sanitizeForFileSystem(vvvv) : null;

    let NombreAPI = null;
    if (xxxx && vvvv) {
        NombreAPI = sanitizeForFileSystem(`${xxxx} - ${vvvv}`);
    } else if (vvvv) {
        NombreAPI = sanitizeForFileSystem(vvvv);
    } else if (xxxx) {
        NombreAPI = sanitizeForFileSystem(xxxx);
    }

    // 10. ExtraParaAPI = artist limpio + " - " + titulo limpio
    let ExtraParaAPI = null;
    if (artistFinal || tituloLimpio) {
        const partes = [];
        if (artistFinal) partes.push(artistFinal);
        if (tituloLimpio) partes.push(tituloLimpio);
        ExtraParaAPI = sanitizeForFileSystem(partes.join(' - '));
        if (!ExtraParaAPI) ExtraParaAPI = null;
    }

    // 11. ok / error
    const ok = !!(vvvv || artistFinal || tituloLimpio);
    const error = ok ? null : {
        codigo: ERRORES_LIMPIEZA.NOMBRE_VACIO,
        mensaje: 'No se pudo limpiar ningún campo del nombre'
    };

    return {
        ok,
        error,
        NombreOriginal,
        NombreLimpio,
        NombreAPI,
        Ruta: rutaArchivo,
        DatosEntrantes: datosEntrantesNorm,
        DatosLimpiados: datosLimpiados,
        ExtraParaAPI,
        meta: { duracionMs: Date.now() - t0 }
    };
}

// ============================================================================
// EXPORTS
// ============================================================================
module.exports = {
    limpiarMusica,

    // Catálogo y helpers
    ERRORES_LIMPIEZA,
    NO_ENCONTRADO,
    cleanTrackName,
    cleanArtistName,
    cleanAlbumName,
    sanitizeForFileSystem,
    escapeRegex,
    limpiarString,
    parsearNombreOriginal
};