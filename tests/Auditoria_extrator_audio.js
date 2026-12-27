// ============================================================================
// tests/Auditoria_extrator_audio.js
// Auditoría aislada de ClasificarAudio/ExtractorMusica.js
//
// Ejecutar con:
//   node tests/Auditoria_extrator_audio.js
// ============================================================================

const path = require('path');
const fs = require('fs');
const Extractor = require('../ClasificarAudio/ExtractorMusica.js');

// ----------------------------------------------------------------------------
// CONFIGURACION DE RUTAS (a partir de las capturas)
// ----------------------------------------------------------------------------
const CARPETA_MUSICA = path.join('D:', 'MÚSICA', 'Maroon 5');

// Los 16 archivos reales de la captura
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
    'Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3',

        'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-01 Starting From Zero (feat. Micha.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-02 That\'s It (feat. Future & Metro.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-03 AHH YEA.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-04 RHYNO.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-05 Sexy Magic.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-06 Flower In A Hurricane.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-07 Go Easy.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-08 Last Thing You Need.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-09 X.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-10 Suzuki.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-11 Macacao 2000.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-12 Dance With Me (feat. elkan).m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-13 Bigger.m4a',
    'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-14 COUNT UP.m4a',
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
// TEST 2: Versión REDUCIDA (default) sobre cada audio
// ----------------------------------------------------------------------------
async function testReducida(rutas) {
    titulo('2. EXTRACCION REDUCIDA (default)');

    for (const ruta of rutas) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Extractor.extraerMusica(ruta, { verExtracion: 'reducida' }, BINARIOS);

        if (!res.ok) {
            fail('ok=false | codigo=' + (res.error && res.error.codigo) + ' | ' + (res.error && res.error.mensaje));
            totalFail++;
            continue;
        }

        const d = res.datos;
        ok('ok=true | duracion=' + d.duracion + 's | artista=' + d.artista);
        info('  album=' + d.album);
        info('  titulo=' + d.titulo);
        info('  portada=' + (d.portada ? 'base64(' + d.portada.length + ' chars)' : 'null'));
        info('  meta.verExtracion=' + res.meta.verExtracion + ' | meta.conPortada=' + res.meta.conPortada + ' | ' + res.meta.duracionMs + 'ms');

        // Comprobar que la salida es serializable a JSON
        try {
            JSON.stringify(res);
            ok('Serializable a JSON');
        } catch (e) {
            fail('NO serializable a JSON: ' + e.message);
            totalFail++;
        }

        // Comprobar que en reducida NO vienen campos de completa
        const tieneCamposCompleta = ['pista', 'genero', 'codec', 'frecuencia', 'anio']
            .some(k => Object.prototype.hasOwnProperty.call(d, k));
        assert(!tieneCamposCompleta, 'Reducida no trae campos de completa', 'Reducida trajo campos de completa (mal)');
    }
}

// ----------------------------------------------------------------------------
// TEST 3: Versión COMPLETA sobre los 3 primeros
// ----------------------------------------------------------------------------
async function testCompleta(rutas) {
    titulo('3. EXTRACCION COMPLETA (3 primeros archivos)');

    const muestra = rutas.slice(0, 3);
    for (const ruta of muestra) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Extractor.extraerMusica(ruta, { verExtracion: 'completa' }, BINARIOS);

        if (!res.ok) {
            fail('ok=false | ' + (res.error && res.error.codigo));
            totalFail++;
            continue;
        }

        const d = res.datos;
        ok('ok=true | codec=' + d.codec + ' | canales=' + d.canales + ' | frecuencia=' + d.frecuencia);
        info('  bitrate=' + d.bitrate + ' | genero=' + d.genero + ' | anio=' + d.anio + ' | fecha=' + d.fecha);
        info('  pista=' + d.pista + ' | disco=' + d.disco + ' | contribuidor=' + d.contribuidor + ' | albumArtista=' + d.albumArtista);
        info('  comentarios=' + d.comentarios);

        // Campos de reducida deben seguir presentes
        assert(d.duracion != null, 'duracion presente', 'duracion ausente');
        assert(d.artista != null, 'artista presente', 'artista ausente');
        assert(d.album != null, 'album presente', 'album ausente');
        assert(d.titulo != null, 'titulo presente', 'titulo ausente');
    }
}

// ----------------------------------------------------------------------------
// TEST 4: Portada (conPortada: true) sobre 2 archivos
// ----------------------------------------------------------------------------
async function testPortada(rutas) {
    titulo('4. EXTRACCION CON PORTADA (conPortada: true)');

    const muestra = rutas.slice(0, 2);
    for (const ruta of muestra) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Extractor.extraerMusica(ruta, { conPortada: true, verExtracion: 'reducida' }, BINARIOS);

        if (!res.ok) {
            fail('ok=false | ' + (res.error && res.error.codigo));
            totalFail++;
            continue;
        }

        const d = res.datos;
        if (d.portada) {
            ok('Portada extraida: ' + d.portada.length + ' chars base64');
            info('  meta.portadaMime=' + res.meta.portadaMime);
        } else {
            warn('No hay portada embebida en este archivo (portada=null). Es válido.');
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 5: Base de errores
// ----------------------------------------------------------------------------
async function testErrores() {
    titulo('5. BASE DE ERRORES');

    // 5.1 Ruta inválida / inexistente
    sub('5.1 Ruta inexistente');
    {
        const rutaFalsa = path.join(CARPETA_MUSICA, 'NO_EXISTE_ESTE_ARCHIVO.mp3');
        const res = await Extractor.extraerMusica(rutaFalsa, {}, {});
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === Extractor.ERRORES_EXTRACTOR.RUTA_INVALIDA,
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
    }

    // 5.2 Ruta inválida vacía
    sub('5.2 Ruta vacía / null');
    {
        const res = await Extractor.extraerMusica('', {}, {});
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === Extractor.ERRORES_EXTRACTOR.RUTA_INVALIDA,
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto');
    }

    // 5.3 Archivo dañado (creamos un .mp3 falso con basura)
    sub('5.3 Archivo dañado (basura con extensión .mp3)');
    {
        const rutaDanada = path.join(require('os').tmpdir(), 'LUNA_test_danado_' + Date.now() + '.mp3');
        try {
            fs.writeFileSync(rutaDanada, 'esto no es un mp3 valido, es basura ' + Date.now());
            const res = await Extractor.extraerMusica(rutaDanada, {}, {});
            assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
            const cod = res.error && res.error.codigo;
            assert(cod === Extractor.ERRORES_EXTRACTOR.ARCHIVO_DANADO || cod === Extractor.ERRORES_EXTRACTOR.FFPROBE_FALLO,
                'codigo=' + cod + ' (E_DANADO o E_FFPROBE)',
                'codigo inesperado: ' + cod);
        } finally {
            try { fs.unlinkSync(rutaDanada); } catch (e) {}
        }
    }

    // 5.4 Binario ffprobe inexistente
    sub('5.4 Binario ffprobe inexistente');
    if (rutasGlobales.length > 0) {
        const res = await Extractor.extraerMusica(rutasGlobales[0], {}, { ffprobe: 'ffprobe_que_no_existe_xyz' });
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === Extractor.ERRORES_EXTRACTOR.FFPROBE_FALLO,
            'codigo=' + (res.error && res.error.codigo) + ' (E_FFPROBE)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
    }
}

// ----------------------------------------------------------------------------
// TEST 6: Helpers puros (sin ffprobe)
// ----------------------------------------------------------------------------
function testHelpersPuros() {
    titulo('6. HELPERS PUROS');

    // limpiarString
    sub('limpiarString');
    assert(Extractor.limpiarString('  hola  ') === 'hola', 'trim ok', 'trim falló');
    assert(Extractor.limpiarString('') === null, 'vacío -> null ok', 'vacío falló');
    assert(Extractor.limpiarString(null) === null, 'null -> null ok', 'null falló');

    // limpiarNumero
    sub('limpiarNumero');
    assert(Extractor.limpiarNumero('123.45') === 123.45, 'string numérico ok', 'falló');
    assert(Extractor.limpiarNumero('abc') === null, 'no numérico -> null ok', 'falló');
    assert(Extractor.limpiarNumero(0) === 0, 'cero ok', 'falló');

    // detectarMimeImagen
    sub('detectarMimeImagen');
    assert(Extractor.detectarMimeImagen(Buffer.from([0xFF, 0xD8, 0xFF, 0xE0])) === 'image/jpeg', 'JPEG ok', 'JPEG falló');
    assert(Extractor.detectarMimeImagen(Buffer.from([0x89, 0x50, 0x4E, 0x47])) === 'image/png', 'PNG ok', 'PNG falló');
    assert(Extractor.detectarMimeImagen(Buffer.from([0x00, 0x00])) === null, 'basura -> null ok', 'falló');

    // parsearSalidaFFProbe
    sub('parsearSalidaFFProbe');
    assert(Extractor.parsearSalidaFFProbe('{"format":{"duration":"10"}}') !== null, 'JSON válido ok', 'falló');
    assert(Extractor.parsearSalidaFFProbe('no es json') === null, 'JSON inválido -> null ok', 'falló');

    // normalizarAjustes
    sub('normalizarAjustes');
    const a1 = Extractor.normalizarAjustes({});
    assert(a1.conPortada === false && a1.verExtracion === 'reducida', 'defaults ok', 'defaults fallaron');
    const a2 = Extractor.normalizarAjustes({ conPortada: true, verExtracion: 'completa' });
    assert(a2.conPortada === true && a2.verExtracion === 'completa', 'override ok', 'override falló');
    const a3 = Extractor.normalizarAjustes({ verExtracion: 'rara' });
    assert(a3.verExtracion === 'reducida', 'verExtracion inválida -> reducida', 'falló');
}

// ----------------------------------------------------------------------------
// GLOBAL
// ----------------------------------------------------------------------------
let rutasGlobales = [];

async function main() {
    console.log('\n🎵 AUDITORIA: ExtractorMusica.js 🎵');
    console.log('Fecha: ' + new Date().toISOString());

    rutasGlobales = testExistenciaArchivos();

    if (rutasGlobales.length === 0) {
        warn('No hay archivos reales para probar. Se omite la parte de extracción.');
    } else {
        await testReducida(rutasGlobales);
        await testCompleta(rutasGlobales);
        await testPortada(rutasGlobales);
    }

    await testErrores();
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





// resultados >>
/*
*🎵 AUDITORIA: ExtractorMusica.js 🎵
*Fecha: 2026-12-26T13:21:55.871Z
*
*══════════════════════════════════════════════════════════════════════════════
*  1. EXISTENCIA DE ARCHIVOS REALES
*══════════════════════════════════════════════════════════════════════════════
*  ℹ️  Carpeta: D:\MÚSICA\Maroon 5
*  ✅ Existe: Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Offi
*  ✅ Existe: Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)
*  ✅ Existe: Love The Way You Lie ft. Rihanna(MP3_320K).mp3
*  ✅ Existe: Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla
*  ✅ Existe: Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ 
*  ✅ Existe: Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3
*  ✅ Existe: Maroon 5 - Whiskey ft. A_AP Rocky (Audio)(MP3_160K).mp3
*  ✅ Existe: Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Offic
*  ✅ Existe: Maroon 5 - Can_t Leave You Alone ft. Juice WRLD (Official Ly
*  ✅ Existe: Maroon 5 - Cold ft. Future (Official Music Video)(MP3_160K).
*  ✅ Existe: Maroon 5 - Don_t Wanna Know (Official Music Video)(MP3_160K)
*  ✅ Existe: Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160
*  ✅ Existe: Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official M
*  ✅ Existe: Maroon 5 - Goodnight Goodnight (Official Music Video)(MP3_16
*  ✅ Existe: Maroon 5 - Lost (Official Music Video)(MP3_160K).mp3
*  ✅ Existe: Maroon 5 - One Light ft. Bantu (Official Lyric Video)(MP3_16
*  ✅ Existe: Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official M
*
*  Resumen: 17 encontrados, 0 faltantes.
*
*══════════════════════════════════════════════════════════════════════════════
*  2. EXTRACCION REDUCIDA (default)
*══════════════════════════════════════════════════════════════════════════════
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=253.896s | artista=Clean Bandit
*  ℹ️    album=Clean Bandit
*  ℹ️    titulo=Clean Bandit - Rockabye (feat. Sean Paul & Anne-Marie) [Official Video]
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 105ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=243.336s | artista=BBC Radio 1
*  ℹ️    album=BBC Radio 1
*  ℹ️    titulo=Coldplay - Hymn For The Weekend (Radio 1's Big Weekend 2016)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 190ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Love The Way You Lie ft. Rihanna(MP3_320K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=266.952s | artista=EminemVEVO
*  ℹ️    album=EminemVEVO
*  ℹ️    titulo=Eminem - Love The Way You Lie ft. Rihanna
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 123ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla _ign(MP3_
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=219.96s | artista=FifthHarmonyVEVO
*  ℹ️    album=FifthHarmonyVEVO
*  ℹ️    titulo=Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla $ign
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 112ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=231.096s | artista=Kehlani
*  ℹ️    album=Kehlani
*  ℹ️    titulo=Kehlani & G-Eazy - Good Life (from The Fate of the Furious: The Album) [Official Music Video]
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 118ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=247.056s | artista=KhalidVEVO
*  ℹ️    album=KhalidVEVO
*  ℹ️    titulo=Khalid - Young Dumb & Broke (Official Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 86ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Whiskey ft. A_AP Rocky (Audio)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=208.536s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Whiskey ft. A$AP Rocky (Audio)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 110ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Official Music 
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=228.84s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 112ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Can_t Leave You Alone ft. Juice WRLD (Official Lyric Video)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=200.88s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Can't Leave You Alone ft. Juice WRLD (Official Lyric Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 87ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Cold ft. Future (Official Music Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=410.472s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Cold ft. Future (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 116ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Don_t Wanna Know (Official Music Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=378.744s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Don't Wanna Know (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 81ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=178.536s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Echo ft. blackbear (Official Lyric Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 86ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=274.344s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 88ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Goodnight Goodnight (Official Music Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=248.448s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Goodnight Goodnight (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 85ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Lost (Official Music Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=187.536s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Lost (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 79ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - One Light ft. Bantu (Official Lyric Video)(MP3_160K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=214.008s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - One Light ft. Bantu (Official Lyric Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 86ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | duracion=274.344s | artista=Maroon5VEVO
*  ℹ️    album=Maroon5VEVO
*  ℹ️    titulo=Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)
*  ℹ️    portada=null
*  ℹ️    meta.verExtracion=reducida | meta.conPortada=false | 86ms
*  ✅ Serializable a JSON
*  ✅ Reducida no trae campos de completa
*
*══════════════════════════════════════════════════════════════════════════════
*  3. EXTRACCION COMPLETA (3 primeros archivos)
*══════════════════════════════════════════════════════════════════════════════
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | codec=mp3 | canales=2 | frecuencia=48000
*  ℹ️    bitrate=320000 | genero=null | anio=null | fecha=null
*  ℹ️    pista=null | disco=null | contribuidor=Lavc58.13 | albumArtista=null
*  ℹ️    comentarios=null
*  ✅ duracion presente
*  ✅ artista presente
*  ✅ album presente
*  ✅ titulo presente
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | codec=mp3 | canales=2 | frecuencia=48000
*  ℹ️    bitrate=320000 | genero=null | anio=null | fecha=null
*  ℹ️    pista=null | disco=null | contribuidor=Lavc58.13 | albumArtista=null
*  ℹ️    comentarios=null
*  ✅ duracion presente
*  ✅ artista presente
*  ✅ album presente
*  ✅ titulo presente
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Love The Way You Lie ft. Rihanna(MP3_320K).mp3
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=true | codec=mp3 | canales=2 | frecuencia=48000
*  ℹ️    bitrate=320000 | genero=null | anio=null | fecha=null
*  ℹ️    pista=null | disco=null | contribuidor=Lavc58.13 | albumArtista=null
*  ℹ️    comentarios=null
*  ✅ duracion presente
*  ✅ artista presente
*  ✅ album presente
*  ✅ titulo presente
*
*══════════════════════════════════════════════════════════════════════════════
*  4. EXTRACCION CON PORTADA (conPortada: true)
*══════════════════════════════════════════════════════════════════════════════
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video
*──────────────────────────────────────────────────────────────────────────────
*  ✅ Portada extraida: 235200 chars base64
*  ℹ️    meta.portadaMime=image/png
*
*──────────────────────────────────────────────────────────────────────────────
*  Archivo: Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ Portada extraida: 613204 chars base64
*  ℹ️    meta.portadaMime=image/png
*
*══════════════════════════════════════════════════════════════════════════════
*  5. BASE DE ERRORES
*══════════════════════════════════════════════════════════════════════════════
*
*──────────────────────────────────────────────────────────────────────────────
*  5.1 Ruta inexistente
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=false como se esperaba
*  ❌ codigo incorrecto: E_FFPROBE
*
*──────────────────────────────────────────────────────────────────────────────
*  5.2 Ruta vacía / null
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=false como se esperaba
*  ❌ codigo incorrecto
*
*──────────────────────────────────────────────────────────────────────────────
*  5.3 Archivo dañado (basura con extensión .mp3)
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=false como se esperaba
*  ✅ codigo=E_FFPROBE (E_DANADO o E_FFPROBE)
*
*──────────────────────────────────────────────────────────────────────────────
*  5.4 Binario ffprobe inexistente
*──────────────────────────────────────────────────────────────────────────────
*  ✅ ok=false como se esperaba
*  ❌ codigo incorrecto: E_RUTA
*
*══════════════════════════════════════════════════════════════════════════════
*  6. HELPERS PUROS
*══════════════════════════════════════════════════════════════════════════════
*
*──────────────────────────────────────────────────────────────────────────────
*  limpiarString
*──────────────────────────────────────────────────────────────────────────────
*  ✅ trim ok
*  ✅ vacío -> null ok
*  ✅ null -> null ok
*
*──────────────────────────────────────────────────────────────────────────────
*  limpiarNumero
*──────────────────────────────────────────────────────────────────────────────
*  ✅ string numérico ok
*  ✅ no numérico -> null ok
*  ✅ cero ok
*
*──────────────────────────────────────────────────────────────────────────────
*  detectarMimeImagen
*──────────────────────────────────────────────────────────────────────────────
*  ✅ JPEG ok
*  ✅ PNG ok
*  ✅ basura -> null ok
*
*──────────────────────────────────────────────────────────────────────────────
*  parsearSalidaFFProbe
*──────────────────────────────────────────────────────────────────────────────
*  ✅ JSON válido ok
*  ✅ JSON inválido -> null ok
*
*──────────────────────────────────────────────────────────────────────────────
*  normalizarAjustes
*──────────────────────────────────────────────────────────────────────────────
*  ✅ defaults ok
*  ✅ override ok
*  ✅ verExtracion inválida -> reducida
*
*══════════════════════════════════════════════════════════════════════════════
*  RESUMEN FINAL
*══════════════════════════════════════════════════════════════════════════════
*  ✅ OK:    48
*  ❌ FAIL:  3
*  ⚠️  WARN:  0
*
*💥 HAY FALLOS
*/