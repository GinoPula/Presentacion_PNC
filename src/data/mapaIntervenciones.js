// Puntos geolocalizados de intervenciones (Ejecutadas del año en curso + En ejecución del mes en curso).
// Fuente: exportación del sistema PNC (Excel 'Reporte de intervenciones'), inter_20260819114828.xlsx (19/08/2026).
// Coordenadas en formato [lat, lng] (WGS84).
// Refrescado 24/08/2026 con inter_20260824112857.xlsx: se agregó Lambayeque (6ta región) y se
// corrigió el campo "volumen" de cada punto para usar ACUMULADO_VOL (avance real) en vez de
// META_VOL (meta contratada) — ver nota en cada regions/*.js.
// Refrescado otra vez el mismo día con inter_20260824204815.xlsx (export más reciente, ~9h
// después): se agregó Ica (7ma región) y se actualizaron las otras 6 con los cambios
// incrementales del MAIN en ese lapso (nuevas intervenciones, avances de obra).

const mapaIntervenciones = {
  tumbes: [
],
  puno: [
],
  tacna: [
],
  piura: [
],
  ancash: [
],
  lambayeque: [
],
  ica: [
],
  "la-libertad": [
],
  lima: [
],
  arequipa: [
],
  amazonas: [
],
  apurimac: [
],
  ayacucho: [
],
  cajamarca: [
],
  callao: [
],
  cusco: [
],
  huancavelica: [
],
  huanuco: [
],
  junin: [
],
  loreto: [
],
  "madre-de-dios": [
],
  moquegua: [
],
  pasco: [
],
  "san-martin": [
],
  ucayali: [
],
}

export default mapaIntervenciones
