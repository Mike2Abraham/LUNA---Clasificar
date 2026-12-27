// ============================================================================
// probe_LUNA_2.js
// Probe de observacion RONDA 2.
// - Soporta RUTAS_PRUEBA como array (bien manejado, sin ReferenceError)
// - Corre LUNA() con cada ruta (string simple)
// - Prueba las 5 variantes de entrada con la primera ruta
// - Prueba entradas invalidas (null, {}, 123, [])
// - Imprime resumen tabular al final
// NO decide, NO arregla, NO toca LUNA ni Clasificacion.
// ============================================================================

const fs = require('fs');
const path = require('path');

// ============================================================================
// CONFIGURACION DE PRUEBA
// ============================================================================

// Rutas reales (video + audio mezclados en el mismo array).
const RUTAS_PRUEBA = [
    // ---- VIDEO ----
    //"D:\\ANIME\\Bewitched Agnes\\Bewitched Agnes - 01.mp4",
    //"D:\\ANIME\\Bewitched Agnes\\Bewitched Agnes - 02.mp4",
    //"D:\\ANIME\\Bewitched Agnes\\Bewitched Agnes - 03.mp4",
    //"D:\\ANIME\\Bewitched Agnes\\Bewitched Agnes - 04.mp4",
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\Exatlon Mexico [T10] - [TX] [037].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\La Novia - 107 [15-10-2026] [Corregido].mp4',
    //'D:\\ANIME\\Code Geass 2\\[D-SnF] Code Geass - Lelouch of the Rebellion R2 - 11 [BD 1080p].mkv',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\La Isla de Las Tentaciones [T11] - [Debate - 005].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\Dueña de Mi - 139 [16-10-2026].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\La Mujer Prohibida - 061 [FINAL].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\pocoyo (2) [12-2-26].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\#Zombie Sagashitemasu 3 Sub Español Online gratis — JkAnime.mp4',
    //'D:\\MÚSICA\\NEW\\Bebe_Rexha_-_Im_A_Mess_[Official_Music_Video](360p).mp4',
    //'D:\\MÚSICA\\NEW\\Evanescence - Bring Me To Life (Official Music Video)(720P_HD).mp4',
    //'D:\\MÚSICA\\NEW\\VID_20261101_143022.mp4',
    //'D:\\MÚSICA\\NEW\\Screen_Recording_20250713-012858_Chrome.mp4',
    //'D:\\MÚSICA\\NEW\\ScreenCapture_20261101-143022.mp4',
    //'D:\\MÚSICA\\NEW\\ScreenRecord_20261101-143022.mp4',
    //"D:\\AA-PC\\8 Gadget Pack Windows 10\\houses\\new\\Screen_Recording_20260630-062254_Chrome.mp4",
    //"D:\\COSAS DE CELULAR\\Movies\\Screen_Recording_20241030-143737_Lite.mp4",
    //"D:\\PELIS\\YOUTUBE\\quitar clave\\20241209_030541.mp4",
    //"D:\\PELIS\\YOUTUBE\\vide025\\bios sec.mp4",
    //"D:\\PELIS\\YOUTUBE\\video26\\FINAL.mp4",
    //'D:\\ANIME\\Novela\\Ciudad Lejana 138.mp4',
    //'D:\\ANIME\\Novela\\Ciudad Lejana 137.mp4',
    //'D:\\ANIME\\Novela\\Ciudad Lejana 139.mp4',
    //"D:\\PELIS\\YOUTUBE\\quitar clave\\20241209_031341.mp4",
    //"D:\\ANIME\\amv\\Kazuma Satou vs Subaru Natsuki __ Batallas de Rap Random __ Midoriya.mp4",
    //"D:\\ANIME\\amv\\Epicas batallas de rap del frikismo - Eren Jaeger vs. Kirito.mp4",
    //"D:\\ANIME\\amv\\Dua Lipa - Love Again (Official Music Video).mp4",
    //"D:\\ANIME\\amv\\MUSHOKU TENSEI AMV - DEPRESSION REINCARNATION(360P).mp4",
    //'D:\\MÚSICA\\NEW\\Yomil y el Dany - SANTA 2 (video oficial) _drill(480P)_1.mp4',
    //"D:\\ANIME\\amv\\「AMV」Call Me War(360P).mp4",
    //"D:\\ANIME\\amv\\AIM WIND X 𓂀 MANTRAS DE ENERGÍA「Official AMV」(480P).mp4",
    //"D:\\ANIME\\amv\\AIM_WIND_X_-_Que_sepas_quién_Soy_ft_Be_Hero_X_-_AMV_4KJ(360p).mp4",
    //"D:\\ANIME\\amv\\ANIME_VS_VIDEOJUEGOS_-_Especial_5k_PT.2_-_DarkStar_ft_Varios_artistas.mp4",
    //"D:\\ANIME\\amv\\Ash Ketchum vs Yugi Muto. Épicas Batallas de Rap del Frikismo T2_ Keyblade (Low).mp4",
    //"D:\\ANIME\\amv\\BAD_BUNNY_VS_BUGS_BUNNY_-_BATALLAS_VIRALES_DE_TRAP_-_ROMA_NOLAVOZ_-_Videoclip_Oficial_(144p).mp4",
    //"D:\\ANIME\\amv\\Batman vs Iron man, picas Batallas de Rap del Frikismo _ Keyblade - YouTube.mp4",
    //"D:\\ANIME\\amv\\Crossing Field - Subtitulado Al Español - Sword Art Online OP1.mp4",
    //"D:\\ANIME\\amv\\Deadpool vs Deathstroke. Épicas Batallas de Rap del Frikismo _ Keyblade.mp4",
    //"D:\\ANIME\\amv\\Dua Lipa - Love Again (Official Music Video).mp4",
    //"D:\\ANIME\\amv\\El rap del anime himno del otaku.mp4",
    //"D:\\ANIME\\amv\\Épicas batallas de rap del frikismo - Eren Jaeger vs. Kirito.mp4",
    //"D:\\ANIME\\amv\\Épicas batallas de rap del frikismo - Kira vs. L.mp4",
    //"D:\\ANIME\\amv\\Finn vs Mordecai. Épicas Batallas de Rap del Frikismo _ Keyblade ft. Kinox y Vau Boy.mp4",
    //"D:\\ANIME\\amv\\Generaciones_del_Anime_-_MACRO_BATALLA_DE_RAP_-_Kballero_ft_Keyto_-_Mas_Prod_Hollywoodlegends360p.mp4",
    //"D:\\ANIME\\amv\\Goku vs Naruto 2. Épicas Batallas de Rap del Frikismo _ Keyblade ft. Mediyak, Sharkness & Cyclo.mp4",
    //"D:\\ANIME\\amv\\Goku vs Naruto. Épicas Batallas de Rap del Frikismo _ Keyblade ft. Mediyak.mp4",
    //"D:\\ANIME\\amv\\Jujutsu Kaisen.mp4",
    //"D:\\ANIME\\amv\\Kazuma Satou vs Subaru Natsuki -_ Batallas de Rap Random _ Midorya.mp4",
    //"D:\\ANIME\\amv\\Ken_Kaneki_vs_Shinichi_Izumi_-_Épicas_Batallas_de_Rap_del_Frikismo__Keyblade_(Low).mp4",
    //"D:\\ANIME\\amv\\King Kong vs Godzilla. picas Batallas de Rap del Frikismo _ Keyblade - YouTube.mp4",
    //"D:\\ANIME\\amv\\LAS 3 GRANDES MENTIRAS DEL ANIME.mp4",
    //"D:\\ANIME\\amv\\Light Yagami vs Lelouch Lamperouge. Épicas Batallas de Rap del Frikismo S2 _Keyblade.mp4",
    //"D:\\ANIME\\amv\\Luffy vs Ichigo. Épicas Batallas de Rap del Frikismo S2 _Keyblade ft. Sharkness & Miree.mp4",
    //"D:\\ANIME\\amv\\Mario vs Sonic. Épicas Batallas de Rap del Frikismo _ Keyblade.mp4",
    //"D:\\ANIME\\amv\\MUSHOKU TENSEI AMV - DEPRESSION REINCARNATION(360P).mp4",
    //"D:\\ANIME\\amv\\Yuno vs Lucy. Épicas Batallas de Rap del Frikismo S2 _Keyblade ft. Asuna & Maydawa.mp4",

    // ---- AUDIO (música real) ----
    'D:\\MÚSICA\\Maroon 5\\Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video](MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Love The Way You Lie ft. Rihanna(MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla _ign(MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album) [Official Music Video](MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Whiskey ft. A_AP Rocky (Audio)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Official Music Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Can_t Leave You Alone ft. Juice WRLD (Official Lyric Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Cold ft. Future (Official Music Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Don_t Wanna Know (Official Music Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Goodnight Goodnight (Official Music Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Lost (Official Music Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - One Light ft. Bantu (Official Lyric Video)(MP3_160K).mp3',
    'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3',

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

// ============================================================================
// HELPERS DE IMPRESION
// ============================================================================

function linea(char = '=', n = 78) {
    return char.repeat(n);
}

function titulo(texto) {
    console.log('\n' + linea('='));
    console.log('  ' + texto);
    console.log(linea('='));
}

function sub(texto) {
    console.log('\n' + linea('-'));
    console.log('  ' + texto);
    console.log(linea('-'));
}

function safeStringify(obj) {
    try {
        return JSON.stringify(obj, null, 2);
    } catch (e) {
        return '[no serializable: ' + e.message + ']';
    }
}

function padRight(s, n) {
    s = String(s == null ? '' : s);
    if (s.length >= n) return s.substring(0, n);
    return s + ' '.repeat(n - s.length);
}

// ============================================================================
// IMPRIMIR REPORTE DE BANDERAS
// ============================================================================

function imprimirReporteBanderas(nombreArchivo, reporte) {
    if (!reporte) {
        console.log('    (sin reporte de banderas)');
        return;
    }

    const categorias = ['serie', 'pelicula', 'variado'];
    for (const cat of categorias) {
        const r = reporte[cat];
        if (!r) continue;

        console.log(`    [${cat.toUpperCase()}]  puntos = ${r.puntos}`);

        if (Array.isArray(r.banderasQueSumaron) && r.banderasQueSumaron.length > 0) {
            console.log('      banderas que sumaron:');
            for (const b of r.banderasQueSumaron) {
                console.log(`        - ${b.nombre}  (+${b.puntos})`);
            }
        } else {
            console.log('      banderas que sumaron: (ninguna)');
        }

        if (r.detecciones && Object.keys(r.detecciones).length > 0) {
            console.log('      detecciones:');
            const det = safeStringify(r.detecciones);
            det.split('\n').forEach(l => console.log('        ' + l));
        }
    }
}

// ============================================================================
// HELPER: correr pipeline a mano para inspeccionar el paquete interno
// (replica crearPaqueteVacio, que no esta exportado)
// ============================================================================

function crearPaqueteVacioLocal() {
    return {
        entradaOriginal: null,
        tipoEntrada: null,
        rutas: [],
        opciones: { sin_metadato: false, metadatos: [], formatoSalida: 'json' },
        archivos: [],
        puntajes: { pelicula: 0, serie: 0, variado: 0 },
        banderas: {},
        resultados: [],
        salida: null,
        errores: [],
        meta: { inicio: Date.now(), fin: 0, duracionMs: 0 }
    };
}

async function inspeccionarPaqueteInterno(LUNA, ruta, etiqueta) {
    console.log(`\n    >>> Inspeccion interna: ${etiqueta}`);
    try {
        const paquete = crearPaqueteVacioLocal();
        LUNA.normalizarEntrada(paquete, ruta);

        // Detectar si es audio (misma logica que usa LUNA internamente)
        let esAudio = false;
        try {
            const { audioSS, videoSS } = require('../ExtencionesMAP.js');
            esAudio = LUNA.decidirTipoPorExtension(paquete.rutas, audioSS, videoSS) === 'audio';
        } catch (e) {
            // Si no se puede requerir ExtencionesMAP, asumimos video
            esAudio = false;
        }

        if (esAudio) {
            // El pipeline de audio: normalizarEntrada -> procesarAudio -> transformarSalida
            // procesarAudio NO esta exportado por LUNA, pero LUNA.LUNA() ya lo hace.
            // Aqui replicamos solo lo observable del paquete interno para audio.
            console.log('        (archivo de AUDIO: pipeline usa procesarAudio)');
            // No podemos llamar a procesarAudio (no exportado), asi que dejamos
            // que LUNA.LUNA() ya haya corrido y mostramos la salida por separado.
            return;
        }

        await LUNA.extraerDatos(paquete);
        await LUNA.clasificarPorBanderas(paquete);
        LUNA.tomarDecision(paquete);
        LUNA.transformarSalida(paquete);

        for (const a of paquete.archivos) {
            console.log('        archivo:', a.nombreOriginal);
            console.log('        duracion:', a.duracion);
            console.log('        nombreLimpio (extraerDatos):', JSON.stringify(a.nombreLimpio));
            console.log('        info.nombreLimpio:', JSON.stringify(a.info && a.info.nombreLimpio));
            console.log('        info.serie:', JSON.stringify(a.info && a.info.serie));
        }

        const reportes = Array.isArray(paquete.banderas) ? paquete.banderas : [];
        for (const item of reportes) {
            imprimirReporteBanderas(item.ruta, item.reporte);
        }

        console.log('        decision final:', paquete.resultados.map(r => r.esCC).join(', '));
        console.log('        errores paquete:', paquete.errores.length);

    } catch (e) {
        console.error('        !! fallo la inspeccion interna:', e && e.stack ? e.stack : e);
    }
}

// ============================================================================
// PROBE PRINCIPAL
// ============================================================================

async function llamar_a_LUNA() {
    let LUNA, Clasificacion;
    try {
        Clasificacion = require('../Clasificacion.js');
        console.log('  Clasificacion.js OK');
    } catch (e) {
        console.error('  !! FALLO Clasificacion.js');
        console.error(e && e.stack ? e.stack : e);
        return;
    }
    try {
        LUNA = require('../LUNA_clasificador.js');


        LUNA.setBinariosFromFolder('D:\\NAtifevierddd\\ffmpeg-static'); //cambialo a merced ej: D:\\NAtifevierddd\\ffmpeg-static\\
        console.log('  LUNA_clasificador.js OK');
    } catch (e) {
        console.error('  !! FALLO LUNA_clasificador.js');
        console.error(e && e.stack ? e.stack : e);
        return;
    }

    const res = LUNA.infoDBMetadata();
    console.log('respuesta:', res)

    return { LUNA, Clasificacion };
}

// ============================================================================
// DETECTAR SI UNA RUTA ES AUDIO (para log y resumen)
// ============================================================================
function esRutaAudio(ruta) {
    try {
        const { audioSS, videoSS } = require('../ExtencionesMAP.js');
        const ext = path.extname(ruta).toLowerCase();
        if (videoSS.includes(ext)) return false;
        if (audioSS.includes(ext)) return true;
        return false;
    } catch (e) {
        // Fallback por extension conocida
        const ext = path.extname(ruta).toLowerCase();
        return ['.mp3', '.flac', '.wav', '.m4a', '.aac', '.ogg', '.wma', '.opus', '.alac', '.aiff'].includes(ext);
    }
}

async function ejecutarProbeLUNA2() {
    titulo('PROBE LUNA — RONDA 2 — INICIO');
    console.log('Node version:', process.version);
    console.log('Plataforma:', process.platform);
    console.log('CWD:', process.cwd());
    console.log('Rutas configuradas:', RUTAS_PRUEBA.length);
    RUTAS_PRUEBA.forEach((r, i) => console.log(`  [${i + 1}] ${r}`));

    // ---- 1. Cargar modulos ----
    sub('PASO 1: cargando modulos');

    const { LUNA, Clasificacion } = await llamar_a_LUNA();
//
    //// ---- 2. Verificar existencia de cada ruta ----
    //sub('PASO 2: verificando existencia de rutas');
    //const rutasValidas = [];
    //const rutasInvalidas = [];
    //for (const r of RUTAS_PRUEBA) {
    //    try {
    //        const st = fs.statSync(r);
    //        console.log(`  OK   [${st.isFile() ? 'file' : 'dir'}] ${r}`);
    //        if (st.isFile()) rutasValidas.push(r);
    //        else rutasInvalidas.push({ ruta: r, motivo: 'no es archivo' });
    //    } catch (e) {
    //        console.log(`  FAIL ${r}`);
    //        console.log(`       motivo: ${e.code || e.message}`);
    //        rutasInvalidas.push({ ruta: r, motivo: e.code || e.message });
    //    }
    //}
    //console.log(`\n  Validas: ${rutasValidas.length} / ${RUTAS_PRUEBA.length}`);
    //if (rutasInvalidas.length > 0) {
    //    console.log('  Invalidas:');
    //    rutasInvalidas.forEach(x => console.log(`    - ${x.ruta}  (${x.motivo})`));
    //}
//
    //if (rutasValidas.length === 0) {
    //    console.error('\n  !! No hay rutas validas. Abortando ronda 2.');
    //    return;
    //}
//
    // ---- 3. Correr LUNA() string simple, una por una ----
    sub('PASO 3: LUNA() string simple — una por una');

    const resumen = []; // para tabla final

    for (let i = 0; i < rutasValidas.length; i++) {
        const ruta = rutasValidas[i];
        const esAudio = esRutaAudio(ruta);
        console.log(`\n  [${i + 1}/${rutasValidas.length}] ${esAudio ? '[AUDIO] ' : '[VIDEO] '}${ruta}`);

        const t0 = Date.now();
        let resultado = null;
        let excepcion = null;

        try {
            resultado = await LUNA.LUNA(ruta);
        } catch (e) {
            excepcion = e;
        }

        const ms = Date.now() - t0;
        console.log(`     tiempo: ${ms}ms`);

        if (excepcion) {
            console.error('     !! EXCEPCION:', excepcion && excepcion.stack ? excepcion.stack : excepcion);
            resumen.push({
                archivo: path.basename(ruta),
                tipo: esAudio ? 'audio' : 'video',
                esCC: 'EXC',
                peli: '-', serie: '-', vari: '-', dur: '-',
                exito: false
            });
            continue;
        }

        // Reporte de puntajes por archivo desde el paquete interno
        // No lo tenemos en resultado, asi que solo imprimimos salida y errores
        console.log('     exito:', resultado && resultado.exito);
        console.log('     salida.esCC:', resultado && resultado.salida && resultado.salida.esCC);
        console.log('     salida.duracion:', resultado && resultado.salida && resultado.salida.duracion);
        console.log('     salida.nombreLimpio:', JSON.stringify(resultado && resultado.salida && resultado.salida.nombreLimpio));
        console.log('     salida.FechaExtra:', JSON.stringify(resultado && resultado.salida && resultado.salida.fechaExtra));
        console.log('     salida.tituloLimpio:', JSON.stringify(resultado && resultado.salida && resultado.salida.tituloLimpio));
        console.log('     salida.extension:', JSON.stringify(resultado && resultado.salida && resultado.salida.extension));
        console.log('     salida.tipoArchivo:', JSON.stringify(resultado && resultado.salida && resultado.salida.tipoArchivo));
        console.log('     salida.Etiqueta_V:', JSON.stringify(resultado && resultado.salida && resultado.salida.Etiqueta_V));
        if (resultado && resultado.salida && resultado.salida.info) {
            console.log('     salida.info.serie:', JSON.stringify(resultado.salida.info.serie));
            console.log('     salida.info.temporada:', resultado.salida.info.temporada);
            console.log('     salida.info.capituloNumero:', resultado.salida.info.capituloNumero);
            console.log('     salida.info.entrega:', resultado.salida.info.entrega);
            console.log('     salida.info.saga:', resultado.salida.info.saga);
        }

        // === NUEVO: campos especificos de AUDIO ===
        if (resultado && resultado.salida && resultado.salida.audio) {
            const au = resultado.salida.audio;
            console.log('     salida.audio.artist:', JSON.stringify(au.artist));
            console.log('     salida.audio.album:', JSON.stringify(au.album));
            console.log('     salida.audio.titulo:', JSON.stringify(au.titulo));
            console.log('     salida.audio.artistSecundario:', JSON.stringify(au.artistSecundario));
            console.log('     salida.audio.genero:', JSON.stringify(au.genero));
            console.log('     salida.audio.anio:', JSON.stringify(au.anio));
            console.log('     salida.audio.pista:', JSON.stringify(au.pista));
            console.log('     salida.audio.disco:', JSON.stringify(au.disco));
            console.log('     salida.audio.codec:', JSON.stringify(au.codec));
            console.log('     salida.audio.bitrate:', JSON.stringify(au.bitrate));
            console.log('     salida.audio.frecuencia:', JSON.stringify(au.frecuencia));
            console.log('     salida.audio.canales:', JSON.stringify(au.canales));
            console.log('     salida.audio.version:', JSON.stringify(au.version));
            console.log('     salida.audio.formato:', JSON.stringify(au.formato));
            console.log('     salida.audio.tamano:', JSON.stringify(au.tamano));
            console.log('     salida.audio.duracion:', JSON.stringify(au.duracion));
            console.log('     salida.audio.portada:', au.portada ? ('base64(' + au.portada.length + ' chars)') : 'null');
        }

        if (resultado && Array.isArray(resultado.errores) && resultado.errores.length > 0) {
            console.log('     errores:');
            resultado.errores.forEach(e => console.log(`       - [${e.etapa}] ${e.mensaje}`));
        }

        resumen.push({
            archivo: path.basename(ruta),
            tipo: esAudio ? 'audio' : 'video',
            esCC: resultado && resultado.salida && resultado.salida.esCC || null,
            peli: '?', serie: '?', vari: '?', // se rellena abajo
            dur: resultado && resultado.salida && resultado.salida.duracion,
            exito: !!(resultado && resultado.exito)
        });

        // Inspeccion interna SOLO del primer archivo de cada tipo (video y audio)
        // para no saturar; el de audio no hace nada porque procesarAudio no esta exportado.
        const yaInspeccionadoTipo = resumen.slice(0, i).some(r => r.tipo === (esAudio ? 'audio' : 'video'));
        if (!yaInspeccionadoTipo) {
            await inspeccionarPaqueteInterno(LUNA, ruta, (esAudio ? 'audio' : 'video') + ' #1');
        }
    }

    // ---- 4. Variantes de entrada con la primera ruta valida ----
    //sub('PASO 4: variantes de entrada (con primera ruta valida)');
    //const ruta0 = rutasValidas[0];
    //const ruta1 = rutasValidas[1] || ruta0;
//
    //const variantes = [
    //    { nombre: 'string',             entrada: ruta0 },
    //    { nombre: 'config sin_metadato',entrada: { ruta: ruta0, sin_metadato: true } },
    //    { nombre: 'config metadatos',   entrada: { ruta: ruta0, metadatos: [{ clave: 'test', valor: 'camara' }] } },
    //    { nombre: 'array de strings',   entrada: [ruta0, ruta1] },
    //    { nombre: 'array de configs',   entrada: [{ ruta: ruta0 }, { ruta: ruta1 }] }
    //];
//
    //for (const v of variantes) {
    //    console.log(`\n  --- variante: ${v.nombre}`);
    //    const t0 = Date.now();
    //    try {
    //        const res = await LUNA.LUNA(v.entrada);
    //        const ms = Date.now() - t0;
    //        console.log(`      tiempo: ${ms}ms | exito: ${res && res.exito}`);
    //        console.log(`      salida:`, safeStringify(res && res.salida));
    //        if (res && Array.isArray(res.errores) && res.errores.length > 0) {
    //            console.log(`      errores:`, safeStringify(res.errores));
    //        }
    //    } catch (e) {
    //        console.error(`      !! EXCEPCION:`, e && e.stack ? e.stack : e);
    //    }
    //}

    // ---- 5. Entradas invalidas ----
    //sub('PASO 5: entradas invalidas (debe NO explotar)');
    //const invalidas = [
    //    { nombre: 'null',           entrada: null },
    //    { nombre: 'undefined',      entrada: undefined },
    //    { nombre: 'objeto vacio',   entrada: {} },
    //    { nombre: 'numero',         entrada: 123 },
    //    { nombre: 'array vacio',    entrada: [] },
    //    { nombre: 'array mixto',    entrada: [123, null, 'texto'] },
    //    { nombre: 'boolean',        entrada: true }
    //];

    //for (const v of invalidas) {
    //    console.log(`\n  --- invalida: ${v.nombre}`);
    //    try {
    //        const res = await LUNA.LUNA(v.entrada);
    //        console.log(`      retorno:`, safeStringify(res));
    //    } catch (e) {
    //        console.error(`      !! LANZO EXCEPCION (no deberia):`, e && e.message);
    //    }
    //}

    // ---- 6. Resumen tabular ----
    titulo('RESUMEN TABULAR RONDA 2');
    console.log(
        padRight('ARCHIVO', 55) + ' | ' +
        padRight('tipo', 6) + ' | ' +
        padRight('esCC', 10) + ' | ' +
        padRight('duracion', 10) + ' | ' +
        'exito'
    );
    console.log(linea('-', 100));
    for (const r of resumen) {
        console.log(
            padRight(r.archivo, 55) + ' | ' +
            padRight(r.tipo, 6) + ' | ' +
            padRight(r.esCC, 10) + ' | ' +
            padRight(r.dur, 10) + ' | ' +
            String(r.exito)
        );
    }

    titulo('PROBE LUNA — RONDA 2 — FIN');
}

// ============================================================================
// TESTS DE AJUSTES
// Manda a LUNA() las RUTAS_PRUEBA tal cual, con ajustes, y muestra lo que
// devuelve. No separa video/audio, no inventa binarios, no verifica nada.
// ============================================================================

// ============================================================================
// TESTS DE AJUSTES
// ============================================================================

async function ejecutarTestsAjustes() {
    const LUNA = require('../LUNA_clasificador.js');
    LUNA.setBinariosFromFolder('D:\\NAtifevierddd\\ffmpeg-static');

    titulo('TESTS DE AJUSTES');

    //sub('1. RUTAS_PRUEBA como array de strings');
    //try {
    //    const res = await LUNA.LUNA(RUTAS_PRUEBA);
    //    console.log('      salida:', safeStringify(res && res.salida));
    //    console.log('      errores:', safeStringify(res && res.errores));
    //} catch (e) {
    //    console.error('      !! EXCEPCION:', e && e.stack ? e.stack : e);
    //}

    //sub('2. RUTAS_PRUEBA como array de configs con ajustes');
    //try {
    //    const entrada = RUTAS_PRUEBA.map(r => ({
    //        ruta: r,
    //        AjustesVIDEO: { sin_metadato: false, metadatos: [{ clave: 'test', valor: 'camara' }] },
    //        AjustesAUDIO: { sin_metadato: false }
    //    }));
    //    const res = await LUNA.LUNA(entrada);
    //    console.log('      salida:', safeStringify(res && res.salida));
    //    console.log('      errores:', safeStringify(res && res.errores));
    //} catch (e) {
    //    console.error('      !! EXCEPCION:', e && e.stack ? e.stack : e);
    //}

    sub('3. RUTAS_PRUEBA como array de configs con sin_metadato = true');
    try {
        const entrada = RUTAS_PRUEBA.map(r => ({
            ruta: r,
            AjustesVIDEO: {
                sin_metadato: false,
                //conMiniaturas: true, 
                metadatos: [{ clave: 'test', valor: 'camara' }]
            },
            AjustesAUDIO: {
                sin_metadato: false,
                verExtracion: 'completa',
                conPortada: true
            },
        }));
        const res = await LUNA.LUNA(entrada);
        console.log('      salida:', safeStringify(res && res.salida));
        console.log('      errores:', safeStringify(res && res.errores));
    } catch (e) {
        console.error('      !! EXCEPCION:', e && e.stack ? e.stack : e);
    }
}

setTimeout(async() => {
    //ejecutarProbeLUNA2();
    ejecutarTestsAjustes();

}, 3000);
module.exports = { ejecutarProbeLUNA2 };