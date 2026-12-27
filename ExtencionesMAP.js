
const audioSS = [
  // Formatos comunes / estándar
  ".mp3", ".wav", ".flac", ".aac", ".ogg", ".oga", ".opus", ".m4a", ".wma", ".aiff", ".aif", ".aifc", ".aiffc",
  ".alac", ".ape", ".mid", ".midi", ".xmf", ".mxmf", ".imy", ".rtttl", ".rtx", ".ota",
  // Formatos de contenedor / transmisión
  ".3gp", ".3gpp", ".3g2", ".3gp2", ".3gpp2", ".mp4", ".m4b", ".m4p", ".m4r", ".mka", ".mkv", ".webm",
  ".adts", ".ac3", ".dts", ".dtshd", ".mlp", ".mpa", ".mp2", ".mp1", ".mpga", ".m2a", ".m3a",
  // Formatos sin comprimir / PCM / raw
  ".raw", ".pcm", ".f32", ".f64", ".s8", ".s16", ".s24", ".s32", ".u8", ".u16", ".u24", ".u32",
  ".f4", ".f8", ".s1", ".s2", ".s3", ".s4", ".u1", ".u2", ".u3", ".u4", ".sb", ".sw", ".sl", ".ub", ".uw",
  ".ul", ".al", ".lu", ".la", ".l16", ".l20", ".l24", ".l8", ".lpc", ".lpc10",
  // Formatos clásicos / específicos de plataforma
  ".au", ".snd", ".caf", ".cdda", ".cda", ".cdr", ".8svx", ".avr", ".amb", ".ast", ".act", ".aa",
  ".amr", ".amr-nb", ".amr-wb", ".aptx", ".apm", ".argo_asf", ".dat", ".dvms", ".vms",
  // Formatos de módulo / tracker / sintetizador
  ".s3m", ".sid", ".psid", ".spx", ".koz", ".ecelp4800", ".ecelp7470", ".ecelp9600",
  // Formatos de telefonía / voz / radio
  ".qcp", ".evb", ".evrc", ".smv", ".sil", ".lbc", ".lvp", ".pya", ".vbk", ".plj", ".rip",
  // Otros / propietarios / poco comunes
  ".ra", ".ram", ".rm", ".wax", ".uva", ".uvva", ".eol", ".dvb", ".mlp", ".pulse.1",
  ".dolby.heaac.1", ".dolby.heaac.2", ".dolby.mps", ".dolby.pl2", ".dolby.pl2x", ".dolby.pl2z",
  ".vnd.3gpp.iufp", ".vnd.4sb", ".vnd.audiokoz", ".vnd.celp", ".vnd.cmles.radio-events",
  ".vnd.cns.anp1", ".vnd.cns.inf1", ".vnd.dece.audio", ".vnd.digital-winds", ".vnd.dlna.adts",
  ".vnd.dra", ".vnd.dts", ".vnd.dts.hd", ".vnd.dvb.file", ".vnd.everad.plj", ".vnd.hns.audio",
  ".vnd.lucent.voice", ".vnd.ms-playready.media.pya", ".vnd.nokia.mobile-xmf", ".vnd.nortel.vbk",
  ".vnd.nuera.ecelp4800", ".vnd.nuera.ecelp7470", ".vnd.nuera.ecelp9600", ".vnd.octel.sbc",
  ".vnd.rhetorex.32kadpcm", ".vnd.sealedmedia.softseal.mpeg", ".vnd.vmr-wb"
];

const videoSS = [
  // Contenedores / formatos comunes
  ".mp4", ".mp4v", ".mpg4", ".m4v", ".mov", ".qt", ".avi", ".mkv", ".webm", ".flv", ".f4v",
  ".wmv", ".wmx", ".wvx", ".asf", ".3gp", ".3gpp", ".3g2", ".3gp2", ".3gpp2",
  ".mpeg", ".mpg", ".mpe", ".m1v", ".m2v", ".mpv", ".mp2", ".mp1s", ".mp2p", ".mp2t",
  ".ts", ".m2ts", ".mts", ".tp", ".trp", ".vob", ".vro", ".rm", ".rmvb", ".nsv", ".svi",
  // Formatos profesionales / de transmisión / especializados
  ".mxf", ".aaf", ".drc", ".roq", ".avchd", ".mng", ".yuv", ".rgb", ".obu",
  ".ismv", ".isma", ".psp", ".ipod", ".f4v", ".mjp2", ".mj2", ".jpgv", ".jpm", ".jpgm",
  // Códecs / formatos de flujo de video (algunos se usan como extensiones)
  ".h261", ".h263", ".h264", ".h265", ".hevc", ".264", ".265", ".av1", ".vp8", ".vp9",
  ".vc1", ".vc2", ".dnxhd", ".dnxhr", ".mjpeg", ".mjpg", ".mpeg1video", ".mpeg2video",
  ".rawvideo", ".ffv1", ".evc", ".h266", ".vvc",
  // Formatos de la familia QuickTime / ISO / MPEG
  ".mj2", ".mjp2", ".mp4v-es", ".mpeg4-generic",
  // Formatos de la familia Matroska / Ogg
  ".ogv", ".ogg", ".matroska", ".matroska-3d",
  // Otros / propietarios / poco comunes
  ".movie", ".uvm", ".uvvm", ".uvp", ".uvvp", ".uvs", ".uvvs", ".uvu", ".uvvu",
  ".mxu", ".m4u", ".wmv", ".wmx", ".wvx", ".smpTE291", ".SMPTE292M",
  ".vnd.dece.mp4", ".vnd.dece.pd", ".vnd.dece.sd", ".vnd.dece.mobile", ".vnd.uvvu.mp4",
  ".vnd.mpegurl", ".vnd.nokia.videovoip", ".vnd.objectvideo", ".vnd.sealed.mpeg1",
  ".vnd.sealed.swf", ".vnd.sealedmedia.softseal.mov", ".vnd.iptvforum.ttsmpeg2",
  ".vnd.directv.mpeg", ".vnd.directv.mpeg-tts", ".vnd.dlna.mpeg-tts",
  ".vnd.radgamettools.smacker", ".vnd.cctv"
];

module.exports = {
   videoSS,
   audioSS
}