// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 8, m3: 59152.0, km: 2.5, poblacion: 10076, provincias: ['Huamanga', 'Huanta', 'La Mar'] },
    { tipo: 'Prevención', cantidad: 24, m3: 65110.04, km: 7.51, poblacion: 11082, provincias: ['Huamanga', 'Huanta', 'Vilcas Huaman'] },
  ],
  ejecutadasTotal: { cantidad: 32, m3: 124262.04, m3AguaPotable: 0.0, km: 10.01, poblacion: 21158 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 14, m3: 116467.4, km: 8.83, poblacion: 9590, provincias: ['Huanta', 'La Mar'] },
    { tipo: 'Prevención', cantidad: 18, m3: 62903.55, km: 6.5, poblacion: 6111, provincias: ['Huamanga', 'Huanta', 'La Mar'] },
    { tipo: 'Urgente atención', cantidad: 2, m3: 3626.8, km: 0.2, poblacion: 96, provincias: ['Huanta'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 34, m3: 182997.75, m3AguaPotable: 0.0, km: 15.53, poblacion: 15797 },

  enEjecucion: [
    { provincia: 'Huamanga', distrito: 'San Juan Bautista', tipo: 'Prevención', descripcion: 'LIMPIEZA, DESCOLMATACIÓN Y ELIMINACIÓN DE MATERIAL EXCEDENTE DEL\nCAUCE DE LA QUEBRADA CHAQUIHUAYCCO (TRAMO V), EN EL DISTRITO DE SAN\nJUAN BAUTISTA, PROVINCIA DE HUAMANGA, REGIÓN AYACUCHO          ', inicio: '14/12/2026', fin: '20/12/2026', volAcum: 300.0, kmAcum: 0.06, poblacion: 500, poblacionSinDuplicar: 500 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
    { provincia: 'Cangallo', distrito: 'Cangallo', cantidad: 1, metaVol: 8000.0, metaKm: 555.0, poblacion: 100 },
    { provincia: 'Huamanga', distrito: 'Andres Avelino Caceres Dorregaray', cantidad: 1, metaVol: 1920.0, metaKm: 0.16, poblacion: 12 },
  ],
  programadasTotal: { cantidad: 2, metaVol: 9920.0, metaKm: 555.16, poblacion: 112 },

  programadasDetalle: [
    { provincia: 'Huamanga', distrito: 'Andres Avelino Caceres Dorregaray', sector: 'Valle De Huatatas', ficha: '50-2026-LD-PI-AYAC  ', descripcion: ' LIMPIEZA, DESCOLMATACIÓN Y CONFORMACIÓN DEL DIQUE CON MATERIAL PROPIO EN EL CAUCE DEL RIO HUATATAS (TRAMO II), SECTOR DEL VALLE DE HUATATAS DEL DISTRITO DE ANDRÉS AVELINO CACERES DORREGARAY, PROVINCIA DE HUAMANGA, DEPARTAMENTO AYACUCHO', fechaInicio: '21/12/2026', fechaFin: '24/12/2026', metaVol: 1920.0, metaKm: 0.16, poblacion: 12, poblacionSinDuplicar: 12 },
    { provincia: 'Cangallo', distrito: 'Cangallo', sector: '', ficha: '01-2027-LD-PI-AYAC  ', descripcion: ' LIMPIEZA ', fechaInicio: '01/10/2027', fechaFin: '10/10/2027', metaVol: 8000.0, metaKm: 555.0, poblacion: 100, poblacionSinDuplicar: 100 },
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
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10119'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10125'], estado: 'inoperativo' },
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
