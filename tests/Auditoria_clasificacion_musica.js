// ============================================================================
// tests/Auditoria_clasificacion_musica.js
// Auditoría aislada de ClasificarAudio/ClasificacionMusica.js
//
// Ejecutar con:
//   node tests/Auditoria_clasificacion_musica.js
//
// Flujo: llama a clasificarMusica (orquestador) con archivos reales,
// audita la salida completa: metadatos, nombre limpio, versión, duración, etc.
// ============================================================================

const path = require('path');
const fs = require('fs');
const os = require('os');

const Clasificacion = require('../ClasificarAudio/ClasificacionMusica.js');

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
// TEST 2: Clasificación real (versión reducida, default)
// ----------------------------------------------------------------------------
async function testClasificacionReducida(rutas) {
    titulo('2. CLASIFICACION REAL - VERSION REDUCIDA (default)');

    for (const ruta of rutas) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Clasificacion.clasificarMusica(ruta, {}, BINARIOS);

        if (!res.ok) {
            fail('ok=false | etapa=' + (res.error && res.error.etapa) +
                 ' | codigo=' + (res.error && res.error.codigo) +
                 ' | ' + (res.error && res.error.mensaje));
            totalFail++;
            continue;
        }

        ok('ok=true');
        info('  NombreOriginal: ' + res.NombreOriginal);
        info('  NombreLimpio:   ' + res.NombreLimpio);
        info('  Formato:        ' + res.Formato);
        info('  Tamano:         ' + res.Tamano);
        info('  Duracion:       ' + res.duracion);
        info('  Version:        ' + res.version);
        info('  FechaDeCreacion:' + res.FechaDeCreacion);
        info('  Portada:        ' + (res.Portada ? 'base64(' + res.Portada.length + ' chars)' : 'null'));

        // 2.1 Salida serializable a JSON
        try {
            JSON.stringify(res);
            ok('Serializable a JSON');
        } catch (e) {
            fail('NO serializable a JSON: ' + e.message);
            totalFail++;
        }

        // 2.2 Estructura mínima esperada
        assert(typeof res.NombreOriginal === 'string' && res.NombreOriginal.length > 0,
            'NombreOriginal presente', 'NombreOriginal ausente');
        assert(typeof res.NombreLimpio === 'string' && res.NombreLimpio.length > 0,
            'NombreLimpio presente', 'NombreLimpio ausente');
        assert(res.MetadatosLimpio && typeof res.MetadatosLimpio === 'object',
            'MetadatosLimpio presente', 'MetadatosLimpio ausente');
        assert(res.MetadatosExtraidos && typeof res.MetadatosExtraidos === 'object',
            'MetadatosExtraidos presente', 'MetadatosExtraidos ausente');
        assert(res.ruta === ruta, 'ruta coincide', 'ruta no coincide');

        // 2.3 En versión reducida, los campos de completa deben ser NO_VERSION_COMPLETA
        const ml = res.MetadatosLimpio;
        const camposCompleta = Clasificacion.CAMPOS_COMPLETA;
        let todosNoVersion = true;
        for (const c of camposCompleta) {
            if (ml[c] !== Clasificacion.NO_VERSION_COMPLETA) {
                todosNoVersion = false;
                break;
            }
        }
        assert(todosNoVersion,
            'Campos de completa = "' + Clasificacion.NO_VERSION_COMPLETA + '" en reducida',
            'Algún campo de completa no tiene NO_VERSION_COMPLETA: ' + JSON.stringify(ml));

        // 2.4 MetadatosExtraidos no debe tener "undefined"
        const me = res.MetadatosExtraidos;
        const hayUndef = Object.values(me).some(v => v === undefined);
        assert(!hayUndef, 'MetadatosExtraidos sin undefined', 'MetadatosExtraidos tiene undefined');

        // 2.5 MetadatosLimpio no debe tener "undefined"
        const hayUndefL = Object.values(ml).some(v => v === undefined);
        assert(!hayUndefL, 'MetadatosLimpio sin undefined', 'MetadatosLimpio tiene undefined');

        // 2.6 Duración con formato mm:ss o h:mm:ss
        assert(/^\d{1,2}:\d{2}(:\d{2})?$/.test(res.duracion),
            'duracion formato valido: ' + res.duracion,
            'duracion formato invalido: ' + res.duracion);

        // 2.7 Versión: si es "No encontrado" es válido (no todos los nombres la tienen)
        if (res.version === Clasificacion.NO_ENCONTRADO_VERSION) {
            info('  version = "' + Clasificacion.NO_ENCONTRADO_VERSION + '" (valido si el nombre no la indica)');
        } else {
            ok('  version detectada: ' + res.version);
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 3: Clasificación real - versión completa (3 primeros)
// ----------------------------------------------------------------------------
async function testClasificacionCompleta(rutas) {
    titulo('3. CLASIFICACION REAL - VERSION COMPLETA (3 primeros)');

    const muestra = rutas.slice(0, 3);
    for (const ruta of muestra) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Clasificacion.clasificarMusica(
            ruta,
            { verExtracion: 'completa', conPortada: false },
            BINARIOS
        );

        if (!res.ok) {
            fail('ok=false | ' + (res.error && res.error.codigo));
            totalFail++;
            continue;
        }

        const ml = res.MetadatosLimpio;
        const me = res.MetadatosExtraidos;

        ok('ok=true');
        info('  NombreLimpio: ' + res.NombreLimpio);
        info('  MetadatosLimpio: ' + JSON.stringify(ml));
        info('  MetadatosExtraidos: ' + JSON.stringify(me));

        // 3.1 Campos de completa NO deben ser NO_VERSION_COMPLETA
        for (const c of Clasificacion.CAMPOS_COMPLETA) {
            assert(ml[c] !== Clasificacion.NO_VERSION_COMPLETA,
                'campo "' + c + '" activo (no es NO_VERSION_COMPLETA)',
                'campo "' + c + '" sigue en NO_VERSION_COMPLETA');
        }

        // 3.2 Campos base presentes
        assert(ml.titulo && ml.titulo !== Clasificacion.NO_ENCONTRADO,
            'titulo limpio presente: ' + ml.titulo,
            'titulo limpio ausente');
        assert(ml.artist && ml.artist !== Clasificacion.NO_ENCONTRADO,
            'artist limpio presente: ' + ml.artist,
            'artist limpio ausente');

        // 3.3 MetadatosExtraidos con codec/bitrate reales
        assert(me.codec !== Clasificacion.NO_ENCONTRADO,
            'codec extraido: ' + me.codec,
            'codec extraido ausente');
    }
}

// ----------------------------------------------------------------------------
// TEST 4: Clasificación con portada (2 primeros)
// ----------------------------------------------------------------------------
async function testClasificacionConPortada(rutas) {
    titulo('4. CLASIFICACION CON PORTADA (2 primeros)');

    const muestra = rutas.slice(0, 17);
    for (const ruta of muestra) {
        const nombre = path.basename(ruta);
        sub('Archivo: ' + nombre.slice(0, 70));

        const res = await Clasificacion.clasificarMusica(
            ruta,
            { conPortada: true, verExtracion: 'completa' },
            BINARIOS
        );

        if (!res.ok) {
            fail('ok=false | ' + (res.error && res.error.codigo));
            totalFail++;
            continue;
        }

        if (res.Portada) {
            ok('Portada extraida: ' + res.Portada.length + ' chars base64');
            ok('Portada extraida: ' + res.MetadatosLimpio.artist);
            ok('Portada extraida: ' + res.MetadatosLimpio.album);
            ok('Portada extraida: ' + res.NombreLimpio);
            ok('Portada extraida: ' + res.NombreOriginal);
            ok('Portada extraida: ' + res.NombreAPI);
        } else {
            warn('No hay portada embebida (Portada=null). Es valido.');
            totalWarn++;
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 5: Base de errores del orquestador
// ----------------------------------------------------------------------------
async function testErrores(rutas) {
    titulo('5. BASE DE ERRORES DEL ORQUESTADOR');

    // 5.1 Ruta vacía / null
    sub('5.1 Ruta vacía / null');
    {
        const res = await Clasificacion.clasificarMusica('', {}, BINARIOS);
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === 'E_RUTA',
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
        assert(res.error && res.error.etapa === 'extrayendo',
            'etapa=extrayendo', 'etapa incorrecta: ' + (res.error && res.error.etapa));
    }

    // 5.2 Ruta no string
    sub('5.2 Ruta no string (número)');
    {
        const res = await Clasificacion.clasificarMusica(12345, {}, BINARIOS);
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.codigo === 'E_RUTA',
            'codigo=' + (res.error && res.error.codigo) + ' (E_RUTA)',
            'codigo incorrecto: ' + (res.error && res.error.codigo));
    }

    // 5.3 Archivo inexistente
    sub('5.3 Archivo inexistente');
    {
        const rutaFalsa = path.join(CARPETA_MUSICA, 'NO_EXISTE_ESTE_ARCHIVO.mp3');
        const res = await Clasificacion.clasificarMusica(rutaFalsa, {}, BINARIOS);
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.etapa === 'extrayendo',
            'etapa=extrayendo', 'etapa incorrecta: ' + (res.error && res.error.etapa));
        assert(res.error && res.error.codigo && res.error.codigo.startsWith('E_'),
            'codigo de error con prefijo E_: ' + res.error.codigo,
            'codigo sin prefijo E_: ' + (res.error && res.error.codigo));
    }

    // 5.4 Binario ffprobe inexistente
    sub('5.4 Binario ffprobe inexistente');
    if (rutas.length > 0) {
        const res = await Clasificacion.clasificarMusica(
            rutas[0],
            {},
            { ffprobe: 'ffprobe_que_no_existe_xyz' }
        );
        assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
        assert(res.error && res.error.etapa === 'extrayendo',
            'etapa=extrayendo', 'etapa incorrecta: ' + (res.error && res.error.etapa));
    }

    // 5.5 Archivo dañado
    sub('5.5 Archivo dañado (basura con extensión .mp3)');
    {
        const rutaDanada = path.join(os.tmpdir(), 'LUNA_clasif_danado_' + Date.now() + '.mp3');
        try {
            fs.writeFileSync(rutaDanada, 'esto no es un mp3 valido, es basura ' + Date.now());
            const res = await Clasificacion.clasificarMusica(rutaDanada, {}, BINARIOS);
            assert(res.ok === false, 'ok=false como se esperaba', 'debía ser ok=false');
            assert(res.error && res.error.etapa === 'extrayendo',
                'etapa=extrayendo', 'etapa incorrecta: ' + (res.error && res.error.etapa));
        } finally {
            try { fs.unlinkSync(rutaDanada); } catch (e) {}
        }
    }
}

// ----------------------------------------------------------------------------
// TEST 6: Helpers puros del orquestador
// ----------------------------------------------------------------------------
function testHelpersPuros() {
    titulo('6. HELPERS PUROS DEL ORQUESTADOR');

    // detectarArtistaPostizo
    sub('detectarArtistaPostizo');
    {
        const r1 = Clasificacion.detectarArtistaPostizo('Artista - Titulo');
        assert(r1.artistaPostizo === 'Artista' && r1.nombreSinPostizo === 'Titulo',
            'corta en " - "', 'falló: ' + JSON.stringify(r1));

        const r2 = Clasificacion.detectarArtistaPostizo('Artista _ Titulo');
        assert(r2.artistaPostizo === 'Artista' && r2.nombreSinPostizo === 'Titulo',
            'corta en " _"', 'falló: ' + JSON.stringify(r2));

        const r3 = Clasificacion.detectarArtistaPostizo('SinSeparador');
        assert(r3.artistaPostizo === null && r3.nombreSinPostizo === 'SinSeparador',
            'sin separador -> null', 'falló: ' + JSON.stringify(r3));

        const r4 = Clasificacion.detectarArtistaPostizo(null);
        assert(r4.artistaPostizo === null, 'null -> artistaPostizo null', 'falló: ' + JSON.stringify(r4));

        const r5 = Clasificacion.detectarArtistaPostizo(' - Titulo');
        assert(r5.artistaPostizo === null, 'separador al inicio -> null', 'falló: ' + JSON.stringify(r5));
    }

    // detectarVersion
    sub('detectarVersion');
    {
        assert(Clasificacion.detectarVersion('Tema (Official Video)') === 'Official',
            'detecta Official', 'falló: ' + Clasificacion.detectarVersion('Tema (Official Video)'));
        assert(Clasificacion.detectarVersion('Tema Remix') === 'Remix',
            'detecta Remix', 'falló: ' + Clasificacion.detectarVersion('Tema Remix'));
        assert(Clasificacion.detectarVersion('Tema Live') === 'Live',
            'detecta Live', 'falló: ' + Clasificacion.detectarVersion('Tema Live'));
        assert(Clasificacion.detectarVersion('Tema sin nada') === Clasificacion.NO_ENCONTRADO_VERSION,
            'sin versión -> No encontrado', 'falló: ' + Clasificacion.detectarVersion('Tema sin nada'));
        assert(Clasificacion.detectarVersion(null) === Clasificacion.NO_ENCONTRADO_VERSION,
            'null -> No encontrado', 'falló');
    }

    // formatearTamano
    sub('formatearTamano');
    {
        assert(Clasificacion.formatearTamano(0) === '0 B', '0 -> 0 B', 'falló: ' + Clasificacion.formatearTamano(0));
        assert(Clasificacion.formatearTamano(1024) === '1.00 KB', '1024 -> 1.00 KB', 'falló: ' + Clasificacion.formatearTamano(1024));
        assert(Clasificacion.formatearTamano(1024 * 1024) === '1.00 MB', '1MB ok', 'falló: ' + Clasificacion.formatearTamano(1024 * 1024));
        assert(Clasificacion.formatearTamano(null) === '0 B', 'null -> 0 B', 'falló');
    }

    // formatearDuracion
    sub('formatearDuracion');
    {
        assert(Clasificacion.formatearDuracion(0) === '00:00', '0 -> 00:00', 'falló: ' + Clasificacion.formatearDuracion(0));
        assert(Clasificacion.formatearDuracion(65) === '01:05', '65 -> 01:05', 'falló: ' + Clasificacion.formatearDuracion(65));
        assert(Clasificacion.formatearDuracion(3661) === '1:01:01', '3661 -> 1:01:01', 'falló: ' + Clasificacion.formatearDuracion(3661));
        assert(Clasificacion.formatearDuracion(null) === '00:00', 'null -> 00:00', 'falló');
    }

    // obtenerFormato
    sub('obtenerFormato');
    {
        assert(Clasificacion.obtenerFormato('/a/b/c.mp3') === 'MP3', 'mp3 -> MP3', 'falló: ' + Clasificacion.obtenerFormato('/a/b/c.mp3'));
        assert(Clasificacion.obtenerFormato('/a/b/c.flac') === 'FLAC', 'flac -> FLAC', 'falló');
        assert(Clasificacion.obtenerFormato('/a/b/c') === 'DESCONOCIDO', 'sin ext -> DESCONOCIDO', 'falló: ' + Clasificacion.obtenerFormato('/a/b/c'));
    }

    // construirMetadatosExtraidos
    sub('construirMetadatosExtraidos');
    {
        const m = Clasificacion.construirMetadatosExtraidos(
            { titulo: 'Tema', artista: 'Artista', album: 'Album' },
            'NombreOriginal'
        );
        assert(m.titulo === 'Tema', 'titulo ok', 'falló: ' + m.titulo);
        assert(m.artist === 'Artista', 'artist ok', 'falló: ' + m.artist);
        assert(m.album === 'Album', 'album ok', 'falló: ' + m.album);
        assert(m.genero === Clasificacion.NO_ENCONTRADO, 'genero ausente -> NO_ENCONTRADO', 'falló: ' + m.genero);
        assert(m.codec === Clasificacion.NO_ENCONTRADO, 'codec ausente -> NO_ENCONTRADO', 'falló');
    }

    // construirMetadatosLimpio (reducida)
    sub('construirMetadatosLimpio (reducida)');
    {
        const m = Clasificacion.construirMetadatosLimpio(
            { titulo: 'Tema', artist: 'Artista', album: 'Album', artistSecundario: null },
            {},
            'reducida'
        );
        assert(m.titulo === 'Tema', 'titulo ok', 'falló');
        assert(m.artist === 'Artista', 'artist ok', 'falló');
        assert(m.genero === Clasificacion.NO_VERSION_COMPLETA, 'genero = NO_VERSION_COMPLETA', 'falló: ' + m.genero);
        assert(m.codec === Clasificacion.NO_VERSION_COMPLETA, 'codec = NO_VERSION_COMPLETA', 'falló');
    }

    // construirMetadatosLimpio (completa)
    sub('construirMetadatosLimpio (completa)');
    {
        const m = Clasificacion.construirMetadatosLimpio(
            { titulo: 'Tema', artist: 'Artista', album: 'Album' },
            { genero: 'Pop', codec: 'mp3', bitrate: 320000 },
            'completa'
        );
        assert(m.genero === 'Pop', 'genero limpio ok', 'falló: ' + m.genero);
        assert(m.codec === 'mp3', 'codec limpio ok', 'falló: ' + m.codec);
        assert(m.bitrate === '320000', 'bitrate limpio ok', 'falló: ' + m.bitrate);
        assert(m.anio === Clasificacion.NO_ENCONTRADO, 'anio ausente -> NO_ENCONTRADO', 'falló');
    }
}

// ----------------------------------------------------------------------------
// TEST 7: Coherencia de constantes
// ----------------------------------------------------------------------------
function testConstantes() {
    titulo('7. CONSTANTES');

    assert(typeof Clasificacion.NO_ENCONTRADO === 'string' && Clasificacion.NO_ENCONTRADO.length > 0,
        'NO_ENCONTRADO definida: "' + Clasificacion.NO_ENCONTRADO + '"', 'NO_ENCONTRADO inválida');
    assert(typeof Clasificacion.NO_ENCONTRADO_VERSION === 'string' && Clasificacion.NO_ENCONTRADO_VERSION.length > 0,
        'NO_ENCONTRADO_VERSION definida: "' + Clasificacion.NO_ENCONTRADO_VERSION + '"', 'NO_ENCONTRADO_VERSION inválida');
    assert(typeof Clasificacion.NO_VERSION_COMPLETA === 'string' && Clasificacion.NO_VERSION_COMPLETA.length > 0,
        'NO_VERSION_COMPLETA definida: "' + Clasificacion.NO_VERSION_COMPLETA + '"', 'NO_VERSION_COMPLETA inválida');
    assert(Array.isArray(Clasificacion.CAMPOS_COMPLETA) && Clasificacion.CAMPOS_COMPLETA.length > 0,
        'CAMPOS_COMPLETA es array no vacío (' + Clasificacion.CAMPOS_COMPLETA.length + ' campos)',
        'CAMPOS_COMPLETA inválido');
    assert(Array.isArray(Clasificacion.VERSIONES_CONOCIDAS) && Clasificacion.VERSIONES_CONOCIDAS.length > 0,
        'VERSIONES_CONOCIDAS es array no vacío (' + Clasificacion.VERSIONES_CONOCIDAS.length + ' versiones)',
        'VERSIONES_CONOCIDAS inválido');
}

// ----------------------------------------------------------------------------
// GLOBAL
// ----------------------------------------------------------------------------
let rutasGlobales = [];

async function main() {
    console.log('\n🎵 AUDITORIA: ClasificacionMusica.js 🎵');
    console.log('Fecha: ' + new Date().toISOString());

    rutasGlobales = testExistenciaArchivos();

    if (rutasGlobales.length === 0) {
        warn('No hay archivos reales para probar. Se omite la clasificación real.');
    } else {
        //await testClasificacionReducida(rutasGlobales);
        //await testClasificacionCompleta(rutasGlobales);
        await testClasificacionConPortada(rutasGlobales);
    }

    await testErrores(rutasGlobales);
    testHelpersPuros();
    testConstantes();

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