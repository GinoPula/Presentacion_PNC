// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 16, m3: 139654.75, km: 27.5, poblacion: 18691, provincias: ['Azangaro', 'Carabaya', 'El Collao', 'Lampa', 'Melgar', 'Puno', 'Sandia', 'San Roman'] },
    { tipo: 'Prevención', cantidad: 24, m3: 210212.49, km: 51.19, poblacion: 10630, provincias: ['Azangaro', 'El Collao', 'Huancane', 'Lampa', 'Melgar', 'Puno', 'Sandia', 'San Roman', 'Yunguyo'] },
    { tipo: 'Urgente atención', cantidad: 13, m3: 57683.16, km: 193.45, poblacion: 23645, provincias: ['Azangaro', 'El Collao', 'Lampa', 'Melgar', 'San Roman'] },
  ],
  ejecutadasTotal: { cantidad: 53, m3: 407550.4, m3AguaPotable: 10325.62, km: 272.14, poblacion: 52966 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 32, m3: 149533.6, km: 29.83, poblacion: 12734, provincias: ['Azangaro', 'Carabaya', 'El Collao', 'Huancane', 'Melgar', 'Puno', 'Sandia', 'San Roman', 'Yunguyo'] },
    { tipo: 'Prevención', cantidad: 37, m3: 477655.33, km: 92.13, poblacion: 21137, provincias: ['Azangaro', 'El Collao', 'Huancane', 'Lampa', 'Melgar', 'Puno', 'San Roman'] },
    { tipo: 'Urgente atención', cantidad: 10, m3: 27075.88, km: 64.66, poblacion: 3886, provincias: ['Azangaro', 'Lampa', 'San Roman'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 79, m3: 654264.81, m3AguaPotable: 16698.56, km: 186.63, poblacion: 37757 },

  enEjecucion: [
    { provincia: 'Puno', distrito: 'Capachica', tipo: 'Emergencia', descripcion: ' LIMPIEZA Y DESCOLMATACIÓN DEL CAUCE DEL RIACHUELO LLANCACO, EN LA LOCALIDAD DE SAN JUAN YANCACO DEL DISTRITO DE CAPACHICA, PROVINCIA DE PUNO, DEPARTAMENTO DE PUNO', inicio: '22/12/2026', fin: '31/12/2026', volAcum: 0.0, kmAcum: 0.0, poblacion: 535, poblacionSinDuplicar: 535 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
    { provincia: 'Huancane', distrito: 'Rosaspata', cantidad: 1, metaVol: 3654.0, metaKm: 1.4, poblacion: 136 },
  ],
  programadasTotal: { cantidad: 1, metaVol: 3654.0, metaKm: 1.4, poblacion: 136 },

  programadasDetalle: [
    { provincia: 'Huancane', distrito: 'Rosaspata', sector: 'Cahuaya', ficha: 'FTI N° 040-2026-LDE-PUN', descripcion: 'LIMPIEZA Y DESCOLMATACIÓN DE CAUCE DEL RIACHUELO CAHUAYA, EN LA LOCALIDAD DE CAHUAYA DEL DISTRITO DE ROSASPATA DE LA PROVINCIA DE HUANCANÉ - PUNO\n    ', fechaInicio: '02/12/2026', fechaFin: '06/12/2026', metaVol: 3654.0, metaKm: 1.4, poblacion: 136, poblacionSinDuplicar: 136 },
  ],

  puntosCriticos: [
  ],

  conveniosCount: 20,
  conveniosVigentes: [
    { entidad: 'Gobierno Regional', detail: '1 convenio vigente' },
    { entidad: 'Municipalidad Provincial', detail: '4 convenios vigentes' },
    { entidad: 'Municipalidad Distrital', detail: '15 convenios vigentes' },
  ],

  flota: [
    { tipo: 'Camión cisterna de agua', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-065'], estado: 'operativo' },
    { tipo: 'Camión de auxilio mecánico', cantidad: 1, marca: 'Hino', codigos: ['EAK-025'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGO-047'], estado: 'operativo' },
    { tipo: 'Camión grúa', cantidad: 1, marca: 'Iveco', codigos: ['EGQ-983'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 2, marca: 'Caterpillar', codigos: ['JLX00274', 'JLX00269'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 3, marca: 'Komatsu', codigos: ['A10911', 'A10885', '85514'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Komatsu', codigos: ['A10890'], estado: 'inoperativo' },
    { tipo: 'Mini cargador', cantidad: 1, marca: 'John Deere', codigos: ['282430'], estado: 'operativo' },
    { tipo: 'Motoniveladora', cantidad: 1, marca: 'Caterpillar', codigos: ['SZL03375'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGM-972'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGO-032'], estado: 'operativo' },
    { tipo: 'Retroexcavadora', cantidad: 1, marca: 'John Deere', codigos: ['286485'], estado: 'operativo' },
    { tipo: 'Rodillo compactador', cantidad: 1, marca: 'Hamm', codigos: ['H1762473'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 1, marca: 'Komatsu', codigos: ['81377'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 3, marca: 'Mercedes Benz', codigos: ['EGV-793', 'EGV-781', 'EGV-805'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGV-828'], estado: 'inoperativo' },
    { tipo: 'Volquete', cantidad: 4, marca: 'Scania', codigos: ['EGM-791', 'EGM-817', 'EGM-881', 'EGM-926'], estado: 'operativo' },
  ],
  flotaTotal: 25,
}
