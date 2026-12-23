// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 15, m3: 111825.0, km: 12.03, poblacion: 5742, provincias: ['Anta', 'Calca', 'Canchis', 'Cusco', 'La Convencion', 'Quispicanchi'] },
    { tipo: 'Prevención', cantidad: 20, m3: 205064.0, km: 11.47, poblacion: 5339, provincias: ['Anta', 'Calca', 'Canas', 'Canchis', 'La Convencion', 'Quispicanchi'] },
  ],
  ejecutadasTotal: { cantidad: 35, m3: 316889.0, m3AguaPotable: 0.0, km: 23.51, poblacion: 11081 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 15, m3: 148839.0, km: 8.44, poblacion: 6380, provincias: ['Calca', 'Canchis', 'Chumbivilcas', 'La Convencion', 'Quispicanchi', 'Urubamba'] },
    { tipo: 'Prevención', cantidad: 24, m3: 180427.0, km: 8.54, poblacion: 5246, provincias: ['Acomayo', 'Anta', 'Calca', 'Canchis', 'Quispicanchi', 'Urubamba'] },
    { tipo: 'Urgente atención', cantidad: 3, m3: 4555.0, km: 0.98, poblacion: 2520, provincias: ['Canchis', 'Paucartambo', 'Quispicanchi'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 42, m3: 333821.0, m3AguaPotable: 0.0, km: 17.96, poblacion: 14146 },

  enEjecucion: [
    { provincia: 'Quispicanchi', distrito: 'Urcos', tipo: 'Emergencia', descripcion: 'LIMPIEZA, DESCOLMATACIÓN DE CAUCE DEL RIO CCATCCAMAYO, EN EL SECTOR DE PAMPACCAMARA, DE LA PROGRESIVA 0+000 KM A LA PROGRESIVA 0+600 KM, DISTRITO DE URCOS, PROVINCIA DE QUISPICANCHI, REGION CUSCO ', inicio: '12/12/2026', fin: '25/12/2026', volAcum: 11030.0, kmAcum: 0.59, poblacion: 630, poblacionSinDuplicar: 630 },
    { provincia: 'La Convencion', distrito: 'Santa Teresa', tipo: 'Prevención', descripcion: 'LIMPIEZA Y DESCOLMATACIÓN DE CAUCE DEL RIO SALKANTAY, EN EL SECTOR SAUCEPAMPA-ALTO, DE LA PROGRESIVA 0+000 KM A LA PROGRESIVA 0+260 KM, DISTRITO DE SANTA TERESA, PROVINCIA DE LA CONVENCION, REGION CUSCO.', inicio: '12/12/2026', fin: '25/12/2026', volAcum: 5420.0, kmAcum: 0.19, poblacion: 105, poblacionSinDuplicar: 105 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
  ],
  programadasTotal: { cantidad: 0, metaVol: 0, metaKm: 0, poblacion: 0 },

  programadasDetalle: [
  ],

  puntosCriticos: [
  ],

  conveniosCount: 12,
  conveniosVigentes: [
    { entidad: 'Municipalidad Provincial', detail: '2 convenios vigentes' },
    { entidad: 'Municipalidad Distrital', detail: '10 convenios vigentes' },
  ],

  flota: [
    { tipo: 'Camión cisterna de combustible', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-020'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGM-019'], estado: 'operativo' },
    { tipo: 'Camión grúa', cantidad: 1, marca: 'Iveco', codigos: ['EGR-048'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 2, marca: 'Caterpillar', codigos: ['JLX00268', 'JLX00830'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10097'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 2, marca: 'Komatsu', codigos: ['A10878', 'A10877'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGO-410'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-096'], estado: 'operativo' },
    { tipo: 'Retroexcavadora', cantidad: 1, marca: 'John Deere', codigos: ['286605'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 2, marca: 'Komatsu', codigos: ['81434', '81384'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 3, marca: 'Scania', codigos: ['EGM-821', 'EGM-819', 'EGM-818'], estado: 'operativo' },
  ],
  flotaTotal: 16,
}
