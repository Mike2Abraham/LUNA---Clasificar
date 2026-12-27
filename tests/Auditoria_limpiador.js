// ============================================================================
// tests/Auditoria_limpieza_musica.js
// Auditoría aislada de ClasificarAudio/LimpiezaMusica.js
//
// Ejecutar con:
//   node tests/Auditoria_limpieza_musica.js
//
// Flujo: primero invoca ExtractorMusica para obtener metadatos reales,
// luego pasa esos datos a limpiarMusica y audita el resultado.
// ============================================================================

const path = require('path');
const fs = require('fs');
const os = require('os');

const Extractor = require('../ClasificarAudio/ExtractorMusica.js');
const Limpieza  = require('../ClasificarAudio/LimpiezaMusica.js');

// ----------------------------------------------------------------------------
// CONFIGURACION DE RUTAS (las mismas de la captura)
// ----------------------------------------------------------------------------
const CARPETA_MUSICA = path.join('D:', 'MÚSICA', 'Maroon 5');

const ARCHIVOS = [
    'Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video](MP3_320K).mp3',
    'Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K).mp3',
    'Love The Way You Lie ft. Rihanna(MP3_320K).mp3',
    'Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla _ign(MP3_320K).mp3',
    'Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album) [Official Music Video](MP3_320K).mp3',
    'Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3',
    'Maroon 5 - Whiskey ft. A_AP Rocky (Audio)(MP3_160K).mp3',
    'Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Official Music Video)(MP3_160K).mp3',
    'Maroon 5 - Can_t Leave You Alone ft. Juice WRLD (Official Lyric Video)(MP3_160K).mp3',
    'Maroon 5 - Cold ft. Future (Official Music Video)(MP3_160K).mp3',
    'Maroon 5 - Don_t Wanna Know (Official Music Video)(MP3_160K).mp3',
    'Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K).mp3',
    'Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3',
    'Maroon 5 - Goodnight Goodnight (Official Music Video)(MP3_160K).mp3',
    'Maroon 5 - Lost (Official Music Video)(MP3_160K).mp3',
    'Maroon 5 - One Light ft. Bantu (Official Lyric Video)(MP3_160K).mp3',
    'Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3'
];

const BINARIOS = {
    ffmpeg:  'D:\\NAtifevierddd\\ffmpeg-static\\ffmpeg.exe',
    ffprobe: 'D:\\NAtifevierddd\\ffmpeg-static\\ffprobe.exe'
};

// ----------------------------------------------------------------------------
// UTILIDADES DE SALIDA
// ----------------------------------------------------------------------------
function linea(char = '─', n = 78) { return char.repeat(n); }
function titulo(t) {
    console.log('\n' + linea('═'));
    console.log('  ' + t);
    console.log(linea('═'));
}
function sub(t) {
    console.log('\n' + linea('─'));
    console.log('  ' + t);
    console.log(linea('─'));
}
function ok(msg)   { console.log('  ✅ ' + msg); }
function warn(msg) { console.log('  ⚠️  ' + msg); }
function fail(msg) { console.log('  ❌ ' + msg); }
function info(msg) { console.log('  ℹ️  ' + msg); }

let totalOk = 0;
let totalFail = 0;
let totalWarn = 0;

function assert(cond, msgOk, msgFail) {
    if (cond) { ok(msgOk); totalOk++; }
    else      { fail(msgFail || msgOk); totalFail++; }
}

// ----------------------------------------------------------------------------
// TEST 1: Existencia de los archivos reales
// ----------------------------------------------------------------------------
function testExistenciaArchivos() {
    titulo('1. EXISTENCIA DE ARCHIVOS REALES');
    info('Carpeta: ' + CARPETA_MUSICA);

    if (!fs.existsSync(CARPETA_MUSICA)) {
        fail('La carpeta NO existe: ' + CARPETA_MUSICA);
        warn('Ajusta CARPETA_MUSICA a tu ruta real y vuelve a correr.');
        return [];
    }

    const existentes = [];
    let faltantes = 0;

    for (const nombre of ARCHIVOS) {
        const ruta = path.join(CARPETA_MUSICA, nombre);
        if (fs.existsSync(ruta)) {
            existentes.push(ruta);
            ok('Existe: ' + nombre.slice(0, 60));
        } else {
            faltantes++;
            warn('No existe (se omite): ' + nombre.slice(0, 60));
        }
    }

    console.log(`\n  Resumen: ${existentes.length} encontrados, ${faltantes} faltantes.`);
    return existentes;
}

// ----------------------------------------------------------------------------
// HELPER: obtener datosEntrantes reales vía ExtractorMusica
// ----------------------------------------------------------------------------
async function obtenerDatosEntrantes(rutaArchivo) {
    const res = await Extractor.extraerMusica(
        rutaArchivo,
        { verExtracion: 'completa', conPortada: false },
        BINARIOS
    );

    if (!res || !res.ok || !res.datos) {
        return { ok: false, error: res && res.error, datos: null };
    }

    const d = res.datos;
    const nombre = path.basename(rutaArchivo);
    const ext = path.extname(nombre);
    const nombreSinExt = ext ? nombre.slice(0, -ext.length) : nombre;

    return {
        ok: true,
        datos: {
            nombre: nombreSinExt,
            titulo: d.titulo,
            artist: d.artista,
            album: d.album,
            artistSecundario: d.albumArtista || null
        }
    };
}

// ----------------------------------------------------------------------------
// TEST 2: Limpieza sobre cada archivo real (extractor -> limpieza)
// ----------------------------------------------------------------------------
async function testLimpiezaReal(rutas) {
    titulo('2. LIMPIEZA SOBRE ARCHIVOS REALES (extractor -> limpieza)');

    for (const ruta of rutas) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        // 2.1 Extraer metadatos reales
        const entrada = await obtenerDatosEntrantes(ruta);
        if (!entrada.ok) {
            fail('Extractor falló: ' + (entrada.error && entrada.error.codigo));
            totalFail++;
            continue;
        }

        // 2.2 Limpiar con esos datos
        const res = Limpieza.limpiarMusica(ruta, entrada.datos);

        if (!res.ok) {
            fail('limpieza ok=false | codigo=' + (res.error && res.error.codigo) + ' | ' + (res.error && res.error.mensaje));
            totalFail++;
            continue;
        }

        const dl = res.DatosLimpiados;
        ok('ok=true');
        info('  Entrantes: ' + JSON.stringify(entrada.datos));
        info('  NombreLimpio: ' + res.NombreLimpio);
        info('  NombreAPI:    ' + res.NombreAPI);
        info('  ExtraParaAPI: ' + res.ExtraParaAPI);
        info('  Limpiados: ' + JSON.stringify(dl));
        info('  meta.duracionMs=' + res.meta.duracionMs);

        // 2.3 Comprobar que la salida es serializable a JSON
        try {
            JSON.stringify(res);
            ok('Serializable a JSON');
        } catch (e) {
            fail('NO serializable a JSON: ' + e.message);
            totalFail++;
        }

        // 2.4 Comprobar que NombreLimpio conserva la extensión original
        const extOrig = path.extname(nombre);
        if (res.NombreLimpio) {
            assert(res.NombreLimpio.toLowerCase().endsWith(extOrig.toLowerCase()),
                'NombreLimpio conserva extensión ' + extOrig,
                'NombreLimpio NO conserva extensión: ' + res.NombreLimpio);
        } else {
            warn('NombreLimpio es null (revisar datos de entrada)');
            totalWarn++;
        }

        // 2.5 NombreAPI no debe tener extensión
        if (res.NombreAPI) {
            assert(!/\.[a-z0-9]{2,4}$/i.test(res.NombreAPI),
                'NombreAPI sin extensión',
                'NombreAPI parece tener extensión: ' + res.NombreAPI);
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 3: Casos manuales de limpieza (sin extractor)
// ----------------------------------------------------------------------------
function testCasosManuales() {
    titulo('3. CASOS MANUALES DE LIMPIEZA');

    const casos = [
        {
            desc: 'Artista con VEVO',
            ruta: path.join(CARPETA_MUSICA, 'Love The Way You Lie ft. Rihanna(MP3_320K).mp3'),
            entrada: { nombre: 'Love The Way You Lie ft. Rihanna(MP3_320K)', titulo: 'Eminem - Love The Way You Lie ft. Rihanna', artist: 'EminemVEVO', album: 'EminemVEVO' },
            esperado: { artist: 'Eminem', tituloContiene: 'Love The Way You Lie' }
        },
        {
            desc: 'Título con (Official Video)',
            ruta: path.join(CARPETA_MUSICA, 'Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3'),
            entrada: { nombre: 'Khalid - Young Dumb _ Broke (Official Video)(MP3_320K)', titulo: 'Khalid - Young Dumb & Broke (Official Video)', artist: 'KhalidVEVO', album: 'KhalidVEVO' },
            esperado: { artist: 'Khalid', tituloContiene: 'Young Dumb' }
        },
        {
            desc: 'Título con (Official Lyric Video)',
            ruta: path.join(CARPETA_MUSICA, 'Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K).mp3'),
            entrada: { nombre: 'Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K)', titulo: 'Maroon 5 - Echo ft. blackbear (Official Lyric Video)', artist: 'Maroon5VEVO', album: 'Maroon5VEVO' },
            esperado: { artist: 'Maroon5', tituloContiene: 'Echo' }
        },
        {
            desc: 'Nombre con feat. y corchetes',
            ruta: path.join(CARPETA_MUSICA, 'Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video](MP3_320K).mp3'),
            entrada: { nombre: 'Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video](MP3_320K)', titulo: 'Clean Bandit - Rockabye (feat. Sean Paul & Anne-Marie) [Official Video]', artist: 'Clean Bandit', album: 'Clean Bandit' },
            esperado: { artist: 'Clean Bandit', tituloContiene: 'Rockabye' }
        },
        {
            desc: 'Artista con & y guion bajo',
            ruta: path.join(CARPETA_MUSICA, 'Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album) [Official Music Video](MP3_320K).mp3'),
            entrada: { nombre: 'Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album) [Official Music Video](MP3_320K)', titulo: 'Kehlani & G-Eazy - Good Life (from The Fate of the Furious: The Album) [Official Music Video]', artist: 'Kehlani', album: 'Kehlani' },
            esperado: { artist: 'Kehlani', tituloContiene: 'Good Life' }
        }
    ];

    for (const c of casos) {
        sub(c.desc);

        const res = Limpieza.limpiarMusica(c.ruta, c.entrada);

        if (!res.ok) {
            fail('ok=false | ' + (res.error && res.error.codigo));
            totalFail++;
            continue;
        }

        ok('ok=true');
        info('  NombreLimpio: ' + res.NombreLimpio);
        info('  ExtraParaAPI: ' + res.ExtraParaAPI);
        info('  Limpiados: ' + JSON.stringify(res.DatosLimpiados));

        if (c.esperado.artist !== undefined) {
            assert(res.DatosLimpiados.artist === c.esperado.artist,
                'artist=' + res.DatosLimpiados.artist + ' (esperado ' + c.esperado.artist + ')',
                'artist=' + res.DatosLimpiados.artist + ' (esperado ' + c.esperado.artist + ')');
        }
        if (c.esperado.tituloContiene) {
            const t = res.DatosLimpiados.titulo || '';
            assert(t.includes(c.esperado.tituloContiene),
                'titulo contiene "' + c.esperado.tituloContiene + '"',
                'titulo NO contiene "' + c.esperado.tituloContiene + '": ' + t);
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 4: Base de errores de limpieza
// ----------------------------------------------------------------------------
function testErrores() {
    titulo('4. BASE DE ERRORES DE LIMPIEZA');

    // 4.1 Ruta inválida vacía
    sub('4.1 Ruta vacía / null');
    {
        const res = Limpieza.limpiarMusica('', {});
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === Limpieza.ERRORES_LIMPIEZA.RUTA_INVALIDA,
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
    }

    // 4.2 Ruta no string
    sub('4.2 Ruta no string (número)');
    {
        const res = Limpieza.limpiarMusica(12345, {});
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === Limpieza.ERRORES_LIMPIEZA.RUTA_INVALIDA,
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
    }

    // 4.3 Nombre vacío (ruta válida pero sin datos útiles)
    sub('4.3 Sin datos útiles -> E_NOMBRE');
    {
        const ruta = path.join(CARPETA_MUSICA, '...mp3');
        const res = Limpieza.limpiarMusica(ruta, { nombre: '...', titulo: null, artist: null, album: null });
        // Puede devolver ok=false (E_NOMBRE) o ok=true si algo se limpia; comprobamos coherencia
        if (res.ok) {
            warn('Devolvió ok=true con datos vacíos; revisar (no es fallo duro)');
            totalWarn++;
        } else {
            assert(res.error && res.error.codigo === Limpieza.ERRORES_LIMPIEZA.NOMBRE_VACIO,
                'codigo=' + (res.error && res.error.codigo) + ' (E_NOMBRE)',
                'codigo incorrecto: ' + (res.error && res.error.codigo));
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 5: Helpers puros de limpieza
// ----------------------------------------------------------------------------
function testHelpersPuros() {
    titulo('5. HELPERS PUROS DE LIMPIEZA');

    // sanitizeForFileSystem
    sub('sanitizeForFileSystem');
    assert(Limpieza.sanitizeForFileSystem('a/b:c*d?e"f<g>h|i') === 'a_b_c_d_e_f_g_h_i',
        'sanitiza caracteres prohibidos', 'falló: ' + Limpieza.sanitizeForFileSystem('a/b:c*d?e"f<g>h|i'));
    assert(Limpieza.sanitizeForFileSystem('  hola  ') === 'hola', 'trim ok', 'trim falló');
    assert(Limpieza.sanitizeForFileSystem('') === '', 'vacío ok', 'vacío falló');

    // escapeRegex
    sub('escapeRegex');
    assert(Limpieza.escapeRegex('a.b+c') === 'a\\.b\\+c', 'escapa metacaracteres', 'falló: ' + Limpieza.escapeRegex('a.b+c'));

    // limpiarString
    sub('limpiarString');
    assert(Limpieza.limpiarString('  hola  ') === 'hola', 'trim ok', 'trim falló');
    assert(Limpieza.limpiarString('') === null, 'vacío -> null ok', 'vacío falló');
    assert(Limpieza.limpiarString(null) === null, 'null -> null ok', 'null falló');

    // cleanArtistName
    sub('cleanArtistName');
    assert(Limpieza.cleanArtistName('EminemVEVO') === 'Eminem', 'quita VEVO', 'falló: ' + Limpieza.cleanArtistName('EminemVEVO'));
    assert(Limpieza.cleanArtistName('Maroon5VEVO') === 'Maroon5', 'quita VEVO 2', 'falló: ' + Limpieza.cleanArtistName('Maroon5VEVO'));
    assert(Limpieza.cleanArtistName('Artista feat. Otro') === 'Artista', 'quita feat. y lo que sigue', 'falló: ' + Limpieza.cleanArtistName('Artista feat. Otro'));
    assert(Limpieza.cleanArtistName('Artista (Official Channel)') === 'Artista', 'quita paréntesis', 'falló: ' + Limpieza.cleanArtistName('Artista (Official Channel)'));
    assert(Limpieza.cleanArtistName(null) === null, 'null -> null ok', 'null falló');

    // cleanTrackName
    sub('cleanTrackName');
    const t1 = Limpieza.cleanTrackName('01 - Mi Canción (Official Video)', 'Artista');
    assert(t1 === 'Mi Cancion', 'quita pista, acentos, (Official Video): ' + t1, 'falló: ' + t1);

    const t2 = Limpieza.cleanTrackName('Artista - Mi Tema ft. Otro (MP3_320K)', 'Artista');
    assert(t2 === 'Mi Tema', 'quita artista, feat., MP3_320K: ' + t2, 'falló: ' + t2);

    const t3 = Limpieza.cleanTrackName('Tema [Official Lyric Video]', '');
    assert(t3 === 'Tema', 'quita [Official Lyric Video]: ' + t3, 'falló: ' + t3);

    const t4 = Limpieza.cleanTrackName('Tema (Remix)', '');
    assert(t4 === 'Tema', 'quita (Remix): ' + t4, 'falló: ' + t4);

    const t5 = Limpieza.cleanTrackName(null, 'Artista');
    assert(t5 === null, 'null -> null ok', 'null falló');
}

// ----------------------------------------------------------------------------
// GLOBAL
// ----------------------------------------------------------------------------
let rutasGlobales = [];

async function main() {
    console.log('\n🎵 AUDITORIA: LimpiezaMusica.js 🎵');
    console.log('Fecha: ' + new Date().toISOString());

    rutasGlobales = testExistenciaArchivos();

    if (rutasGlobales.length === 0) {
        warn('No hay archivos reales para probar. Se omite la limpieza sobre archivos.');
    } else {
        await testLimpiezaReal(rutasGlobales);
    }

    testCasosManuales();
    testErrores();
    testHelpersPuros();

    titulo('RESUMEN FINAL');
    console.log('  ✅ OK:    ' + totalOk);
    console.log('  ❌ FAIL:  ' + totalFail);
    console.log('  ⚠️  WARN:  ' + totalWarn);
    console.log('\n' + (totalFail === 0 ? '🎉 TODO BIEN' : '💥 HAY FALLOS') + '\n');

    process.exit(totalFail === 0 ? 0 : 1);
}

main().catch(e => {
    console.error('Error no controlado en el test:', e);
    process.exit(2);
});