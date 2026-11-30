// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 8, m3: 59152.0, km: 2.5, poblacion: 10076, provincias: ['Huamanga', 'Huanta', 'La Mar'] },
    { tipo: 'Prevención', cantidad: 22, m3: 59664.44, km: 7.07, poblacion: 10724, provincias: ['Huamanga', 'Huanta', 'Vilcas Huaman'] },
  ],
  ejecutadasTotal: { cantidad: 30, m3: 118816.44, m3AguaPotable: 0.0, km: 9.57, poblacion: 20800 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 14, m3: 116467.4, km: 8.83, poblacion: 9590, provincias: ['Huanta', 'La Mar'] },
    { tipo: 'Prevención', cantidad: 18, m3: 62903.55, km: 6.5, poblacion: 6111, provincias: ['Huamanga', 'Huanta', 'La Mar'] },
    { tipo: 'Urgente atención', cantidad: 2, m3: 3626.8, km: 0.2, poblacion: 96, provincias: ['Huanta'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 34, m3: 182997.75, m3AguaPotable: 0.0, km: 15.53, poblacion: 15797 },

  enEjecucion: [
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
    { provincia: 'Huamanga', distrito: 'Jesus Nazareno', cantidad: 1, metaVol: 2700.0, metaKm: 0.18, poblacion: 200 },
    { provincia: 'Huamanga', distrito: 'Quinua', cantidad: 1, metaVol: 2745.6, metaKm: 0.26, poblacion: 158 },
    { provincia: 'Huamanga', distrito: 'San Juan Bautista', cantidad: 1, metaVol: 540.0, metaKm: 0.1, poblacion: 500 },
  ],
  programadasTotal: { cantidad: 3, metaVol: 5985.6, metaKm: 0.54, poblacion: 858 },

  programadasDetalle: [
    { provincia: 'Huamanga', distrito: 'Jesus Nazareno', sector: 'Huichccana Chico', ficha: '08-2026-LD-PI-AYAC  ', descripcion: 'LIMPIEZA, DESCOLMATACIÓN Y ELIMINACIÓN DE MATERIAL EXCEDENTE DEL CAUCE DE LA QUEBRADA SAN CARLOS TRAMO I, EN EL SECTOR HUICHCCANA DEL DISTRITO DE JESÚS NAZARENO, PROVINCIA DE HUAMANGA, REGIÓN AYACUCHO-00                 ', fechaInicio: '02/11/2026', fechaFin: '08/11/2026', metaVol: 2700.0, metaKm: 0.18, poblacion: 200, poblacionSinDuplicar: 200 },
    { provincia: 'Huamanga', distrito: 'Quinua', sector: 'Chacco', ficha: '07-2026- LD-PI-AYAC', descripcion: 'LIMPIEZA,  DESCOLMATACIÓN  Y  ELIMINACIÓN  DE  MATERIAL  EXCEDENTE  DEL CAUCE  DEL  RIO  YUCAES  DEL  SECTOR  CHACCO  DEL  DISTRITO  DE  QUINUA, PROVINCIA DE HUAMANGA, DEPARTAMENTO DE AYACUCHO               ', fechaInicio: '01/12/2026', fechaFin: '15/12/2026', metaVol: 2745.6, metaKm: 0.26, poblacion: 158, poblacionSinDuplicar: 158 },
    { provincia: 'Huamanga', distrito: 'San Juan Bautista', sector: 'Chaquihuaycco', ficha: '45-2026-LD-PI-AYAC', descripcion: 'LIMPIEZA, DESCOLMATACIÓN Y ELIMINACIÓN DE MATERIAL EXCEDENTE DEL\nCAUCE DE LA QUEBRADA CHAQUIHUAYCCO (TRAMO V), EN EL DISTRITO DE SAN\nJUAN BAUTISTA, PROVINCIA DE HUAMANGA, REGIÓN AYACUCHO         ', fechaInicio: '14/12/2026', fechaFin: '20/12/2026', metaVol: 540.0, metaKm: 0.1, poblacion: 500, poblacionSinDuplicar: 500 },
  ],

  puntosCriticos: [
  ],

  conveniosCount: 16,
  conveniosVigentes: [
    { entidad: 'Gobierno Regional', detail: '1 convenio vigente' },
    { entidad: 'Municipalidad Provincial', detail: '1 convenio vigente' },
    { entidad: 'Municipalidad Distrital', detail: '14 convenios vigentes' },
  ],

  flota: [
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGM-017'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 1, marca: 'Caterpillar', codigos: ['JLX00253'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 2, marca: 'Caterpillar', codigos: ['TJT10119', 'TJT10125'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Komatsu', codigos: ['85467'], estado: 'inoperativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Komatsu', codigos: ['A10889'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGO-411'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGM-983'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 2, marca: 'Komatsu', codigos: ['81395', '81439'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 4, marca: 'Scania', codigos: ['EGN-501', 'EGM-836', 'EGM-790', 'EGM-796'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 2, marca: 'Scania', codigos: ['EGM-835', 'EGM-795'], estado: 'inoperativo' },
  ],
  flotaTotal: 16,
}
