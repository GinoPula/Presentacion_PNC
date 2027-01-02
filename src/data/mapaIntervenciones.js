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
  {
    "id": 10881,
    "lat": -3.877251,
    "lng": -73.356951,
    "estado": "En ejecución",
    "tipo": "Urgente atención",
    "provincia": "Maynas",
    "distrito": "San Juan Bautista",
    "sector": "Nueva Ciudad De Belen - Varillalito",
    "descripcion": "ABASTECIMIENTO DE AGUA PARA CONSUMO HUMANO EN LA NUEVA CIUDAD DE BELÉN - VARILLALITO, DISTRITO DE SAN JUAN BAUTISTA, PROVINCIA DE MAYNAS, DEPARTAMENTO DE LORETO.  ",
    "ficha": "001-2027-AA-U-LOR",
    "fechaInicio": "02/01/2027",
    "fechaFin": "27/02/2027",
    "poblacion": 1000,
    "poblacionSinDuplicar": 1000,
    "volumen": 1170,
    "km": 0,
    "enlace": null
  }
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
