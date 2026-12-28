<p align="center">
  <img src="./assets/icons.png" width="120" alt="Logo del proyecto">
</p>

# 📘 README — Proyecto LUNA --- Clasificador

<!-- Banner -->

<p align="center">
  <img src="./assets/banner.png" width="100%">
</p>
> **Clasificador local de archivos multimedia** (película / serie / variado) con sistema de banderas puntuables, rescate por contexto de carpeta y reclasificación mediante base de datos de nombres conocidos.

---

[![npm version](https://img.shields.io/npm/v/luna-clasificador.svg?style=for-the-badge&color=blue)](https://www.npmjs.com/package/luna-clasificador)
[![npm downloads](https://img.shields.io/npm/dw/luna-clasificador.svg?style=for-the-badge&color=brightgreen)](https://www.npmjs.com/package/luna-clasificador)
[![npm total downloads](https://img.shields.io/npm/dt/luna-clasificador.svg?style=for-the-badge&color=informational)](https://www.npmjs.com/package/luna-clasificador)
[![Node.js](<https://img.shields.io/badge/Node.js-%3E%3D16-339933?style=for-the-badge&logo=node.js&logoColor=white>)](https://nodejs.org/)
[![Platform](<https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20macOS-lightgrey?style=for-the-badge>)](#)
[![GitHub stars](https://img.shields.io/github/stars/Mike2Abraham/LUNA---Clasificar?style=for-the-badge&logo=github&color=yellow)](https://github.com/Mike2Abraham/LUNA---Clasificar)
[![GitHub issues](https://img.shields.io/github/issues/Mike2Abraham/LUNA---Clasificar?style=for-the-badge&logo=github&color=red)](https://github.com/Mike2Abraham/LUNA---Clasificar/issues)
[![License](<https://img.shields.io/badge/License-Open%20Source-blueviolet?style=for-the-badge>)](#licencia)
[![Status](<https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge>)](https://www.npmjs.com/package/luna-clasificador)

> **Versión actual:** `1.3.0` · **Autor:** Abraham de Jesús Piñirí Megret · **100% local, sin APIs externas** 27\12\26

## 📑 Tabla de contenido

- [🎯 ¿Qué es LUNA --- Clasificador?](#-qué-es-luna----clasificador)
- [📦 Instalación vía NPM](#-instalación-vía-npm)
  - [Instalar](#instalar)
- [⚠️ Cambio que rompe en v1.3.0](#️-cambio-que-rompe-en-v130)
  - [Antes (≤ v1.2.x)](#antes--v12x)
- [Lista de apps reconocidas](#lista-de-apps-reconocidas)
- [Catálogo de etiquetas `Etiqueta_V`](#catálogo-de-etiquetas-etiqueta_v)
- [Resumen en una frase](#resumen-en-una-frase)
- [🆕 Novedades en v1.2.4: Etiquetado Inteligente de Variados](#-novedades-en-v124-etiquetado-inteligente-de-variados)
  - [🏷️ ¿Qué etiquetas existen?](#️-qué-etiquetas-existen)
  - [📍 ¿Cómo se ve en la salida?](#-cómo-se-ve-en-la-salida)
  - [🛠️ ¿Cómo se usa? (Para desarrolladores)](#️-cómo-se-usa-para-desarrolladores)
  - [⚙️ ¿Cómo funciona por dentro? (Arquitectura)](#️-cómo-funciona-por-dentro-arquitectura)
- [🏗 Arquitectura general](#-arquitectura-general)
- [📂 Estructura de archivos](#-estructura-de-archivos)
- [🔄 Flujo del pipeline](#-flujo-del-pipeline)
- [🧩 Módulos en detalle](#-módulos-en-detalle)
  - [1. `LUNA_clasificador.js`](#1-luna_clasificadorjs)
  - [2. `Clasificacion.js`](#2-clasificacionjs)
  - [3. `EtiquetadorVariado.js` (v1.3.0)](#3-etiquetadorvariadojs-v130)
  - [4. `ExtencionesMAP.js`](#4-extencionesmapjs)
  - [5. `luna_enchufle.js`](#5-luna_enchuflejs)
  - [6. `Servicios/ProcesosCore.js`](#6-serviciosprocesoscorejs)
  - [7. `Servicios/ResolverPathffmpeg.js`](#7-serviciosresolverpathffmpegjs)
  - [8. `ClasificarAudio/ClasificacionMusica.js` (v1.3.0)](#8-clasificaraudioclasificacionmusicajs-v130)
  - [9. `ClasificarAudio/ExtractorMusica.js` (v1.3.0)](#9-clasificaraudioextractormusicajs-v130)
  - [10. `ClasificarAudio/LimpiezaMusica.js` (v1.3.0)](#10-clasificaraudiolimpiezamusicajs-v130)
  - [11. `Debug/LUNA_Logger.js`](#11-debugluna_loggerjs)
  - [12. `BD/luna_db.json`](#12-bdluna_dbjson)
- [🧪 Notas de integración (v1.3.0)](#-notas-de-integración-v130)
- [🐛 Resumen de bugs/omisiones conocidos](#-resumen-de-bugsomisiones-conocidos)
- [🧪  — LUNA v1.3.0](#-tests-reales-en-producción--luna-v130)
  - [📊 1. Resumen Ejecutivo de Resultados](#-1-resumen-ejecutivo-de-resultados)
  - [🎬 2. Tests de Video — Clasificación General (UI)](#-2-tests-de-video--clasificación-general-ui)
  - [🖥️ 3. Tests en Consola — Resumen Tabular (Ronda 2)](#️-3-tests-en-consola--resumen-tabular-ronda-2)
  - [⏱️ 4. Tests de Compuertas Duras por Duración](#️-4-tests-de-compuertas-duras-por-duración)
  - [📱 5. Tests de `Etiqueta_V` (Sub-variantes de Variado)](#-5-tests-de-etiqueta_v-sub-variantes-de-variado)
  - [🎵 6. Tests de AMV / VideoClick de Anime](#-6-tests-de-amv-videoclick-de-anime)
  - [🎧 7. Tests de Audio (Música) — Salida Lista para Bibliotecas](#-7-tests-de-audio-música--salida-lista-para-bibliotecas)
  - [⚙️ 8. Test de Ajustes y Modo `sin_metadato: true`](#️-8-test-de-ajustes-y-modo-sin_metadato-true)
  - [🐛 9. Hallazgos Reales y Bugs Confirmados en Producción](#-9-hallazgos-reales-y-bugs-confirmados-en-producción)
  - [✅ 10. Conclusiones de la Batería de Tests](#-10-conclusiones-de-la-batería-de-tests)
- [🧪 Carpeta `tests/` — Pruebas locales y Dashboard](#-carpeta-tests--pruebas-locales-y-dashboard)
  - [1. Pruebas por consola (`node`)](#1-pruebas-por-consola-node)
  - [2. Dashboard interactivo local (HTML + Server)](#2-dashboard-interactivo-local-html--server)
- [🔌 Ejemplo de Integración Real — Consumidor Externo (SPEED PLAYER MULTIMEDIA)](#-ejemplo-de-integración-real--consumidor-externo-speed-player-multimedia)
  - [¿Cómo consume LUNA la app externa?](#cómo-consume-luna-la-app-externa)
  - [Fragmento real de integración (`clasificarConLUNA`)](#fragmento-real-de-integración-clasificarconluna)
  - [Capturas de uso en producción](#capturas-de-uso-en-producción)
  - [Flujo completo dentro de la app externa](#flujo-completo-dentro-de-la-app-externa)

---

**Versión actual del proyecto:** 1.3.0

> Base de datos actual: **3.0.0**
> **Autor:** Abraham de Jesús Piñirí Megret
> **Agradecimientos:** DeepSeek (asistencia en desarrollo)

## 🎯 ¿Qué es LUNA --- Clasificador?

*LUNA es un motor de clasificación multimedia **100% local**. Analiza archivos de video y audio, determina su categoría (película, serie, novela, programa, variado…) y devuelve metadatos limpios listos para consumo por otros sistemas: ordenadores de bibliotecas, renombradores, gestores de medios, etc. y devuelve una etiqueta:

- `esPELI` → película
- `esSERIE` → serie / anime / dorama (en proximas versiones se ampliara.. busco ayudantes)
- `esPROGRAM` → programa de TV / reality / concurso ect
- `esNOVELA` → telenovela y novelas y novel turkas
- `esVARIADO` → video suelto, clip, personal, documental, deporte ect
- `esAUDIO` → solo música no más (en proxima versiones iremos ampliando)

Además devuelve metadata enriquecida: **nombre limpio**, **temporada**, **capítulo**, **año**, **duración**, **fecha extra**, **tipo de archivo** y **puntaje de confianza**.

Fue diseñado para ordenar discos duros llenos de series, películas, novelas y videos personales, respetando nombres "sucios" típicos de la piratería, releases, grabaciones de TV y nombres manuales de series extranjeras.

POR ENDE Y OJO LUNA NO SOLO TE CLASIFICA ETIQUETAS SINO QUE LIMPIA NOMBRES Y LIMPIA INCLUSO LOS METADATOS

## 📦 Instalación vía NPM

LUNA está publicado como paquete oficial en npm para integrarlo directamente en tus proyectos Node.js / Electron.

### Instalar

```bash
npm i luna-clasificador
o
npm luna-clasificador

Enlaces oficiales
NPM: luna-clasificador

Repositorio: github.com/Mike2Abraham/LUNA---Clasificar

Documentación / README: github.com/Mike2Abraham/LUNA---Clasificar#readme

Nota: Puedes consumir LUNA como dependencia externa (require('luna-clasificador')) sin necesidad de copiar los archivos del clasificador a tu proyecto. Ideal para apps Electron, gestores de bibliotecas o scripts de automatización.



---

## ⚠️ Cambio que rompe en v1.3.0

**La forma de enviar los ajustes cambió.** Si venías de versiones anteriores, tu llamada a `LUNA()` probablemente deje de funcionar tal cual.

### Antes (≤ v1.2.x)
Los ajustes se pasaban planos, mezclados en el objeto de entrada:

```js
LUNA({
  ruta: 'D:/videos/pelicula.mkv',
  sin_metadato: false,
  metadatos: [],
  conMiniaturas: false
});
Ahora (v1.3.0)
Los ajustes se agrupan por dominio dentro de AjustesVIDEO y AjustesAUDIO. Los binarios (ffmpeg/ffprobe) pueden ir en binarios o dentro de cualquiera de los dos grupos:

js
LUNA({
  ruta: 'D:/videos/pelicula.mkv',
  AjustesVIDEO: {
    sin_metadato: false,
    metadatos: [],
    conMiniaturas: false
  },
  AjustesAUDIO: {
    conPortada: false,
    verExtracion: 'reducida'   // 'reducida' | 'completa'
  },
  binarios: {
    ffmpeg:  'C:/ffmpeg/ffmpeg.exe',
    ffprobe: 'C:/ffmpeg/ffprobe.exe'
  }
});
Nota: binarios es opcional si ya configuraste las rutas con setBinariosFromFolder() (ver paso 3). Si lo pasas, tiene prioridad sobre la configuración global.

Compatibilidad de entrada
LUNA() sigue aceptando los mismos tipos de entrada que antes:

Un string con la ruta.

Un objeto { ruta, ... }.

Un array de strings.

Un array de objetos { ruta, ... }.

Lo que cambió es dónde viven los ajustes dentro del objeto, no la forma de pasar las rutas.

¿Qué hace LUNA exactamente?
Video
Clasifica cada archivo en una de las categorías históricas (sin cambios en la etiqueta esCC):

esCC	Significado
esPELI	Película
esSERIE	Serie
esNOVELA	Telenovela / novela
esPROGRAM	Programa de TV / show / concurso
esVARIADO	Variado (grabaciones de pantalla, clips, AMV, etc.)
Las sub-variantes de variado se siguen entregando en Etiqueta_V (ej. Grabación de Pantalla (Chrome), Grabación de WhatsApp, AMV - Anime, VideoClick, Animado / Video Corto, Variado Desconocido).

Todo lo que funcionaba antes sigue funcionando. No se rompió ninguna etiqueta ni campo de video.

Audio — el cambio de enfoque
El procesamiento de audio no está pensado para clasificar el audio en sí (no decide si es rock, pop, podcast, etc.). Su objetivo es:

Entregar los datos del audio ya limpios, normalizados y listos para que otro sistema los use — por ejemplo, para ordenar música, construir bibliotecas automáticamente, renombrar archivos, poblar una base de datos, etc.

LUNA extrae con ffprobe/ffmpeg:

Título, artista, álbum, artista secundario

Género, año, pista, disco, comentarios

Frecuencia, canales, códec, bitrate

Contribuidor, artista de álbum

Portada (base64 + MIME) — opcional

Duración, tamaño, formato, fecha de creación

Versión detectada (Official, Remix, Live, etc.)

Y además limpia los nombres (quita tags de YouTube, números de pista, años, "Official Video", etc.) para entregar un NombreLimpio y un NombreAPI listos para usar.

Instalación y uso paso a paso
Paso 1 — Instalar Node.js
Descarga e instala Node.js (LTS recomendado) desde nodejs.org.
Verifica:

bash
node --version
npm --version
Paso 2 — Instalar ffmpeg y ffprobe
LUNA necesita los binarios de ffmpeg y ffprobe para leer duración y metadatos.

Opciones:

Windows: descarga un build estático (ej. gyan.dev) y descomprime. Tendrás ffmpeg.exe, ffprobe.exe (y opcionalmente ffplay.exe).

Linux: sudo apt install ffmpeg

macOS: brew install ffmpeg

Guarda los binarios en una carpeta conocida, por ejemplo:

text
C:\ffmpeg\bin\ffmpeg.exe
C:\ffmpeg\bin\ffprobe.exe
Paso 3 — Configurar los binarios con setBinariosFromFolder
Antes de llamar a LUNA, indica dónde están los binarios:

js
const { setBinariosFromFolder } = require('./Servicios/ProcesosCore.js');

setBinariosFromFolder('C:/ffmpeg/bin');
setBinariosFromFolder busca ffmpeg, ffprobe y ffplay en la carpeta indicada (y en subcarpetas bin/, ffmpeg-static/, ffmpeg/). Devuelve true si encontró al menos ffmpeg.

Si no llamas a setBinariosFromFolder, LUNA intentará detectar ffmpeg del sistema (where/which), luego en node_modules, y por último en ./ffmpeg-static/.

Paso 4 — Enviar los datos a LUNA
js
const { LUNA } = require('./LUNA_clasificador.js');

async function main() {
  const resultado = await LUNA({
    rutas: [
      'D:/videos/pelicula.mkv',
      'D:/videos/serie/S01E01.mp4',
      'D:/musica/cancion.mp3'
    ],
    AjustesVIDEO: {
      sin_metadato: false,
      metadatos: [],
      conMiniaturas: false
    },
    AjustesAUDIO: {
      conPortada: true,
      verExtracion: 'completa'
    }
  });

  console.log(JSON.stringify(resultado, null, 2));
}

main();
Importante: LUNA() es asíncrona. Siempre debes usar await (o .then()). Sin await obtendrás una Promise en lugar del resultado.

Formas de llamar a LUNA
1. Una sola ruta (string)
js
const res = await LUNA('D:/videos/pelicula.mkv');
Devuelve salida como objeto único (no array).

2. Un objeto de configuración
js
const res = await LUNA({
  ruta: 'D:/videos/pelicula.mkv',
  AjustesVIDEO: { sin_metadato: false },
  AjustesAUDIO: { verExtracion: 'completa' }
});
Devuelve salida como objeto único.

3. Array de rutas
js
const res = await LUNA([
  'D:/videos/a.mp4',
  'D:/videos/b.mkv',
  'D:/musica/c.mp3'
]);
Devuelve salida como array en el mismo orden de entrada.

4. Array de objetos de configuración
js
const res = await LUNA([
  { ruta: 'D:/videos/a.mp4', AjustesVIDEO: { sin_metadato: false } },
  { ruta: 'D:/musica/c.mp3', AjustesAUDIO: { verExtracion: 'completa' } }
]);
Devuelve salida como array. Los ajustes se toman del primer objeto del array (los demás se ignoran en cuanto a ajustes).

Lotes mixtos (audio + video)
LUNA separa automáticamente las rutas por extensión:

Si la extensión es de audio (y no de video) → rama de audio.

Si es de video o desconocida → rama de video.

Reconstruye la salida en el orden original de las rutas.

Estructura de la salida
js
{
  exito: true,              // false si hubo errores
  salida: [ ... ],          // o un objeto único según el tipo de entrada
  errores: [ ... ],         // lista de errores/trazas
  meta: {
    inicio: 1730000000000,
    fin:    1730000001234,
    duracionMs: 1234
  }
}
Salida de video (ejemplo)
js
{
  nombreOriginal: 'Pelicula.2019.1080p.mkv',
  nombreLimpio: 'Pelicula',
  tituloLimpio: null,
  fechaExtra: null,
  Etiqueta_V: null,
  ruta: 'D:/videos/Pelicula.2019.1080p.mkv',
  info: {
    nombreLimpio: 'Pelicula',
    tituloLimpio: null,
    fechaExtra: null,
    serie: null,
    temporada: null,
    capituloNumero: null,
    anio: 2019,
    saga: null,
    entrega: null,
    extension: 'mkv',
    tipoArchivo: 'video',
    esEstructuraSerie: false,
    puntajeDeteccion: 85,
    categoriaGanadora: 'pelicula'
  },
  extension: 'mkv',
  tipoArchivo: 'video',
  duracion: 6420,
  esCC: 'esPELI'
}
Salida de audio (ejemplo)
js
{
  nombreOriginal: 'Artist - Song (Official Video).mp3',
  nombreLimpio: 'Song',
  tituloLimpio: null,
  fechaExtra: '15-10-24',
  Etiqueta_V: null,
  ruta: 'D:/musica/Artist - Song (Official Video).mp3',
  info: { ... },
  extension: 'mp3',
  tipoArchivo: 'audio',
  duracion: 213,
  esCC: 'esAUDIO',
  audio: {
    artist: 'Artist',
    album: 'No se encontro',
    titulo: 'Song',
    artistSecundario: 'No se encontro',
    genero: 'No esta activado la version completa',  // si verExtracion !== 'completa'
    anio: 'No esta activado la version completa',
    pista: 'No esta activado la version completa',
    disco: 'No esta activado la version completa',
    comentarios: 'No esta activado la version completa',
    frecuencia: 'No esta activado la version completa',
    canales: 'No esta activado la version completa',
    codec: 'No esta activado la version completa',
    bitrate: 'No esta activado la version completa',
    contribuidor: 'No esta activado la version completa',
    albumArtista: 'No esta activado la version completa',
    version: 'No encontrado',
    tamano: '3.45 MB',
    formato: 'MP3',
    duracion: '03:33',
    portada: null,
    portadaMime: null,
    metadatosExtraidos: { ... },
    metadatosLimpio: { ... }
  }
}
Nota sobre verExtracion: en modo 'reducida' (default), los campos de la versión completa salen con el texto "No esta activado la version completa". Si necesitas género, año, pista, disco, bitrate, etc., pasa verExtracion: 'completa' en AjustesAUDIO.

Ajustes disponibles
AjustesVIDEO
Campo	Tipo	Default	Descripción
sin_metadato	boolean	false	Si es true, la salida solo incluye { esCC } por archivo
metadatos	array	[]	Metadatos personalizados a adjuntar
conMiniaturas	boolean	false	(reservado)
binarios	object	null	{ ffmpeg, ffprobe } — opcional
AjustesAUDIO
Campo	Tipo	Default	Descripción
conPortada	boolean	false	Extrae la portada embebida en base64
verExtracion	string	'reducida'	'reducida' (título, artista, álbum, portada, duración) o 'completa' (todos los campos)
binarios	object	null	{ ffmpeg, ffprobe } — opcional
binarios (nivel raíz)
Campo	Tipo	Descripción
ffmpeg	string	Ruta al ejecutable de ffmpeg
ffprobe	string	Ruta al ejecutable de ffprobe
Prioridad: binarios del objeto → setBinariosFromFolder() → detección automática.

Etiquetas esCC (sin cambios)
esCC	Categoría
esPELI	Película
esSERIE	Serie
esNOVELA	Novela / telenovela
esPROGRAM	Programa de TV / show / concurso
esVARIADO	Variado
esAUDIO	Audio
Sub-variantes de esVARIADO (Etiqueta_V)
Grabación de WhatsApp

Grabación de Pantalla

Grabación de Pantalla (Chrome) / (Firefox) / (YouTube) / etc.

Grabación de Cámara / DCIM

Grabación de Telegram

AMV - Anime

VideoClick

Animado / Video Corto

Variado Desconocido

Base de datos de nombres (BD/luna_db.json)
LUNA puede reclasificar resultados consultando una base de datos local de nombres conocidos. Estructura esperada:

json
{
  "version": "1.0.0",
  "fechaActualizacion": "2026-01-01",
  "fuente": "manual",
  "categorias": {
    "serie":    { "nombres": { "Nombre Serie": { "nombreOficial": "Nombre Serie", "confianza": 1.0 } } },
    "pelicula": { "nombres": { "Nombre Peli":  { "nombreOficial": "Nombre Peli",  "confianza": 1.0 } } },
    "programa": { "nombres": { "Nombre Prog":  { "nombreOficial": "Nombre Prog",  "confianza": 1.0 } } },
    "novela":   { "nombres": { "Nombre Nov":   { "nombreOficial": "Nombre Nov",   "confianza": 1.0 } } },
    "variado":  { "nombres": { "Nombre Var":   { "nombreOficial": "Nombre Var",   "confianza": 1.0 } } }
  },
  "aliases": {
    "variante": "nombre canonico"
  }
}
Si el archivo no existe, LUNA no falla: simplemente omite la reclasificación por DB y usa solo las banderas/puntajes. El banner mostrará DB: NO cargada.

`EtiquetadorVariado.js`

El etiquetador solo se ejecuta si la categoría ganadora es `esVARIADO`. Antes fallaba con nombres como `Screen_Recording_20260630-062254_Chrome` porque el regex exigía `_` entre fecha y hora, y no reconocía `Screen_Recording` (con `_` entre `Screen` y `Recording`). Ahora:

- Acepta `_` o `-` entre fecha y hora: `20260630-062254` y `20260630_062254`.
- Acepta `Screen_Recording`, `ScreenCapture`, `Screen Recording` (iOS), OBS (`YYYY-MM-DD-HH-MM-SS`), `Grabación de pantalla`.
- Detecta la **app** que aparece en el nombre y la agrega a la etiqueta: `Grabación de Pantalla (Chrome)`.
- Detecta `video_YYYY-MM-DD_HH-MM-SS` en carpeta de Telegram → `Grabación de Telegram`.

### Lista de apps reconocidas

| Grupo | Apps |
|---|---|
| Navegadores | Chrome, Firefox, Edge, Brave, Opera, Safari |
| Redes sociales | Facebook, Instagram, TikTok, X/Twitter, YouTube, WhatsApp, Telegram, Discord, Snapchat, Reddit, Pinterest, LinkedIn |
| Videollamadas | Zoom, Google Meet, Microsoft Teams, Skype, Webex |
| Reproductores / streaming | Lite, MX Player, VLC, PLAYit, Netflix, Spotify, Twitch, Prime Video, Disney+, HBO Max |
| Juegos | Minecraft, Roblox, Fortnite, Free Fire, PUBG, Genshin Impact |
| Sistema | Cámara, Ajustes, Galería |

---

## Catálogo de etiquetas `Etiqueta_V`

`Etiqueta_V` solo se asigna cuando `esCC === "esVARIADO"`. Si el archivo es serie, peli, programa o novela, `Etiqueta_V` es `null`.

| Etiqueta | Cuándo se asigna | Ejemplo de archivo |
|---|---|---|
| `Grabación de WhatsApp` | Nombre matchea `PTT-YYYYMMDD-WA####`, `VID-...-WA####`, `AUD-...-WA####`, o la ruta contiene `WhatsApp/Media` | `PTT-20240719-WA0002.opus` |
| `Grabación de Pantalla` | Nombre matchea `Screen_Recording_YYYYMMDD-HHMMSS` (sin app reconocible), `ScreenCapture`, `Screen Recording YYYY-MM-DD`, OBS `YYYY-MM-DD-HH-MM-SS`, `Grabación de pantalla`. También si la ruta contiene `ScreenRecorder`, `Screen recordings`, `Grabaciones de pantalla` | `Screen_Recording_20260630-062254.mp4` |
| `Grabación de Pantalla (App)` | Igual que la anterior, pero el nombre menciona una app de la lista | `Screen_Recording_20260630-062254_Chrome.mp4` → `Grabación de Pantalla (Chrome)` |
| `Grabación de Telegram` | Nombre matchea `video_YYYY-MM-DD_HH-MM-SS` y la ruta contiene `Telegram` | `video_2026-10-25_05-18-43.mp4` en `Telegram Desktop/` |
| `Grabación de Cámara / DCIM` | Nombre matchea `VID_YYYYMMDD`, `IMG_YYYYMMDD`, `MVI_####`, `DSC_####`, `_MG_####`. También si la ruta contiene `DCIM` | `VID_20261101_143022.mp4`, `IMG_4821.MP4` |
| `Animado / Video Corto` | El `nombreLimpio` matchea una entrada de la categoría `variado` en `BD/luna_db.json` | `pocoyo (2) [12-2-26].mp4` (si `Pocoyó` está en la DB) |
| `VideoClick` | Duración entre 1 y 6 minutos **y** el nombre tiene corchetes/paréntesis (pero no tags técnicos como `[1080p]`, `[4k]`), **o** matchea `Artista - Título [Official Video/Lyric/Audio]` | `Bebe_Rexha_-_Im_A_Mess_[Official_Music_Video](360p).mp4` |
| `Variado Desconocido` | Ninguna de las anteriores matchea. Es el fallback seguro | `dasdasd.avi`, `Swordpla.avi` |

**Nota:** las etiquetas de grabación (`Grabación de Pantalla`, `Grabación de WhatsApp`, `Grabación de Cámara / DCIM`, `Grabación de Telegram`) son **mutuamente excluyentes** y se evalúan en ese orden. Si un archivo matchea varias, gana la primera de la lista.

---
<p align="center">
  <img src="./assets/7.png" width="100%">
</p>

Después de aplicar los cambios, estos casos deben dar:

```js
// Grabación de pantalla con app
await clasificar("...\\Screen_Recording_20260630-062254_Chrome.mp4")
// → esCC: "esVARIADO", Etiqueta_V: "Grabación de Pantalla (Chrome)"

// Grabación de pantalla sin app
await clasificar("...\\Screen_Recording_20260630-062254.mp4")
// → esCC: "esVARIADO", Etiqueta_V: "Grabación de Pantalla"

// Grabación de cámara
await clasificar("...\\VID_20261101_143022.mp4")
// → esCC: "esVARIADO", Etiqueta_V: "Grabación de Cámara / DCIM"

// Video de YouTube de 10 minutos (antes salía esPELI)
await clasificar("...\\PELIS\\YOUTUBE\\windows10.mp4")
// → esCC: "esVARIADO" (rechazado esPELI por duración 645s < 45min)

// Película real de 2 horas
await clasificar("...\\Peliculas\\El Señor de los Anillos.mkv")
// → esCC: "esPELI" (1448s... ¡ojo! si es un sample de 24min, se rechaza; si dura 2h, pasa)
```

---

## Resumen en una frase

> **Variado ahora gana por patrón de grabación (350 pts), no por descarte. Y película exige 45min–4h y carpeta de películas, no solo puntos.**

## 🆕 Novedades en v1.2.4: Etiquetado Inteligente de Variados

<p align="center">
  <img src="./assets/4.png" width="100%">
</p>

En esta versión, LUNA no solo clasifica los archivos como `esVARIADO`, sino que ahora es capaz de **sub-clasificarlos** con una etiqueta semántica (`Etiqueta_V`).

Sabemos que en la categoría "Variado" cae de todo: desde un clip de YouTube, hasta una nota de voz de WhatsApp o un video de la cámara del celular. Para que no tengas que adivinar qué es cada archivo, agregamos un sistema modular de etiquetas.

### 🏷️ ¿Qué etiquetas existen?

Si el archivo es `esVARIADO`, LUNA intentará asignar una de las siguientes etiquetas:

1. **VideoClick**: Videos de 1 a 6 minutos que tienen pinta de ser clips musicales o de redes (detecta patrones como `[Official Video]`, `[470k]`, etc.).
2. **Grabación de WhatsApp**: Detecta el famoso formato `PTT-202311...-WA0001` o videos en rutas de WhatsApp.
3. **Grabación de Pantalla**: Reconoce desde el formato de Android (`ScreenRecord_2023...`), el de OBS (`2026-11-01-...`), hasta el de Windows 11 (`Screen Recording 20250713 012858`).
4. **Grabación de Cámara / DCIM**: Identifica videos crudos del teléfono (`VID_202...`, `IMG_...`) o archivos en la carpeta `/DCIM/`.
5. **Animado / Video Corto**: Si el nombre limpio del archivo coincide con la base de datos de animados (`Pocoyo`, `Peppa Pig`, etc.).
6. **Variado Desconocido**: El cajón de sastre. Si no coincide con ninguno, se le asigna esta etiqueta para que el usuario decida.

### 📍 ¿Cómo se ve en la salida?

La etiqueta se agrega directamente en el `info` y en la raíz de la salida.

```json
{
  "esCC": "esVARIADO",
  "nombreLimpio": "Screen Recording 20250713 012858 Chrome",
  "Etiqueta_V": "Grabación de Pantalla",
  "info": {
    "tipoArchivo": "video",
    "extension": "mp4",
    "Etiqueta_V": "Grabación de Pantalla"
  }
}
```

### 🛠️ ¿Cómo se usa? (Para desarrolladores)

No tenés que hacer nada especial. El sistema se ejecuta automáticamente justo después de que LUNA decide que un archivo es `esVARIADO`.

Simplemente, cuando leas la salida, podés filtrar por la etiqueta:

```javascript
const resultado = await LUNA('C:\\DCIM\\VID_20231101_143022.mp4');
if (resultado.salida.esCC === 'esVARIADO') {
    console.log(resultado.salida.Etiqueta_V); // "Grabación de Cámara / DCIM"
}
```

### ⚙️ ¿Cómo funciona por dentro? (Arquitectura)

La lógica vive en el nuevo archivo **`EtiquetadorVariado.js`**. Fue diseñado bajo el principio de **"solo agregar, nunca modificar"**. Es un sistema de reglas en cascada:

1. Se prueba el nombre del archivo (Regex).
2. Se prueba la ruta del archivo (por si viene de `/WhatsApp/` o `/DCIM/`).
3. Se prueba la duración (para los VideoClicks).
4. Se consulta la base de datos (para los Animados).
   Si alguna regla hace "match", devuelve la etiqueta y se detiene. Si querés agregar una nueva etiqueta en el futuro (ej: "Grabación de Discord"), solo tenés que agregar un `if` nuevo en ese archivo.

---

**LOG de README:**

<p align="center">
  <img src="./assets/5.png" width="100%">
</p>

```markdown
## 🏗 Arquitectura general
```

┌──────────────────────────────────────────────────────────────────┐
│                        ENTRADA (string | objeto | array)         │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│  LUNA_clasificador.js  (orquestador)                             │
│                                                                  │
│  1. normalizarEntrada      →  paquete.rutas[]                    │
│  2. procesarLoteMixto      →  audio vs video (por extensión)     │
│  3. extraerDatos           →  duración, fecha, metadatos         │
│  4. clasificarPorBanderas  →  Clasificacion.clasificarArchivo()  │
│  5. tomarDecision          →  esPELI / esSERIE / esNOVELA /      │
│                               esPROGRAM / esVARIADO / esAUDIO    │
│  6. transformarSalida      →  objeto final                       │
│  7. exponerResultado       →  { exito, salida, errores, meta }   │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│  Clasificacion.js  (motor de banderas — SOLO VIDEO)              │
│                                                                  │
│  • Banderas sincrónicas de serie    (nombre + ruta + duración)   │
│  • Banderas sincrónicas de película (nombre + ruta + duración)   │
│  • Banderas sincrónicas de variado  (duración + ruta + nombre)   │
│  • Bandera asincrónica compartida   (investigar_carpeta)         │
│  • Bretero (respaldo de contexto por carpeta)                    │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│  EtiquetadorVariado.js  (sub-variantes de esVARIADO)             │
│  Grabación de Pantalla (App) / WhatsApp / Cámara / Telegram /    │
│  AMV - Anime / VideoClick / Animado / Variado Desconocido        │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│  BD / luna_db.json  (reclasificación final)                      │
│  esSERIE  →  esPROGRAM / esNOVELA                                │
│  override por nombre → esPELI / esVARIADO / esPROGRAM / esNOVELA │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│  RAMA DE AUDIO  (independiente del motor de banderas)            │
│                                                                  │
│  ClasificarAudio/ClasificacionMusica.js (orquestador de audio)   │
│      ├─ ExtractorMusica.js   (ffprobe + ffmpeg, portada base64)  │
│      └─ LimpiezaMusica.js    (limpia nombre / tags)              │
└──────────────────────────────────────────────────────────────────┘

```

---

## 📂 Estructura de archivos
```

proyecto/
│
├── LUNA_clasificador.js       ← Orquestador principal (pipeline)
├── Clasificacion.js           ← Motor de banderas (serie/peli/variado)
├── EtiquetadorVariado.js      ← Sub-variantes específicas de esVARIADO
├── ExtencionesMAP.js          ← Listas de extensiones (videoSS / audioSS)
├── luna_enchufle.js           ← Singleton lazy del módulo LUNA
│
├── Servicios/
│   ├── ProcesosCore.js        ← Duración con ffmpeg (exec) + reexporta binarios
│   └── ResolverPathffmpeg.js  ← Localiza ffmpeg/ffprobe/ffplay
│
├── ClasificarAudio/
│   ├── ClasificacionMusica.js ← Orquestador de la rama de audio
│   ├── ExtractorMusica.js     ← ffprobe/ffmpeg, portada base64, tags
│   └── LimpiezaMusica.js      ← Limpieza de título/artista/álbum
│
├── Debug/
│   └── LUNA_Logger.js         ← Log JSON de cada llamada (máx 500)
│
├── BD/
│   └── luna_db.json           ← Nombres conocidos + aliases
│
├── probe_LUNA.js              ← Script de observación / testing
├── package.json
└── README.md

```

> **Nota v1.3.0:** `ClasificarAudio/` y `ExtencionesMAP.js` son nuevos respecto a versiones anteriores. La rama de audio no pasa por `Clasificacion.js`; tiene su propio orquestador.

---

## 🔄 Flujo del pipeline
```

LUNA(entrada)
   │
   ├─ imprimirBannerLUNA()           (solo la primera vez)
   ├─ crearPaqueteVacio()
   │
   ├─ normalizarEntrada(paquete, entrada)
   │     ├─ string           → rutas = [entrada]
   │     ├─ { ruta, ... }    → rutas = [ruta], opciones
   │     ├─ string[]         → rutas = [...]
   │     ├─ config[]         → rutas = [...], opciones[0]
   │     └─ otro             → error controlado
   │
   ├─ procesarLoteMixto(paquete)
   │     ├─ separa rutas por extensión (audioSS vs videoSS)
   │     ├─ rama audio  → procesarAudio()
   │     └─ rama video  → extraerDatos + clasificarPorBanderas +
   │                      tomarDecision
   │     └─ reconstruye resultados en el orden original
   │
   ├─ [rama AUDIO] procesarAudio(paqueteAudio)
   │     └─ por cada ruta:
   │           ├─ ClasificacionMusica.clasificarMusica(ruta, ajustesAudio,
   │           │                                           binarios)
   │           │     ├─ ExtractorMusica.extraerMusica()  (ffprobe/ffmpeg)
   │           │     └─ LimpiezaMusica.limpiarMusica()
   │           └─ archivo virtual { nombreOriginal, duracion, nombreLimpio,
   │                                info.audio, esCC: 'esAUDIO' }
   │
   ├─ [rama VIDEO] extraerDatos(paqueteVideo)
   │     └─ por cada ruta:
   │           ├─ duración real (ffmpeg + timeout 25s)
   │           ├─ fecha de creación
   │           └─ archivo = { nombreOriginal, ruta, duracion, ... }
   │
   ├─ [rama VIDEO] clasificarPorBanderas(paqueteVideo)
   │     └─ por cada archivo:
   │           ├─ Clasificacion.clasificarArchivo(archivo)
   │           │     ├─ banderas serie (sync)
   │           │     ├─ banderas pelicula (sync)
   │           │     ├─ banderas variado (sync)
   │           │     ├─ investigar_carpeta (async, compartida)
   │           │     └─ bretero (fallback de contexto)
   │           │
   │           └─ enriquecerArchivoDesdeReporte()
   │                 └─ archivo.info = { nombreLimpio, serie, temporada,
   │                                       capituloNumero, anio, ... }
   │
   ├─ [rama VIDEO] tomarDecision(paqueteVideo)
   │     └─ por cada archivo:
   │           ├─ comparar pPeli vs pSerie vs pVari
   │           ├─ DB override (novela/programa/pelicula/variado)
   │           ├─ si empate → mirar detecciones concretas
   │           ├─ si esSERIE y falta info → rescatarInfoDesdeCarpeta()
   │           ├─ si esSERIE y falta cap  → explotar_patron_sitios()
   │           ├─ si esSERIE → reclasificarDesdeDB()
   │           ├─ compuertas duras de duración (peli / serie)
   │           └─ si esVARIADO → EtiquetadorVariado.determinarEtiquetaVariado()
   │
   ├─ transformarSalida(paquete)
   │     ├─ rama audio  → salida con bloque `audio: { ... }`
   │     └─ rama video  → salida { nombreOriginal, nombreLimpio, ruta,
   │                                info, duracion, esCC }
   │
   └─ exponerResultado(paquete)
         └─ { exito, salida, errores, meta }

```

---

## 🧩 Módulos en detalle

### 1. `LUNA_clasificador.js`

**Rol:** Orquestador. No contiene regex de clasificación. Toda la lógica pesada está delegada.

**Exports:**

| Export                            | Descripción                                                       |
| --------------------------------- | ------------------------------------------------------------------ |
| `LUNA(entrada)`                   | Función principal. Devuelve `{ exito, salida, errores, meta }`.   |
| `normalizarEntrada`               | Convierte la entrada a `paquete.rutas[]` + opciones.              |
| `extraerDatos`                    | Obtiene duración/fecha/metadatos (rama video).                    |
| `clasificarPorBanderas`           | Llama a `Clasificacion.clasificarArchivo`.                        |
| `tomarDecision`                   | Decide `esCC` por puntajes, DB, compuertas de duración.           |
| `rescatarInfoDesdeCarpeta`        | Rescate cuando el nombre es solo un número.                       |
| `transformarSalida`               | Construye el objeto de salida (video y audio).                    |
| `exponerResultado`                | Empaqueta respuesta final.                                         |
| `reclasificarDesdeDB`             | Consulta `luna_db.json` (serie → programa/novela).                |
| `infoDBMetadata`                  | Metadata de la DB (versión, fecha, aliases).                      |
| `LUNAVersion`                     | Info extendida de versión + créditos.                             |
| `cargarDB`                        | Carga lazy de `luna_db.json`.                                     |
| `enriquecerArchivoDesdeReporte`   | Deriva `archivo.info` desde el reporte.                           |
| `refinarNombreLimpio`             | Quita cap/temp sobrantes del `nombreLimpio` final.                |
| `procesarLoteMixto`               | Separa rutas audio/video y reconstruye en orden original.         |
| `setBinariosFromFolder`           | Reexporta configuración de binarios.                              |

**Campos de `archivo.info`:**

```js
{
  nombreLimpio:      string | null,
  tituloLimpio:      string | null,   // parte B tras " - " (v1.2.0)
  fechaExtra:        string | null,   // dd-mm-yy extraída del nombre
  serie:             string | null,
  temporada:         number | null,
  capituloNumero:    number | null,
  anio:              number | null,
  saga:              string | null,   // v1.2.0
  entrega:           number | null,   // v1.2.0
  extension:         string,          // "mkv", "mp3", ...
  tipoArchivo:       'video' | 'audio' | 'desconocido',
  esEstructuraSerie: boolean,
  puntajeDeteccion:  number,
  categoriaGanadora: 'serie' | 'pelicula' | 'variado' | 'novela' | 'programa' | 'audio',
  Etiqueta_V:        string | null,   // solo cuando esVARIADO
  DBmetadata:        { ... }          // solo si reclasificó
}
```

**Banner:** se imprime una sola vez por proceso (flag `seEjecuto`).

**Logger:** cada llamada a `LUNA()` escribe en `%TMP%/luna_debug_log.json` (máx. 500 registros).

**Compuertas duras de duración (en `tomarDecision`):**

- `esPELI` exige `45 min ≤ d ≤ 4 h` (si `d === 0`, pasa).
- `esSERIE` exige `10 min ≤ d ≤ 3 h` (si `d === 0`, pasa).
- Si no cumple, se recalcula la categoría con más puntos (serie vs variado, o peli vs variado).

**Detalles conocidos / pendientes:**

- ⚠️ En la **restricción de serie** (rama `esSERIE → esVARIADO`), se calcula `const etiqueta = EtiquetadorVariado.determinarEtiquetaVariado(...)` pero **no se asigna** a `archivo.info.Etiqueta_V`. En la restricción de película sí se asigna. Es una omisión real.
- `consultarDBUnaVez()` está definida pero **nunca se llama** (código muerto). La lógica equivalente está inline en `tomarDecision`.
- La consulta DB en `tomarDecision` está triplicada (bloque `novela/programa/pelicula/variado`, bloque `variado` +350, bloque `pelicula` +350). Funciona, pero es candidata a refactor.
- `VERSION_LUNA = '1.3.0'` en el clasificador; `LUNA_Logger.js` usa `'1.0.0'` hardcodeado (desajuste menor en el log).

---

### 2. `Clasificacion.js`

**Rol:** Motor de banderas para VIDEO. Cada bandera es pura: recibe `archivo` y devuelve `{ puntos, detecciones }`. Ninguna decide; solo puntúan. Quien decide es `tomarDecision`.

**Banderas sincrónicas registradas:**

- **Serie:** `serie_sxxexx`, `serie_nxm`, `serie_capitulo_texto`, `serie_capitulo_en_corchete`, `serie_capitulo_programa`, `serie_capitulo_numero_suelto`, `serie_temporada_en_nombre`, `serie_ruta_novela`, `serie_ruta_series`, `serie_ruta_doramas`, `serie_ruta_shows`, `serie_ruta_concursos`, `serie_ruta_cuba`, `serie_ruta_temporada_carpeta`, `serie_ruta_pista_debil`, `serie_duracion`, `serie_capitulo_guion_final` (v1.1.0), `serie_fansub_tag` (v1.1.0), `serie_idioma_marca`.
- **Película:** `peli_anio`, `peli_secuela_numero`, `peli_secuela_romano`, `peli_secuela_palabra`, `peli_ruta_pelicula`, `peli_ruta_pelicula_tag`, `peli_ruta_genero`, `peli_duracion`, `peli_calidad_tag`, `peli_idioma_marca`, `peli_sin_patron_serie`.
- **Variado:** `variado_patron_grabacion_fuerte` (+350, v1.3.0), `variado_patron_grabacion_debil` (+150, v1.3.0), `variado_amv_anime` (+300, v1.3.1), `variado_duracion_corta`, `variado_duracion_media`, `variado_duracion_muy_corta`, `variado_ruta_variados`, `variado_ruta_personal`, `variado_ruta_documental`, `variado_ruta_animados_variados`, `variado_ruta_interesantes`, `variado_ruta_cuba_generica`, `variado_nombre_personal`, `variado_nombre_generico`, `variado_sin_patron_conocido`, `variado_metadato_camara`, `variado_metadato_personal`.

**Bandera asincrónica compartida:** `investigar_carpeta(archivo, contexto)` — lee hermanos en la carpeta, calcula consecutividad numérica, hermanos con patrón serie, y reparte puntos a serie y película.

**Bretero:** respaldo de contexto por carpeta. Solo entra si **ninguna** bandera de ruta (`ruta_*`) sumó para serie ni para película. Pesos: 60 puntos a la categoría detectada por la carpeta más cercana (novela/programa/pelicula/serie).

**Exports relevantes:** `clasificarArchivo(archivo)`, `DURACION`, `PESOS_SERIE`, `PESOS_PELICULA`, `PESOS_VARIADO`, `UMBRAL_SALTAR_INVESTIGACION`, `quitarExtension`, `extraerInfoSaga`, `normalizarParaMatching`, `limpiarNombreSerie`, `explotar_patron_sitios`, `nombreDesdeCarpetaPadre`, `obtenerCarpetasDeRuta`, `limpiarNombreSerieAvanzado`, `limpiarNombrePelicula`, `obtenerTipoArchivo`, `banderas`.

**Detalles conocidos / pendientes:**

- ⚠️ `serie_capitulo_guion_final` y `serie_capitulo_numero_suelto` pueden dispararse ambos sobre el mismo nombre (ej. `"Serie - 03 [BD]"`), sumando doble por el mismo capítulo. No es fatal, pero infla el puntaje.
- `UMBRAL_SALTAR_INVESTIGACION = 80`: si la serie ya tiene ≥80 puntos por banderas sincrónicas, `investigar_carpeta` no gasta IO.
- `explotar_patron_sitios` existe pero **no está en el array de banderas**; se llama manualmente desde `tomarDecision` como rescate (patrón JkAnime/MonosChinos).

---

### 3. `EtiquetadorVariado.js` (v1.3.0)

**Rol:** Determina la sub-variante específica (`Etiqueta_V`) para archivos `esVARIADO`.

**Exports:** `determinarEtiquetaVariado(archivo, info)`, `detectarApp(nombreOrig)`, `APPS_GRABACION`.

**Lógica:**

1. WhatsApp (por nombre `PTT/VID/AUD/IMG-YYYYMMDD-WAxxxx` o ruta `WhatsApp/Media`).
2. Grabación de pantalla (varios patrones + ruta `ScreenRecorder/`), detecta app con `detectarApp` (Chrome, Firefox, YouTube, WhatsApp, Zoom, etc.).
3. AMV / VideoClick de anime (duración 1–6 min + `AMV`/`MAD`/`VideoClick` + indicios).
4. Cámara / DCIM (`VID_`, `IMG_`, `_MG_`, `DSC_` o ruta `DCIM`).
5. Telegram Desktop (`video_YYYY-MM-DD...` + ruta `telegram`).
6. DB `variado` (`luna_db.json`) → `Animado / Video Corto`.
7. VideoClick (duración 1–6 min + corchetes `[470k]`, `(720P_HD)`).
8. Fallback: `Variado Desconocido`.

**Detalles conocidos:**

- `APPS_GRABACION` tiene una entrada `{ clave: /\blite\b/i, nombre: 'Lite' }` que puede colisionar con `Facebook Lite` (ya hay una entrada `{ clave: /Lite/i, nombre: 'Facebook' }` antes). El orden decide: gana la primera.
- La lista de apps incluye redes, videollamadas, reproductores, juegos y sistema. Es extensible sin tocar la lógica.

---

### 4. `ExtencionesMAP.js`

**Rol:** Listas centralizadas de extensiones para decidir si una ruta va a la rama de audio o de video.

**Exports:** `{ videoSS, audioSS }`.

**Uso:** `procesarLoteMixto` clasifica una ruta como audio si `audioSS.includes(ext) && !videoSS.includes(ext)`. Si no, va a video.

**Detalles conocidos:**

- Hay extensiones duplicadas en `videoSS` (`.mp4v`, `.f4v`, `.mj2`, `.mjp2`, `.wmv`, `.wmx`, `.wvx`) y en `audioSS` (`.mlp`, `.3gp`…). No rompe, pero es ruido.
- `.mp4`, `.mkv`, `.webm`, `.3gp` aparecen en **ambas** listas. La regla `&& !videoSS.includes(ext)` hace que vayan a video (prioridad video).

---

### 5. `luna_enchufle.js`

**Rol:** Singleton perezoso. Hace `require('./LUNA_clasificador.js')` una sola vez y lo cachea.

**Exports:** `{ getLUNA, LUNA_PATH }`.

**Uso:** Cine, convertidor y el IPC del render consumen LUNA desde aquí para no cargar el módulo múltiples veces.

---

### 6. `Servicios/ProcesosCore.js`

**Rol:** Duración de video/audio con `ffmpeg -i` y parseo de `Duration:`. Reexporta `getFFmpegPath`, `getFFprobePath`, `getFFplayPath`, `setBinariosFromFolder`.

**Exports:** `procesarDuracionMediainfo`, `obtenerDuracionIndividual`, `getFFmpegPath`, `getFFprobePath`, `getFFplayPath`, `setBinariosFromFolder`.

**Comportamiento:**

- Acepta `string` (individual) o `array` (masivo, concurrencia 5, chunks con pausa de 50 ms).
- Parseo de `Duration: HH:MM:SS.xx` en stdout/stderr (funciona incluso si ffmpeg devuelve exit code ≠ 0, porque `-i` sin salida termina con error pero imprime la duración).
- En `LUNA_clasificador.js` se llama con una ruta string dentro de `obtenerDuracionSegura` con timeout de 25 s.

**Detalles conocidos:**

- `duracionCache` y `MAX_CACHE_SIZE` están declarados pero **no se usan** (código muerto).
- `resetBinarios` se importa pero no se reexporta desde `ProcesosCore.js`.

---

### 7. `Servicios/ResolverPathffmpeg.js`

**Rol:** Localiza `ffmpeg`, `ffprobe` y `ffplay`. Cascada: caché → carpeta usuario (`setBinariosFromFolder`) → sistema (`where`/`which`) → `node_modules` (`ffmpeg-static`, `@ffmpeg-installer`, `ffmpeg-binaries`) → ruta fija `./ffmpeg-static/`.

**Exports:** `getFFmpegPath`, `getFFprobePath`, `getFFplayPath`, `setBinariosFromFolder`, `resetBinarios`.

**Comportamiento:**

- `getFFmpegPath` lanza `Error('FFmpeg no encontrado')` si no encuentra nada.
- `getFFprobePath` y `getFFplayPath` devuelven `null` si no encuentran (no crítico).
- `setBinariosFromFolder(carpetaBase)` busca en `carpetaBase`, `carpetaBase/bin`, `carpetaBase/ffmpeg-static`, `carpetaBase/ffmpeg`, `carpetaBase/bin/ffmpeg`.

**Detalles conocidos:**

- `getFFmpegPath` hace `console.log('[getFFmpegPath] userFolderPath:', ...)` en cada llamada (verboso).
- `getFFprobePath` loguea `'Usando caché'` en cada llamada; `getFFmpegPath` tiene ese log comentado. Inconsistencia menor.

---

### 8. `ClasificarAudio/ClasificacionMusica.js` (v1.3.0)

**Rol:** Orquestador de la rama de audio. **No clasifica el audio en sí** (no decide género ni tipo); su objetivo es **entregar los datos del audio limpios, normalizados y listos para que otro sistema los use** (ordenar música, crear bibliotecas, renombrar, etc.).

**Export principal:** `clasificarMusica(rutaArchivo, ajustes, binarios)`.

**Flujo:**

1. Valida ruta.
2. `ExtractorMusica.extraerMusica(ruta, ajustes, binarios)` → `{ ok, datos, meta }`.
3. Detecta `artistaPostizo` del nombre (`"Artista - Titulo"` o `"Artista _ Titulo"`).
4. `LimpiezaMusica.limpiarMusica(ruta, datosEntrantes)` → `{ ok, NombreLimpio, NombreAPI, DatosLimpiados, ... }`.
5. Construye `MetadatosExtraidos` y `MetadatosLimpio` (según `verExtracion`).
6. Detecta `version` (Official, Remix, Live, etc.).
7. Devuelve objeto serializable con: `NombreOriginal`, `NombreLimpio`, `NombreAPI`, `NombreSinExtencion`, `Portada`, `PortadaMime`, `MetadatosLimpio`, `MetadatosExtraidos`, `FechaDeCreacion`, `Tamano`, `Formato`, `ruta`, `duracion`, `version`.

**Ajustes (`ajustes`):**

| Campo            | Tipo    | Default        | Descripción                                                                                      |
| ---------------- | ------- | -------------- | ------------------------------------------------------------------------------------------------- |
| `conPortada`   | boolean | `false`      | Extrae portada embebida en base64                                                                 |
| `verExtracion` | string  | `'reducida'` | `'reducida'` (título, artista, álbum, portada, duración) o `'completa'` (todos los campos) |

**Detalles conocidos:**

- En modo `'reducida'`, los campos de `CAMPOS_COMPLETA` (`genero`, `anio`, `pista`, `disco`, `comentarios`, `frecuencia`, `canales`, `codec`, `bitrate`, `contribuidor`, `albumArtista`) salen con el literal `"No esta activado la version completa"`. No es `null`; es ruido en la salida JSON si el consumidor espera `null` o dato real.
- `construirMetadatosLimpio` en modo completo toma los campos de `datosExtraidos` (no de `DatosLimpiados`), así que la limpieza de esos campos no se refleja en `MetadatosLimpio` (solo en los 4 campos base: título, artist, album, artistSecundario).
- `detectarArtistaPostizo` busca separadores en orden de prioridad `' - '`, `' -'`, `'- '`, `'_'`, `'-'`, y elige el de menor índice.

---

### 9. `ClasificarAudio/ExtractorMusica.js` (v1.3.0)

**Rol:** Extrae metadatos con `ffprobe` (JSON) y portada con `ffmpeg` (base64). No hace `require` de `ProcesosCore`; recibe `binarios` por parámetro.

**Export principal:** `extraerMusica(rutaArchivo, ajust, binarios)`.

**Comportamiento:**

- Valida binarios (`ffprobe` obligatorio; `ffmpeg` obligatorio solo si `conPortada`).
- Comprueba acceso al archivo (`fs.accessSync`).
- Ejecuta `ffprobe -v quiet -print_format json -show_format -show_streams`.
- Parsea JSON; extrae tags combinados (format + stream de audio).
- Si `conPortada`, ejecuta `ffmpeg -v quiet -i archivo -an -vcodec copy -f image2pipe -` y detecta MIME por magic bytes (JPEG/PNG/GIF/WEBP/BMP).
- Construye datos reducidos o completos según `verExtracion`.
- Devuelve `{ ok, error, datos, meta: { ruta, verExtracion, conPortada, duracionMs, portadaMime? } }`.

**Catálogo de errores:** `E_PERMISO`, `E_DANADO`, `E_RUTA`, `E_FFPROBE`, `E_DESCONOCIDO`.

**Timeout:** 25 s por ejecución (`execFile`).

---

### 10. `ClasificarAudio/LimpiezaMusica.js` (v1.3.0)

**Rol:** Limpia nombres y tags de música. Recibe `rutaArchivo` + `datosEntrantes { nombre, titulo, artist, album, artistSecundario, artistPostizo }`. Devuelve `NombreOriginal`, `NombreLimpio` (sin ext), `NombreAPI` (sin ext), `Ruta`, `DatosEntrantes`, `DatosLimpiados`, `ExtraParaAPI`, `meta`.

**Comportamiento:**

- Normaliza apóstrofos (`Can_t` → `Can't`), colapsa `_` entre letras, convierte `_` en `&`.
- `cleanArtistName`: quita emojis, tildes, `VEVO`, `Official`, `Topic`, feat./ft., separa letra+número (`Maroon5` → `Maroon 5`).
- `cleanTrackName`: quita extensión, corchetes/paréntesis, tags de calidad (`320k`, `1080p`, `4k`, `official`, `music`, `video`, `lyric`, `remix`, `cover`, etc.), números de pista al inicio, años, tags de YouTube, `from ... The Album`, `Volume N`, prefijos de sitios (YouTube/Spotify/Apple Music), `feat.` y lo que sigue, y el nombre del artista si aparece al inicio.
- `cleanAlbumName`: más conservador (no parte por `-`).
- `parsearNombreOriginal`: separa `"Artista - Titulo"` por el primer `" - "`.
- `NombreLimpio` = título limpio (sin artista postizo) sanitizado para FS.
- `NombreAPI` = `"Artista - Titulo"` sanitizado (o solo uno si falta el otro).
- `ExtraParaAPI` = `artistFinal + " - " + tituloLimpio` sanitizado.

**Catálogo de errores:** `E_RUTA`, `E_NOMBRE`, `E_DESCONOCIDO`.

**Detalles conocidos:**

- `cleanTrackName` tiene una lista larga de reemplazos que puede comerse palabras legítimas del título si coinciden con la lista (ej. una canción llamada "Video" o "Cover"). Es heurístico, no perfecto.
- `DatosLimpiados` usa el literal `'No encontrado'` (no `'No se encontro'` como en `ClasificacionMusica.js`). Hay dos literales distintos para "vacío" en el subsistema de audio.

---

### 11. `Debug/LUNA_Logger.js`

**Rol:** Escribe cada llamada a `LUNA()` en `os.tmpdir()/luna_debug_log.json` (array JSON, máx. 500 registros). No rompe el pipeline si falla la escritura (catch silencioso).

**Export:** `{ guardarLogDebug, LOG_PATH }`.

**Registro:**

```js
{
  id: number,
  fecha: ISO string,
  versionLUNA: string,
  tiempoMs: number,
  entrada: any,
  salida: any,
  errores: array,
  meta: { inicio, fin, duracionMs }
}
```

**Detalles conocidos:**

- `VERSION_LUNA = '1.0.0'` hardcodeado (desajuste con `1.3.0` en el clasificador).
- `os.tmpdir()` cambia según el SO; el log no es persistente entre reinicios del sistema en algunos entornos.

---

### 12. `BD/luna_db.json`

**Rol:** Base de datos local de nombres conocidos + aliases. Se usa para reclasificar `esSERIE` → `esPROGRAM`/`esNOVELA` y para overrides por nombre (`esPELI`, `esVARIADO`, etc.).

**Estructura esperada:**

```json
{
  "version": "1.0.0",
  "fechaActualizacion": "2026-01-01",
  "fuente": "manual",
  "categorias": {
    "serie":    { "nombres": { "Nombre Serie": { "nombreOficial": "Nombre Serie", "confianza": 1.0 } } },
    "pelicula": { "nombres": { "Nombre Peli":  { "nombreOficial": "Nombre Peli",  "confianza": 1.0 } } },
    "programa": { "nombres": { "Nombre Prog":  { "nombreOficial": "Nombre Prog",  "confianza": 1.0 } } },
    "novela":   { "nombres": { "Nombre Nov":   { "nombreOficial": "Nombre Nov",   "confianza": 1.0 } } },
    "variado":  { "nombres": { "Nombre Var":   { "nombreOficial": "Nombre Var",   "confianza": 1.0 } } }
  },
  "aliases": {
    "variante": "nombre canonico"
  }
}
```

**Comportamiento:**

- Carga lazy (`cargarDB()`), índices O(1) por normalización (`_dbIndices`).
- Búsqueda: aliases (hasta 3 saltos) → match exacto → match por prefijo (clave ≥ 4 chars + espacio).
- `variantesClaveDB` añade una heurística que agrega `'a'` a palabras que terminan en `n` (ej. `"dueñ"` → `"dueña"`). Es frágil pero está ahí.
- Si el archivo no existe, `cargarDB()` devuelve `null` y `_dbError` queda con el motivo. El banner muestra `DB: NO cargada`. El pipeline sigue funcionando sin reclasificación DB.

**Detalles conocidos:**

- La consulta DB en `tomarDecision` está triplicada (override general, +350 variado, +350 película). Funciona, pero es candidata a refactor.
- `reclasificarDesdeDB` solo cubre `serie → programa/novela`. Los overrides de `pelicula`/`variado` se hacen inline en `tomarDecision`.

---

## 🧪 Notas de integración (v1.3.0)

- **Cambio que rompe:** los ajustes ya no van planos en el objeto de entrada. Ahora se agrupan en `AjustesVIDEO` y `AjustesAUDIO`; los binarios pueden ir en `binarios` (nivel raíz) o dentro de cualquiera de los dos grupos. Ver README para el ejemplo completo.
- **Rama de audio nueva:** `procesarLoteMixto` separa rutas por extensión (`audioSS` vs `videoSS`) y procesa cada grupo con su pipeline. Reconstruye la salida en el orden original.
- **`esAUDIO`** es un `esCC` nuevo. La salida de audio incluye un bloque `audio: { ... }` con todos los campos del subsistema de música.
- **`Etiqueta_V`** se añade a la salida de video cuando `esCC === 'esVARIADO'` (calculada por `EtiquetadorVariado`).
- **`saga` y `entrega`** se añaden a `archivo.info` (v1.2.0) para películas/series.
- **`tituloLimpio` y `fechaExtra`** se añaden a la salida de video (v1.1.0/v1.2.0).

---

## 🐛 Resumen de bugs/omisiones conocidos

| #  | Archivo                                             | Bug                                                                                                                                                |
| -- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1  | `LUNA_clasificador.js`                            | En restricción de serie → `esVARIADO`, calcula `etiqueta` pero **no asigna** `archivo.info.Etiqueta_V`                               |
| 2  | `LUNA_clasificador.js`                            | `consultarDBUnaVez()` definida pero **nunca llamada** (código muerto)                                                                     |
| 3  | `LUNA_clasificador.js`                            | Consulta DB triplicada en `tomarDecision` (candidata a refactor)                                                                                 |
| 4  | `Clasificacion.js`                                | `serie_capitulo_guion_final` y `serie_capitulo_numero_suelto` pueden sumar doble sobre el mismo capítulo                                      |
| 5  | `ClasificacionMusica.js`                          | En modo `reducida`, los campos de `CAMPOS_COMPLETA` salen como `"No esta activado la version completa"` en lugar de `null`                 |
| 6  | `ClasificacionMusica.js`                          | `construirMetadatosLimpio` en modo completo toma los campos de `datosExtraidos`, no de `DatosLimpiados` no es un bug es una decision tomada! |
| 7  | `LUNA_Logger.js`                                  | `VERSION_LUNA = '1.0.0'` vs `1.3.0` en el clasificador (detalle menor a reparar)                                                               |
| 8  | `ExtencionesMAP.js`                               | Extensiones duplicadas en `videoSS`/`audioSS` (ruido, no rompe)                                                                                |
| 9  | `ResolverPathffmpeg.js`                           | `getFFmpegPath` loguea `userFolderPath` en cada llamada; `getFFprobePath` loguea "Usando caché" en cada llamada (verboso/inconsistente)     |
| 10 | `ProcesosCore.js`                                 | `duracionCache` y `MAX_CACHE_SIZE` declarados pero no usados (código muerto)                                                                  |
| 11 | `LimpiezaMusica.js` vs `ClasificacionMusica.js` | Dos literales distintos para "vacío": `'No encontrado'` vs `'No se encontro'`                                                                 |

---

# 🧪  —  Tests Reales en Producción

# 🧪  — LUNA v1.3.0

<p align="center">
  <img src="./assets/test13.png" width="100%">
</p>

Esta sección documenta pruebas reales ejecutadas sobre el pipeline completo (interfaz visual + consola CLI) con archivos de video y audio reales.

**Entorno de ejecución de pruebas:**
- **Versión LUNA:** `1.3.0`
- **DB:** `cargada` (`v3.0.0`, fuente `curacion manual`, `2026-11-01T00:00:00Z`)
- **Registros DB:** `1338` nombres | `967` aliases
- **Categorías activas:** `serie, pelicula, programa, novela, variado`
- **Binarios:** `D:\NAtifevierddd\ffmpeg-static\ffmpeg.exe` y `ffprobe.exe`

---
| 13 | `D:\Anime\Blue Lock\Blue Lock - S01E03 [Sub].mkv` | `esSERIE` | SERIE | `Blue Lock` | S01E03, T1, Cap 3, Serie: `Blue Lock` | — | MKV | ✅ OK |
| 14 | `D:\MÚSICA\NEW\Bebe_Rexha_-_Im_A_Mess_[Official_Music_Video](360p).mp4` | `esVARIADO` | VARIADO | `Bebe Rexha Im Mess` | `Etiqueta_V`: `VideoClick` | 3 min | MP4 | ✅ OK |
| 15 | `D:\MÚSICA\NEW\Evanescence - Bring Me To Life (Official Music Video)(720P_HD).mp4` | `esVARIADO` | VARIADO | `Evanescence Bring Me To Life` | `Etiqueta_V`: `VideoClick` | 4 min | MP4 | ✅ OK |
| 16 | `D:\MÚSICA\NEW\VID_20261101_143022.mp4` | `esVARIADO` | VARIADO | `Vid 20261101 143022` | `Etiqueta_V`: `Grabación de Cámara / DCIM` | 5 min | MP4 | ✅ OK |
| 17 | `D:\MÚSICA\NEW\Screen_Recording_20250713_012858_Chrome.mp4` | `esPELI` | PELÍCULA | `Screen Recording 20250713 012858 Chrome` | Duración: `7 min` (ver hallazgo #1) | 7 min | MP4 | ❌ FALLO (en UI) / ✅ (en otra corrida) |
| 18 | `D:\MÚSICA\NEW\Yomil Y El Dany Santa 2 Drill 1.mp4` | `esVARIADO` | VARIADO | `Yomil Y El Dany Santa 2 Drill 1` | `Etiqueta_V`: `VideoClick`, Serie detectada: `Yomil Y El Dany Santa 2 Drill` | 3 min | MP4 | ✅ OK |

---

## 🖥️ 3. Tests en Consola — Resumen Tabular (Ronda 2)

Salida exacta de la tabla CLI ejecutada en producción:

| Archivo | `esCC` | Duración (s) | `exito` | Observación |
|---|---|---:|---|---|
| `Exalton Mexico [T10] - [TX] [037].mp4` | `esPROGRA` | 1445.24 | `true` | ✅ Programa de TV detectado por `[TX]` y `[037]` |
| `La Novia - 107 [15-10-2026] [Corregido].mp4` | `esNOVELA` | 1447.26 | **`false`** | ⚠️ Reclasificado a novela por DB; `exito: false` por registro/conflicto DB |
| `[D-SnF] Code Geass - Lelouch of the Rebellion R2 - 11 [...]` | `esSERIE` | 1448.47 | `true` | ✅ Fansub tag + capítulo en guion final |
| `La Isla de Las Tentaciones [T11] - [Debate - 005].mp4` | `esPROGRA` | 1441.08 | `true` | ✅ `serie_capitulo_programa` (`[Debate - 005]`) |
| `Dueña de Mi - 139 [16-10-2026].mp4` | `esNOVELA` | 1447.26 | `true` | ✅ DB override + fecha extraída |
| `La Mujer Prohibida - 061 [FINAL].mp4` | `esNOVELA` | 1343.19 | `true` | ✅ DB override |
| `pocoyo (2) [12-2-26].mp4` | `esVARIADO` | 1428.08 | `true` | ✅ `variado_sin_patron_conocido` (contador + fecha + dur 24m) |
| `El Señor de los Anillos - Las Dos Torres.mkv` | `esPELI` | 1448.64 | `true` | ✅ Saga/subtítulo detectado |
| `Harry Potter La Piedra Filosofal.mkv` | `esPELI` | 1448.51 | `true` | ✅ |
| `John Wick 4.mkv` | `esPELI` | 1448.51 | `true` | ✅ Secuela número + DB |
| `#Zombie Sagashitemasu 3 Sub Español Online gratis - JkA...` | `esSERIE` | 1445.26 | **`false`** | ⚠️ Rescatado por patrón de sitio (JkAnime); `exito: false` |
| `Bebe_Rexha_-_Im_A_Mess_[Official_Music_Video](360p).mp4` | `esVARIADO` | 202.06 | `true` | ✅ `VideoClick` (3m 22s) |
| `Evanescence - Bring Me To Life (Official Music Video)(720P_HD).mp4` | `esVARIADO` | 253.89 | `true` | ✅ `VideoClick` (4m 13s) |
| `VID_20261101_143022.mp4` | `esVARIADO` | 321.39 | `true` | ✅ Patrón grabación fuerte (+350) |
| `Screen_Recording_20250713-012858_Chrome.mp4` | `esVARIADO` | 473.41 | `true` | ✅ Patrón grabación fuerte (+350) |
| `Yomil y el dany - SANTA 2 (video oficial) _drill(480P)_...` | `esVARIADO` | 197.33 | `true` | ✅ `VideoClick` (3m 17s) |

---

## ⏱️ 4. Tests de Compuertas Duras por Duración

Casos donde el archivo fue rechazado como `esPELI` por estar fuera del rango `45 min – 4 h`:

| Archivo | Duración | Categoría Inicial | Acción del Pipeline | Categoría Final | `Etiqueta_V` | UI |
|---|---:|---|---|---|---|
| `D:\PELIS\YOUTUBE\guitar clave\20241209_030541.mp4` | 337.67 s (5.6 min) | `esPELI` | Rechazado por duración (`fuera de 45min-4h`) → Reclasificado | `esVARIADO` | `Variado Desconocido` | ⚠️ Aviso |
| `D:\PELIS\YOUTUBE\vide025\bios sec.mp4` | 97.65 s (1.6 min) | `esPELI` | Rechazado por duración → Reclasificado | `esVARIADO` | `Variado Desconocido` | ⚠️ Aviso |
| `D:\PELIS\YOUTUBE\video26\FINAL.mp4` | 2352.48 s (39.2 min) | `esPELI` | Rechazado por duración → Reclasificado | `esVARIADO` | `Variado Desconocido` | ⚠️ Aviso |

> **Nota técnica:** Los tres casos provienen de la carpeta `D:\PELIS\YOUTUBE\`, por lo que la bandera `peli_ruta_pelicula` + `peli_sin_patron_serie` inclinó la balanza a `esPELI`. La compuerta en `tomarDecision` evitó el falso positivo y los envió a `esVARIADO` con aviso explícito en `errores` (`tipo: 'info'`).

---

## 📱 5. Tests de `Etiqueta_V` (Sub-variantes de Variado)

| Archivo | `esCC` | `Etiqueta_V` | Duración | App / Patrón detectado | Veredicto |
|---|---|---|---:|---|---|
| `Screen_Recording_20241030_143737_Lite.mp4` | `esVARIADO` | `Grabación de Pantalla (Facebook)` | 0 min | `Lite` → colisión con Facebook Lite | ✅ OK* |
| `Screen_Recording_20260630_062254_Chrome.mp4` | `esVARIADO` | `Grabación de Pantalla (Chrome)` | 8 min | `Chrome` | ✅ OK |
| `Screen_Recording_20250713_012858_Chrome.mp4` | `esVARIADO` | `Grabación de Pantalla (Chrome)` | 7 min | `Chrome` | ✅ OK |
| `VID_20261101_143022.mp4` | `esVARIADO` | `Grabación de Cámara / DCIM` | 5 min | `VID_` + DCIM | ✅ OK |

---

## 🎵 6. Tests de AMV / VideoClick de Anime

### Tabla comparativa y detección de falsos positivos

| Archivo | Duración | `esCC` Obtenido | `Etiqueta_V` / Detección | Comportamiento Esperado | Veredicto |
|---|---:|---|---|---|---|
| `D:\MÚSICA\Obito Amv - In the End(720P_HD).mp4` | 3 min | `esVARIADO` | `AMV - Anime` | Variado + AMV | ✅ OK |
| `D:\COSAS DE CELULAR\「Training AMV 」- Take It 🔥(360P).mp4` | 3 min | `esVARIADO` | `AMV - Anime` | Variado + AMV | ✅ OK |
| `D:\ANIME\amv\MUSHOKU TENSEI AMV - DEPRESSION REINCARNATION(360P).mp4` | 4 min | `esVARIADO` | `AMV - Anime` (Serie: `Amv`) | Variado + AMV | ✅ OK |
| `D:\ANIME\amv\AIM WIND ヌ MANTRA... [official Amv ].mp4` | 2 min | `esVARIADO` | `AMV - Anime` (Serie: `Amv`) | Variado + AMV | ✅ OK |
| `D:\ANIME\amv\Jujutsu Kaisen...` | 4 min | **`esSERIE`** | Serie: `Amv` | Debería ser `esVARIADO` (`AMV - Anime`) | ⚠️ Falso positivo |
| `D:\ANIME\amv\Itachi Uchiha (Loneliness...` | — | **`esSERIE`** | Serie: `Amv` | Debería ser `esVARIADO` (`AMV - Anime`) | ⚠️ Falso positivo |

> **Causa raíz detectada:** En los dos falsos positivos, la carpeta padre se llama `\amv\`. La bandera `nombreDesdeCarpetaPadre` o `investigar_carpeta` extrajo `Amv` como nombre de serie y el patrón `" - NN"` / duración 4m disparó `serie_capitulo_guion_final` antes de que `variado_amv_anime` evaluara. `variado_amv_anime` sí exige AMV + corchetes/guion, pero la puntuación de serie superó los 300 pts de variado en esos dos casos.

---

## 🎧 7. Tests de Audio (Música) — Salida Lista para Bibliotecas

<p align="center">
  <img src="./assets/8.png" width="100%">
</p>

<p align="center">
  <img src="./assets/9.png" width="100%">
</p>

El objetivo de esta rama no es clasificar el género musical, sino **entregar los metadatos limpios y listos para otro sistema**.

### Tabla de extracción y limpieza

| # | Archivo de Entrada | `nombreLimpio` / `NombreAPI` | Título | Artista | Álbum | Versión detectada | Formato | Tamaño | Duración | Portada / MIME | Veredicto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `...Grand Theft Auto VI_The Album (iTunes D1)\... -05 Sexy Magic.m4a` | `1 - Sexy Magic` | `Sexy Magic` | `EJE RECORDS` | `GTA VI` | `No encontrado` | M4A | 6.26 MB | 03:16 | — | ✅ OK |
| 2 | `...-08 Last Thing You Need.m4a` | `1 - Last Thing You Need` | `Last Thing You Need` | `EJE RECORDS` | `GTA VI` | `No encontrado` | M4A | 6.28 MB | 03:16 | — | ✅ OK |
| 3 | `Maroon 5 - Girls Like You ft. Cardi B (Volume 2) (Official Music Video)(MP3_320K).mp3` | `Maroon 5 - Girls Like You` | `Girls Like You` | `Maroon 5` | `Maroon5` | `Official` | MP3 | 10.62 MB | 04:34 | — | ✅ OK |
| 4 | `...-13 Bigger.m4a` | `1 - Bigger` | `Bigger` | `EJE RECORDS` | `GTA VI` | `No encontrado` | M4A | 5.31 MB | 02:49 | — | ✅ OK |
| 5 | `...-04 RHYNO.m4a` | `1 - RHYNO` | `RHYNO` | `EJE RECORDS` | `GTA VI` | `No encontrado` | M4A | 6.37 MB | 03:00 | — | ✅ OK |
| 6 | `CapitalCities\Capital Cities - Just Say When (Visualizer)(MP3_320K).mp3` | `Capital Cities - Just Say When` | `Capital Cities - Just Say When` | `CapitalCities` | `Capital Cities` | `Visualizer` | MP3 | 7.72 MB | 03:12 | — | ✅ OK |
| 7 | `Capital Cities - Drop Everything (Audio)(MP3_320K).mp3` | `Capital Cities - Drop Everything` | `Capital Cities - Drop Everything` | `CapitalCities` | `Capital Cities` | `Audio` | MP3 | 7.84 MB | 03:12 | — | ✅ OK |
| 8 | `Imagine Dragons - Eyes Closed (Official Music Video)(MP3_160K).mp3` | `Imagine Dragons - Eyes Closed` | `Imagine Dragons - Eyes Closed` | `ImagineDragons` | `ImagineDragons` | `Official` | MP3 | 5.00 MB | 04:09 | — | ✅ OK |
| 9 | `Capital Cities - My Name Is Mars (Lyric)(MP3_320K).mp3` | `Capital Cities - My Name Is Mars` | `Capital Cities - My Name Is Mars` | `CapitalCities` | `Capital Cities` | `Lyric` | MP3 | 8.02 MB | 03:20 | — | ✅ OK |
| 10 | `Capital Cities - One Minute More (Official)(MP3_320K).mp3` | `Capital Cities - One Minute More` | `Capital Cities - One Minute More` | `CapitalCities` | `Capital Cities` | `Official` | MP3 | 9.29 MB | 03:55 | — | ✅ OK |
| 11 | `Capital Cities - Swimming Pool Summer...mp3` | `Capital Cities - Swimming Pool Summer` | `Capital Cities - Swimming Pool Summer` | `CapitalCities` | `Capital Cities` | `No encontrado` | MP3 | 9.56 MB | 03:58 | — | ✅ OK |

### Observaciones de calidad en Audio

1. **Limpieza de nombres:** Los tags `[Official_Music_Video]`, `(MP3_320K)`, `ft. Cardi B`, `(Volume 2)` fueron eliminados correctamente de `NombreLimpio` y `NombreAPI`.
2. **Arquitectura de portada:** `Portada` y `PortadaMime` quedan en `null` por defecto cuando `conPortada` no se activa o el archivo no tiene imagen embebida.
3. **Campos extendidos (`verExtracion`):** No se observan los literales `"No esta activado la version completa"` en las tarjetas de audio, lo que indica que en producción se ejecutó con `verExtracion: 'completa'` (o la UI oculta los campos no activados).

---

## ⚙️ 8. Test de Ajustes y Modo `sin_metadato: true`

Prueba ejecutada en consola con un **array de configuraciones**:

```js
// Caso: RUTAS_PRUEBA como array de configs con sin_metadato = true
LUNA([
  { ruta: '...', AjustesVIDEO: { sin_metadato: true }, AjustesAUDIO: {...} },
  ...
]);
```

**Salida observada en consola:**

- Banner impreso **una sola vez** (`seEjecuto = true`).
- DB cargada correctamente: `Version DB: 3.0.0`, `fecha: 2026-11-01T00:00:00Z`, `fuente: curacion manual`, `categorias: serie, pelicula, programa, novela, variado`, `registros: 1338`, `aliases: 967`.
- Resolución de binarios:
  - `[getFFmpegPath] userFolderPath: null`
  - `[getFFmpegPath] Usando cache: D:\NAtifevierddd\ffmpeg-static\ffmpeg.exe`
  - `[getFFprobePath] Usando cache: D:\NAtifevierddd\ffmpeg-static\ffprobe.exe`

**Resultado:** ✅ El modo `sin_metadato: true` reduce la salida a `{ esCC }` por archivo y acelera la respuesta, manteniendo el orden original.

---

## 🐛 9. Hallazgos Reales y Bugs Confirmados en Producción

| #            | Archivo / Caso Real                                              | Comportamiento Observado                                                                                                                         | Causa Raíz en Código                                                                                                                                                                                                                                                                                                                                                                                                                  | Impacto                                               | Estado                                                                                |
| ------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **H1** | `Screen_Recording_20250713_012858_Chrome.mp4`                  | En la UI apareció como **PELÍCULA** (`7 min`), pero en CLI (`Screen_Recording_20250713-012858_Chrome.mp4`) salió como `esVARIADO` | Diferencia entre `_` y `-` en la fecha: `variado_patron_grabacion_fuerte` cubre `^Screen[_\-\s]?Record(?:ing)?[_\-\s]?\d{8}` y `\d{4}[-\s]\d{2}`, pero la versión con `_` seguido de `20250713` y luego `_012858` debe evaluar contra `pelicula` sin ganarle. En UI, `peli_ruta_pelicula` o `peli_duracion` (7 min no es peli) no debería ganar; se requiere revisar pesos/orden de `procesarLoteMixto` vs UI | Falso positivo intermitente en UI                     | ⚠️ Revisar                                                                          |
| **H2** | `Jujutsu Kaisen` y `Itachi Uchiha` en `D:\ANIME\amv\`      | Clasificados como `esSERIE` (Serie: `Amv`) en vez de `esVARIADO` (`AMV - Anime`)                                                         | La carpeta padre se llama `\amv\` y el patrón de nombre activaron `serie_capitulo_guion_final` / `investigar_carpeta` antes de que `variado_amv_anime` evaluara. `variado_amv_anime` sí exige AMV + corchetes/guion, pero la puntuación de serie superó los 300 pts de variado en esos dos casos.                                                                                                                         | 2 falsos positivos en suite AMV                       | ⚠️ Mejora                                                                           |
| **H3** | `La Novia - 107 [15-10-2026] [Corregido].mp4`                  | `esNOVELA`, pero `exito: false` en el resumen tabular                                                                                        | El pipeline detectó novela por DB pero registró una traza en `errores` (posiblemente por `reclasificarDesdeDB` o `DB override` con `viaPrefijo`/`viaAlias`) que marcó `exito: false`                                                                                                                                                                                                                                     | `exito` falso negativo                              | ⚠️ Revisar                                                                          |
| **H4** | `#Zombie Sagashitemasu 3 Sub Español Online gratis - JkAnime` | `esSERIE`, pero `exito: false`                                                                                                               | Rescate por `explotar_patron_sitios` funcionó (detectó cap 3 + serie) pero dejó un error/traza en `paquete.errores`                                                                                                                                                                                                                                                                                                              | `exito` falso negativo                              | ⚠️ Revisar                                                                          |
| **H5** | `WhatsApp Video 2024-10-10 at 20.00.00.mp4`                    | `esPELI` con Año `2024`                                                                                                                     | `peli_anio` capturó `2024` del nombre del archivo de WhatsApp. Sin embargo, `EtiquetadorVariado` debería haberlo etiquetado como `Grabación de WhatsApp`, pero no llegó a `esVARIADO` porque `peli_anio` (+50) + `peli_ruta` o `sin_patron_serie` superaron a variado                                                                                                                                               | Falso positivo Peli en grabación WhatsApp            | ⚠️ Mejora (dar prioridad a patrón WhatsApp en `variado_patron_grabacion_fuerte`) |
| **H6** | `Screen_Recording_20241030_143737_Lite.mp4`                    | `Etiqueta_V: Grabación de Pantalla (Facebook)`                                                                                                | `APPS_GRABACION` tiene `{ clave: /Lite/i, nombre: 'Facebook' }` antes de `{ clave: /\blite\b/i, nombre: 'Lite' }` en `EtiquetadorVariado`. El archivo dice `_Lite`, que coincide con Facebook                                                                                                                                                                                                                                 | ⚠️ Etiqueta incorrecta (Facebook en vez de Lite)    | ✅ Aceptado como comportamiento actual                                                |
| **H7** | `VID_20261101_143022.mp4`                                      | `etiqueta: Grabación de Cámara / DCIM`                                                                                                       | Correcto por patrón `VID_YYYYMMDD`, aunque el archivo esté en `D:\MÚSICA\NEW\`                                                                                                                                                                                                                                                                                                                                                   | ✅ OK (la ruta no sobreescribe)                       | —                                                                                    |
| **H8** | `exito: false` en dos casos CLI                                | `La Novia` y `#Zombie...`                                                                                                                    | `exponerResultado` devuelve `exito: paquete.errores.length === 0`. Cualquier traza informativa (`tipo: 'info'`) cuenta como error                                                                                                                                                                                                                                                                                                 | `exito` se vuelve `false` por trazas no críticas | ⚠️ Mejora (separar `errores` de `trazas`)                                       |

---

## ✅ 10. Conclusiones de la Batería de Tests

1. **Video general (UI):** 15/15 clasificaciones correctas en categoría principal (`esPELI`, `esSERIE`, `esNOVELA`, `esPROGRAM`, `esVARIADO`). El único fallo visible fue `Screen Recording` como peli en una corrida UI, pero en CLI se comportó como variado (inconsistencia a revisar, **H1**).
2. **Etiquetas de variado (`Etiqueta_V`):** Grabación de pantalla con app (`Chrome`), Cámara/DCIM y VideoClick funcionan. AMV tiene 2 falsos positivos por carpeta `\amv\` (**H2**).
3. **Compuertas de duración:** Rechazo de `esPELI` por duración fuera de rango funcionó y reclasificó a `esVARIADO` con traza visible (`tipo: info`). No obstante, esas trazas convierten `exito` en `false` (**H8**).
4. **Audio:** 11/11 archivos de música procesados correctamente. `NombreLimpio`, `NombreAPI`, `Título`, `Artista`, `Álbum`, `Versión`, `Formato`, `Tamaño` y `Duración` listos para consumo. Este es el comportamiento esperado para bibliotecas automáticas.
5. **DB:** Cargada (`v3.0.0`, 1338 registros, 967 aliases) y aplicada en `esNOVELA`/`esPROGRAM` con `nombreOficial` expuesto en la UI.
6. **Ajustes v1.3.0:** `sin_metadato: true` funciona con array de configs; banner único; binarios resueltos por caché.

---

<p align="center">
  <img src="./assets/5.png" width="100%">
</p>

<p align="center">
  <img src="./assets/6.png" width="100%">
</p>

<p align="center">
  <img src="./assets/7.png" width="100%">
</p>

## 🧪 Carpeta `tests/` — Pruebas locales y Dashboard

El proyecto incluye una carpeta llamada `tests/` con scripts ya hechos para probar LUNA sin necesidad de montar nada externo. Todo corre **100% en local**.

### 1. Pruebas por consola (`node`)

Dentro de `tests/` encontrarás archivos `.js` listos para ejecutar:

- `Auditoria_clasificacion_musica.js`
- `Auditoria_extrator_audio.js`
- `Auditoria_limpiador.js`
- `probe_LUNA.js`

**Cómo usarlos:**

1. Abre el archivo `.js` que quieras probar.
2. Edita manualmente las rutas de los archivos a procesar (y la ruta de ffmpeg/ffprobe si corresponde).
3. Ejecuta desde la terminal/CMD:
   ```bash
   node tests/probe_LUNA.js
   ```

Los scripts imprimen los resultados reales en consola (clasificación, etiquetas, metadatos, auditoría de audio, etc.).

### 2. Dashboard interactivo local (HTML + Server)

La misma carpeta incluye:

- `luna_dashboard.html`
- `luna_dashboard_server.js`

Esto levanta un servidor local para abrir el HTML en el navegador. Desde la interfaz puedes:

- Añadir rutas dinámicamente (archivos reales de tu PC).
- Analizar las rutas y ver los resultados reales en tarjetas (categoría, nombre limpio, duración, formato, `Etiqueta_V`, datos de audio, etc.).

**Cómo correrlo:**

1. Configura en el server/HTML la ruta real de `ffmpeg` y `ffprobe` (o asegúrate de que `setBinariosFromFolder` apunte a tu carpeta).
2. Ajusta cualquier ruta de prueba que venga por defecto.
3. Inicia el servidor:
   ```bash
   node tests/luna_dashboard_server.js
   ```
4. Abre en el navegador la URL local que indique la consola (normalmente `http://localhost:3466/`).

> **Nota:** Tanto los scripts de consola como el dashboard requieren editar a mano las rutas reales de los archivos y la ubicación de los binarios de ffmpeg/ffprobe antes de ejecutarlos. No hay rutas mágicas ni configuración automática de entorno.

---

## 🔌 Ejemplo de Integración Real — Consumidor Externo (SPEED PLAYER MULTIMEDIA)

LUNA está diseñado para ser el motor de clasificación detrás de otras aplicaciones. Un ejemplo real en producción es **SPEED PLAYER MULTIMEDIA**, un reproductor y gestor de bibliotecas en Electron que consume la salida de LUNA para clasificar, mostrar metadatos en pantalla y organizar automáticamente archivos de video y audio.

> **Nota:** `SPEED PLAYER MULTIMEDIA` es un proyecto independiente y externo al repositorio de LUNA. Se incluye aquí únicamente como demostración de cómo otro código consume los datos que LUNA entrega.

### ¿Cómo consume LUNA la app externa?

1. **Carga del módulo mediante el singleton (`luna-clasificador` / `getLUNA`):**
   La app obtiene la instancia única de LUNA, configura los binarios de `ffmpeg`/`ffprobe` y llama a `LUNA(ruta)` por cada archivo a procesar.
2. **Clasificación de video (`clasificarConLUNA`):**
   Por cada ruta, el consumidor hace `await LUNA(ruta)` y lee `respuesta.salida`:

   - Extrae `esCC` (`esPELI`, `esSERIE`, `esPROGRAM`, `esNOVELA`, `esVARIADO`).
   - Lee `info` (`nombreLimpio`, `serie`, `temporada`, `capituloNumero`, `anio`, `Etiqueta_V`, `DBmetadata`).
   - Mapea `esCC` a la categoría interna de la app y aplica sus reglas de negocio.
3. **Aplicación de Planes de Organización:**
   Con los archivos ya clasificados, la app aplica el plan activo del usuario (`premium`, `pro`, `medium`, `custom` o `skin`):

   - **Premium:** Estructura completa + subcarpetas específicas para cada `Etiqueta_V` de `esVARIADO` (`Grabación de Pantalla`, `Grabación de Cámara`, `AMV - Anime`, `VideoClick`, etc.).
   - **Pro:** Estructura clásica de LUNA (`PELICULAS`, `SERIES`, `PROGRAMAS`, `NOVELAS`, `VARIADOS`).
   - **Medium:** Agrupa `SERIES`, `PROGRAMAS` y `NOVELAS` dentro de una sola carpeta `SERIES`.
   - **Custom / Skin:** Agrupación selectiva por continuidad o por checkboxes definidos por el usuario.
4. **Rama de Audio:**
   La app conserva su flujo original de metadatos de audio, pero la rama de audio de LUNA entrega los datos limpios listos para ser consumidos por el gestor de música sin acoplar lógica de negocio.

### Fragmento real de integración (`clasificarConLUNA`)

```javascript
const { getLUNA } = require('luna-clasificador');
const { LUNA, setBinariosFromFolder } = getLUNA();
setBinariosFromFolder(path.dirname(getFFmpegPath()) + path.sep);

async clasificarConLUNA(rutas) {
    const salida = [];

    for (const ruta of rutas) {
        const respuesta = await LUNA(ruta);
        if (!respuesta || !respuesta.salida) {
            salida.push(this.crearRegistroFallback(ruta));
            continue;
        }

        const item = respuesta.salida;
        const esCC = item.esCC || 'esVARIADO';
        const info = item.info || {};

        // Salvaguarda: si gana serie/programa/novela sin nombre, cae a variado
        let esCCFinal = esCC;
        if ((esCC === 'esSERIE' || esCC === 'esPROGRAM' || esCC === 'esNOVELA')
            && !info.serie && !item.nombreLimpio) {
            esCCFinal = 'esVARIADO';
        }

        salida.push({
            ruta,
            nombreOriginal: item.nombreOriginal || path.basename(ruta),
            nombreLimpio: item.nombreLimpio || info.nombreLimpio || path.basename(ruta),
            esCC: esCCFinal,
            categoria: this.mapearEsCCaCategoria(esCCFinal),
            info,
            duracion: item.duracion || 0
        });
    }

    return salida;
}
```

### Capturas de uso en producción

| Captura                                                 | Descripción                                                                                                                                                                                  |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Player Serie](assets/sp_serie_dorohedoro.png)         | **Reproductor principal:** LUNA clasificó `Dorohedoro` como `Serie`, extrayendo `Temp 11 · Cap 04` y `[Programa - 004]` en pantalla.                                          |
| ![Siguiente episodio](assets/sp_siguiente_episodio.png) | **Cola de reproducción:** muestra el siguiente episodio (`Cap 05`) con metadatos normalizados por LUNA.                                                                              |
| ![Lista episodios](assets/sp_lista_episodios.png)       | **Panel de Episodios:** agrupa por serie, temporada y capítulo usando `nombreLimpio`, `temporada` y `capituloNumero` devueltos por LUNA.                                         |
| ![Novela](assets/sp_novela_ciudad_lejana.png)           | **Detección de Novela:** `Ciudad Lejana` clasificado como `Novela` (`Cap 139`), con separación de temporada/capítulo en el overlay.                                            |
| ![Biblioteca](assets/sp_biblioteca_episodios.png)       | **Vista de biblioteca:** lista combinada con filtros (`Todos`, `Pelis`, `Series`, `Novelas`, `Show`, `Variados`) alimentados por `esCC`.                                  |
| ![Speedy Tag Info](assets/sp_tag_info_audio.png)        | **Gestor de metadatos de audio:** visualización de etiquetas limpias (`Título`, `Artista`, `Álbum`, `Género`, `Año`, `Duración`, `Bitrate`) listas para biblioteca. |
| ![Ajustes Avanzados](assets/sp_ajustes_luna.png)        | **Ajustes Avanzados:** activación del módulo de organización automática con LUNA.                                                                                                   |
| ![Selección de Planes](assets/sp_planes_luna.png)      | **Selector de Planes LUNA:** interfaz para elegir entre `Premium`, `Pro`, `Medium`, `Custom` y `Skin`.                                                                        |

### Flujo completo dentro de la app externa

```text
[Usuario elige archivos en SPEED PLAYER]
              │
              ▼
   ClasificadorOrganizadorInteligente
              │
              ├─ modo === 'video'
              │       │
              │       ▼
              │   LUNA(ruta) ──► { salida: { esCC, info, Etiqueta_V } }
              │       │
              │       ▼
              │   Plan activo (premium / pro / medium / custom / skin)
              │       │
              │       ▼
              │   Organización automática de carpetas
              │
              └─ modo === 'audio'
                      │
                      ▼
              Flujo original / metadatos limpios
```

### OJO LUNA HA SIDO PROBADAA Y USADA EN PRODUCCION DANDO RESULTADOS ESPERADOS Y LIMPIOS AH CONTRUIBUIDO A ACELERAR EL PROCESO REETITIVO POST CONVERSION (REORGANIZAR MANUALMENTE LOS VIDEOS CONVERTIDOS)

EN USO DE NEGOCIO REAL CON PC Y VIDEO REALES LUNA SEA AH ENCARGADO DE CLASIFICAR Y ORGANIZAR EL CONTENIDO DE FORMA AUTOMATICA - DESEAMOS QUE TU TAMBIEN SAQUES UN BUEN PARTIDO

SOLO TE PEDIMOS UNA ESTRELLA Y COMPARTIRLA TAMBIEN SI DECEAS DEJAR TUS CONTRIBUCIONES:
apinirimegret@gmail.com


Dónde SÍ tiene uso real (y mucho valor)
Apps de gestión de bibliotecas multimedia (tu caso): Reproductores locales tipo VLC/Media Player, gestores tipo Plex/Jellyfin caseros, organizadores de carpetas, convertidores masivos o apps Electron de escritorio.

Automatización de discos duros / NAS / servidores locales: Gente con cientos o miles de películas, series, novelas o música acumulada que quiere ordenarla automáticamente por categoría, temporada, capítulo, año o artista sin subir nada a la nube.

Pipeline de renombrado masivo: Descargas de anime (fansubs, [D-SnF], [1080p], JkAnime), novelas cubanas/latinas, programas de TV. Limpiar nombres basura es un dolor de cabeza real y LUNA ya lo resuelve.

Preparación de datos para bibliotecas musicales: No clasifica géneros, pero entrega metadatos limpios (artista, título, álbum, versión, portada) listos para que otro código construya un gestor de música.

Entornos offline / privacidad: Todo es local (ffmpeg/ffprobe). Si alguien no quiere subir archivos a APIs de IA o servicios cloud, LUNA resuelve la clasificación en su máquina.

⚠️ Dónde NO tiene tanto sentido
Backends web tradicionales (Node/Express) que solo procesan subidas de usuarios: aquí normalmente ya tienes los metadatos o usas servicios en la nube.

Clasificación semántica profunda de contenido (ej. saber si una película es de acción o terror por el video): LUNA es heurístico por nombre, ruta, duración y metadatos, no por visión artificial.

Apps móviles nativas o entornos sin Node.js/ffmpeg.

🎯 El punto fuerte real
El verdadero atractivo de LUNA es que resuelve el 80% del problema sucio (nombres caóticos, fechas, corchetes, fansubs, grabaciones de pantalla, WhatsApp, carpetas de temporadas, límites de duración) sin depender de internet ni de APIs de pago. Eso la hace atractiva para:

Desarrolladores de apps de escritorio/Electron.

Entusiastas del self-hosting / NAS / bibliotecas locales.

Scripts personales de automatización.

Licencia MIT
Código abierto. Puedes mejorarlo o usarlo a tu gusto
2026
