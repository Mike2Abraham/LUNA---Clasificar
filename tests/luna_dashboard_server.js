const http = require('http');
const fs = require('fs');
const path = require('path');
const { getFFmpegPath } = require('../Servicios/ResolverPathffmpeg.js');
const LUNA = require('../LUNA_clasificador.js');

const PORT = 3466;
const HTML_PATH = path.join(__dirname, 'luna_dashboard.html');

//http://localhost:3466/

// Solo id + ruta. El nombre se deriva del nombre de archivo.
function getRandomizedCases() {
  const rutas = [
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\La Novia - 107 [15-10-2026] [Corregido].mp4',
    //'D:\\ANIME\\Thunder 3 [Temp 1] [2026] [Caps 12]\\Dueña de Mi - 139 [16-10-2026].mp4',
    //'D:\\ANIME\\Peliculas\\John Wick 4.mkv',
    //'D:\\ANIME\\Peliculas\\Harry Potter La Piedra Filosofal.mkv',
    //'D:\\ANIME\\Code Geass 2\\[D-SnF] Code Geass - Lelouch of the Rebellion R2 - 11 [BD 1080p].mkv',
    //'D:\\TV\\The Bear\\The Bear - S02E07.mkv',
    //'D:\\SERIES\\Silo\\Season 2\\Silo - 204.mkv',
    //'D:\\PROGRAMAS\\MasterChef\\MasterChef - 008 [HD].mp4',
    //'D:\\PERSONAL\\VID_20240101_214500.mp4',
    //'D:\\VIDEOS\\clip_demo.mp4',
    //'D:\\SERIES\\One Piece\\One Piece - 1034.mp4',
    //'D:\\ANIME\\Shingeki no Kyojin\\Shingeki no Kyojin - 012 [1080p].mkv',
    //'D:\\SHOWS\\La Voz\\La Voz - 010 [TV].mp4',
    //'D:\\PELICULAS\\Dune Part Two (2024).mkv',
    //'D:\\NOVELAS\\La Promesa 18.mp4',
    //'D:\\MISC\\sample_01.mp4',
    //'D:\\SECCION CUBA\\Novelas\\La Vida Que Me Robaste 21.mp4',
    //'D:\\FOTOS\\WhatsApp Video 2024-10-10 at 20.00.00.mp4',
    //'D:\\Anime\\Blue Lock\\Blue Lock - S01E03 [Sub].mkv',
    //'D:\\Cine\\The Batman [4K UHD] [2022].mkv',
 
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-01 Starting From Zero (feat. Micha.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-02 That\'s It (feat. Future & Metro.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-03 AHH YEA.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-04 RHYNO.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-05 Sexy Magic.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-06 Flower In A Hurricane.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-07 Go Easy.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-08 Last Thing You Need.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-09 X.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-10 Suzuki.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-11 Macacao 2000.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-12 Dance With Me (feat. elkan).m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-13 Bigger.m4a',
    //'D:\\MÚSICA\\Grand Theft Auto VI_ The Album (iTunes D\\1-14 COUNT UP.m4a',

    'D:\\MÚSICA\\Capital Cities\\Capital Cities - _Chasing You (Ft. Soseh)_(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - _Love Away_(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Center Stage.mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Drifting (Audio)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Drop Everything (Audio)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Farrah Fawcett Hair ft. André 3000 (Lyric Video)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Just Say When (Visualizer)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Kangaroo Court (Official)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Lazy Lies (CliffLight Remix)(MP3_320K)(M4A_128K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - My Name Is Mars (Lyric Video)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - One Minute More (Official Music Video)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Only If You Want It (Audio)(MP3_320K).mp3',
    'D:\\MÚSICA\\Capital Cities\\Capital Cities - Swimming Pool Summer (THCSRS Remix_Visualizer)(MP3_320K).mp3',
    'D:\\MÚSICA\\Imagine Dragons\\Aho_Girl「AMV」-_Believer(256k).mp3',
    'D:\\MÚSICA\\Imagine Dragons\\Imagine Dragons - Eyes Closed (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Clean Bandit - Rockabye (feat. Sean Paul _ Anne-Marie) [Official Video](MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Coldplay - Hymn For The Weekend (Radio 1_s Big Weekend 2016)(MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Love The Way You Lie ft. Rihanna(MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Fifth Harmony - Work from Home (Official Video) ft. Ty Dolla _ign(MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Kehlani _ G-Eazy - Good Life (from The Fate of the Furious_ The Album) [Official Music Video](MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Khalid - Young Dumb _ Broke (Official Video)(MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Whiskey ft. A_AP Rocky (Audio)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Beautiful Mistakes ft. Megan Thee Stallion (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Can_t Leave You Alone ft. Juice WRLD (Official Lyric Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Cold ft. Future (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Don_t Wanna Know (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Echo ft. blackbear (Official Lyric Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Goodnight Goodnight (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Lost (Official Music Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - One Light ft. Bantu (Official Lyric Video)(MP3_160K).mp3',
    //'D:\\MÚSICA\\Maroon 5\\Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3'
  ];

  return rutas
    .map((ruta, i) => ({ id: `case-${String(i + 1).padStart(2, '0')}`, ruta }))
    .sort(() => Math.random() - 0.5)
    .slice(0, 20);
}

function nombreDesdeRuta(ruta) {
  if (!ruta) return '—';
  const base = ruta.split(/[\\/]/).pop() || ruta;
  return base.replace(/\.[^.]+$/, '');
}

// Normaliza la salida de LUNA a un objeto plano y consistente.
// No inventa datos: solo propaga lo que LUNA devuelve.
function serializeResult(item, data) {
  const base = {
    id: item.id,
    ruta: item.ruta,
    estado: 'ok',
    titulo: null,
    subtitulo: null,
    categoriaHumana: null,
    etiquetaVariado: null,
    detalles: [],
    error: null,
    // --- nuevos campos para audio ---
    esAudio: false,
    portada: null,          // data URL base64 o null
    portadaMime: null
  };

  if (!data || !data.salida) {
    base.estado = 'error';
    base.error = 'No hubo salida de LUNA';
    return base;
  }

  const s = data.salida || {};
  const info = s.info || {};

  // ============================================================
  // MODO AUDIO
  // ============================================================
  if (s.esCC === 'esAUDIO' || s.tipoArchivo === 'audio') {
    base.esAudio = true;
    base.categoriaHumana = 'Audio';
    base.titulo = s.nombreLimpio || s.nombreOriginal || null;

    const au = s.audio || {};

    // Subtítulo: artista · álbum (si existen y no son placeholders)
    const partesSub = [];
    if (au.artist && au.artist !== 'No se encontro') partesSub.push(au.artist);
    if (au.album  && au.album  !== 'No se encontro' && au.album !== au.artist) partesSub.push(au.album);
    if (partesSub.length) base.subtitulo = partesSub.join(' · ');

    // Detalles de audio: solo lo que existe y no es placeholder
    const esPlaceholder = (v) =>
      v === null || v === undefined || v === '' ||
      v === 'No se encontro' ||
      v === 'No esta activado la version completa';

    if (au.titulo && !esPlaceholder(au.titulo))
      base.detalles.push({ etiqueta: 'Título', valor: au.titulo });
    if (au.artist && !esPlaceholder(au.artist))
      base.detalles.push({ etiqueta: 'Artista', valor: au.artist });
    if (au.album && !esPlaceholder(au.album))
      base.detalles.push({ etiqueta: 'Álbum', valor: au.album });
    if (au.artistSecundario && !esPlaceholder(au.artistSecundario))
      base.detalles.push({ etiqueta: 'Artista sec.', valor: au.artistSecundario });
    if (au.genero && !esPlaceholder(au.genero))
      base.detalles.push({ etiqueta: 'Género', valor: au.genero });
    if (au.anio && !esPlaceholder(au.anio))
      base.detalles.push({ etiqueta: 'Año', valor: au.anio });
    if (au.pista && !esPlaceholder(au.pista))
      base.detalles.push({ etiqueta: 'Pista', valor: au.pista });
    if (au.disco && !esPlaceholder(au.disco))
      base.detalles.push({ etiqueta: 'Disco', valor: au.disco });
    if (au.codec && !esPlaceholder(au.codec))
      base.detalles.push({ etiqueta: 'Codec', valor: au.codec });
    if (au.bitrate && !esPlaceholder(au.bitrate))
      base.detalles.push({ etiqueta: 'Bitrate', valor: au.bitrate });
    if (au.frecuencia && !esPlaceholder(au.frecuencia))
      base.detalles.push({ etiqueta: 'Frecuencia', valor: au.frecuencia });
    if (au.canales && !esPlaceholder(au.canales))
      base.detalles.push({ etiqueta: 'Canales', valor: au.canales });
    if (au.version && !esPlaceholder(au.version))
      base.detalles.push({ etiqueta: 'Versión', valor: au.version });
    if (au.formato)
      base.detalles.push({ etiqueta: 'Formato', valor: String(au.formato).toUpperCase() });
    if (au.tamano)
      base.detalles.push({ etiqueta: 'Tamaño', valor: au.tamano });
    if (au.duracion)
      base.detalles.push({ etiqueta: 'Duración', valor: au.duracion });

    // Portada: data URL si existe
    if (au.portada && typeof au.portada === 'string' && au.portada.length > 0) {
      const mime = au.portadaMime || 'image/jpeg';
      base.portada = `data:${mime};base64,${au.portada}`;
      base.portadaMime = mime;
    }

    if (data.errores && data.errores.length) {
      base.estado = 'warning';
      base.error = data.errores[0].mensaje || 'Hay errores';
    }
    return base;
  }

  // ============================================================
  // MODO VIDEO (sin cambios)
  // ============================================================
  const catMap = {
    'esPELI': 'Película',
    'esSERIE': 'Serie',
    'esPROGRAM': 'Programa',
    'esNOVELA': 'Novela',
    'esVARIADO': 'Variado'
  };
  base.categoriaHumana = catMap[s.esCC] || null;

  base.titulo = s.nombreLimpio || info.nombreLimpio || null;

  let subParts = [];
  if (info.tituloLimpio) subParts.push(info.tituloLimpio);
  if (info.temporada) subParts.push(`Temporada ${info.temporada}`);
  if (info.capituloNumero) subParts.push(`Capítulo ${info.capituloNumero}`);
  if (subParts.length > 0) base.subtitulo = subParts.join(' · ');

  const etiquetaVariado = info.Etiqueta_V || s.Etiqueta_V || null;
  if (etiquetaVariado) {
    base.etiquetaVariado = etiquetaVariado;
    if (s.esCC === 'esVARIADO') base.subtitulo = etiquetaVariado;
    base.detalles.push({ etiqueta: 'Etiqueta', valor: etiquetaVariado });
  }

  if (info.serie) base.detalles.push({ etiqueta: 'Serie', valor: info.serie });
  if (info.anio) base.detalles.push({ etiqueta: 'Año', valor: info.anio });
  if (s.fechaExtra) base.detalles.push({ etiqueta: 'Fecha', valor: s.fechaExtra });
  if (s.duracion && s.duracion > 0) {
    const mins = Math.floor(s.duracion / 60);
    base.detalles.push({ etiqueta: 'Duración', valor: `${mins} min` });
  }
  if (s.extension) base.detalles.push({ etiqueta: 'Formato', valor: s.extension.toUpperCase() });
  if (s.esCC === 'esSERIE' || s.esCC === 'esNOVELA') {
    if (info.DBmetadata && info.DBmetadata.nombreOficial) {
      base.detalles.push({ etiqueta: 'Nombre Oficial', valor: info.DBmetadata.nombreOficial });
    }
  }

  if (data.errores && data.errores.length) {
    base.estado = 'warning';
    base.error = data.errores[0].mensaje || 'Hay errores';
  }

  return base;
}

async function ejecutarCasos(casos) {
  const resultados = [];

  for (const caso of casos) {
    try {
      const entrada = caso.AjustesAUDIO
          ? { ruta: caso.ruta, AjustesAUDIO: caso.AjustesAUDIO }
          : caso.ruta;
      const resultado = await LUNA.LUNA(entrada);
      resultados.push(serializeResult(caso, resultado));
    } catch (error) {
      resultados.push({
        id: caso.id,
        ruta: caso.ruta,
        estado: 'error',
        categoria: null,
        esCC: null,
        nombreLimpio: null,
        extension: null,
        tipoArchivo: null,
        duracion: null,
        fechaExtra: null,
        serie: null,
        temporada: null,
        capitulo: null,
        pelicula: null,
        programa: null,
        novela: null,
        error: error.message || 'Error desconocido'
      });
    }
  }

  return {
    ejecutado: new Date().toISOString(),
    total: resultados.length,
    ok: resultados.filter(r => r.estado === 'ok').length,
    warning: resultados.filter(r => r.estado === 'warning').length,
    error: resultados.filter(r => r.estado === 'error').length,
    resultados
  };
}

async function ejecutarSuite() {
  return ejecutarCasos(getRandomizedCases());
}

// ---------------------------------------------------------------
// FFmpeg: se intenta cargar, pero si falla LUNA sigue funcionando
// por nombre (sin duración). No se lanza excepción hacia arriba.
// ---------------------------------------------------------------
function configurarFFmpeg() {
  try {
    //const ffmpegExe = getFFmpegPath();
    //const carpeta = path.dirname(ffmpegExe) + path.sep;
    LUNA.setBinariosFromFolder('D:\\NAtifevierddd\\ffmpeg-static');
    console.log('[dashboard] FFmpeg configurado correctamente.');
    return true;
  } catch (e) {
    console.warn('[dashboard] FFmpeg no disponible, LUNA seguirá funcionando por nombre:', e.message);
    return false;
  }
}

configurarFFmpeg();

function leerBodyJSON(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Cuerpo demasiado grande'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try { resolve(JSON.parse(body)); }
      catch (e) { reject(new Error('JSON inválido')); }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  // ---- Suite de 20 casos fijos ----
  if (req.method === 'GET' && url.pathname === '/api/run') {
    try {
      const payload = await ejecutarSuite();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(payload));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // ---- Casos personalizados desde el HTML (POST) ----
  if (req.method === 'POST' && url.pathname === '/api/run-custom') {
    try {
      const body = await leerBodyJSON(req);
      const casos = Array.isArray(body.casos) ? body.casos : [];

      const limpios = casos
          .map((c, i) => {
              const ruta = typeof c?.ruta === 'string' ? c.ruta.trim() : '';
              if (!ruta) return null;
              const out = { id: `custom-${i + 1}`, ruta };
              if (c.AjustesAUDIO && typeof c.AjustesAUDIO === 'object') {
                  out.AjustesAUDIO = c.AjustesAUDIO;
              }
              return out;
          })
          .filter(Boolean);

      if (limpios.length === 0) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'No se recibieron rutas válidas.' }));
        return;
      }

      const payload = await ejecutarCasos(limpios);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(payload));
    } catch (error) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // ---- Metadata de la DB ----
  if (req.method === 'GET' && url.pathname === '/api/meta') {
    try {
      const meta = typeof LUNA.infoDBMetadata === 'function' ? LUNA.infoDBMetadata() : null;
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, meta }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: error.message }));
    }
    return;
  }

  // ---- Health ----
  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, service: 'luna-dashboard', port: PORT }));
    return;
  }

  // ---- HTML ----
  if (req.method === 'GET') {
    fs.readFile(HTML_PATH, 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('No se pudo cargar la vista HTML.');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404');
});

server.listen(PORT, () => {
  console.log(`\n====================================================`);
  console.log(`LUNA dashboard activo en: http://localhost:${PORT}`);
  console.log(`Prueba visual en: http://localhost:${PORT}`);
  console.log(`====================================================\n`);
});