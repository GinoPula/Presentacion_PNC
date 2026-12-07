// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 3, m3: 20800.0, km: 0.98, poblacion: 661, provincias: ['Chachapoyas', 'Rodriguez De Mendoza'] },
    { tipo: 'Urgente atención', cantidad: 1, m3: 7800.0, km: 0.6, poblacion: 218, provincias: ['Rodriguez De Mendoza'] },
  ],
  ejecutadasTotal: { cantidad: 4, m3: 28600.0, m3AguaPotable: 0.0, km: 1.58, poblacion: 879 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 3, m3: 4120.0, km: null, poblacion: 7375, provincias: ['Utcubamba'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 3, m3: 4120.0, m3AguaPotable: 1260.0, km: 0.0, poblacion: 7375 },

  enEjecucion: [
    { provincia: 'Utcubamba', distrito: 'Bagua Grande', tipo: 'Urgente atención', descripcion: ' “ABASTECIMIENTO Y DISTRIBUCION DE AGUA POTABLE ETAPA I EN EL DISTRITO DE BAGUA GRANDE, PROVINCIA UTCUBAMBA, REGION AMAZONAS”  ', inicio: '03/11/2026', fin: '07/12/2026', volAcum: 495.0, kmAcum: 0.0, poblacion: 750, poblacionSinDuplicar: 750 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
    { provincia: 'Bongara', distrito: 'San Carlos', cantidad: 1, metaVol: 10944.0, metaKm: 1.52, poblacion: 489 },
    { provincia: 'Rodriguez De Mendoza', distrito: 'Omia', cantidad: 1, metaVol: 9720.0, metaKm: 0.45, poblacion: 216 },
    { provincia: 'Utcubamba', distrito: 'Bagua Grande', cantidad: 1, metaVol: 19890.81, metaKm: 1.98, poblacion: 416 },
  ],
  programadasTotal: { cantidad: 3, metaVol: 40554.81, metaKm: 3.95, poblacion: 1121 },

  programadasDetalle: [
    { provincia: 'Rodriguez De Mendoza', distrito: 'Omia', sector: 'Sector Pishuaya', ficha: 'N°086-2026-LD-PI-AMZ', descripcion: ' “LIMPIEZA, DESCOLMATACION Y CONFORMACION DE DIQUE EN EL RIO GEBIL SECTOR PISHUAYA DESDE LA PROGRESIVA 0+000 K.M A LA PROGRESIVA 0+450 K.M, DEL DISTRITO DE OMIA, PROVINCIA DE RODRIGUEZ DE MENDOZA, REGION AMAZONAS”', fechaInicio: '07/12/2026', fechaFin: '19/12/2026', metaVol: 9720.0, metaKm: 0.45, poblacion: 216, poblacionSinDuplicar: 216 },
    { provincia: 'Bongara', distrito: 'San Carlos', sector: 'Mancomunidad San Carlos', ficha: ' N° 004-2026-LDP-AMZ', descripcion: ' “LIMPIEZA, DESCOLMATACIÓN, ENCAUZAMIENTO Y ELIMINACION DEL TRAMO I DE LA QUEBRADA DON HUAYCO DESDE LA PROGRESIVA 0+000.00 A LA PROGRESIVA 1+520.00, EN EL MANCOMUNIDAD SAN CARLOS, DISTRITO DE SAN CARLOS, PROVINCIA BONGARA, REGIÓN AMAZONAS”-00                        ', fechaInicio: '12/12/2026', fechaFin: '05/01/2027', metaVol: 10944.0, metaKm: 1.52, poblacion: 489, poblacionSinDuplicar: 489 },
    { provincia: 'Utcubamba', distrito: 'Bagua Grande', sector: 'C.P. Goncha', ficha: '002-2026-LDP-AMZ', descripcion: ' “DESCOLMATACION Y ENCAUZAMIENTO CON MATERIAL PROPIO DE LA QUEBRADA GONCHA DESDE LA PROGRESIVA 0+000 HASTA LA PROGRESIVA\n1+891 – DEL CENTRO POBLADO DE GONCHA, DISTRITO DE BAGUA GRANDE, PROVINCIA DE UTCUBAMBA, REGIÓN AMAZONAS”-00                                       ', fechaInicio: '20/12/2026', fechaFin: '18/01/2027', metaVol: 19890.81, metaKm: 1.98, poblacion: 416, poblacionSinDuplicar: 416 },
  ],

  puntosCriticos: [
  ],

  conveniosCount: 3,
  conveniosVigentes: [
    { entidad: 'Municipalidad Provincial Chachapoyas', detail: 'vence 30/12/2026 (a un mes de caducar)' },
    { entidad: 'Municipalidad Distrital San Carlos', detail: 'hasta 13/03/2027' },
    { entidad: 'Municipalidad Distrital Omia', detail: 'hasta 18/06/2027' },
  ],

  flota: [
    { tipo: 'Camión cisterna de agua', cantidad: 2, marca: 'Mercedes Benz', codigos: ['EGN-106', 'EGM-978'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGO-052'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 2, marca: 'Caterpillar', codigos: ['JLX00219', 'M5K00334'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['810148'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 2, marca: 'Komatsu', codigos: ['A10913', '85464'], estado: 'operativo' },
    { tipo: 'Mini cargador', cantidad: 1, marca: 'Caterpillar', codigos: ['LMST05747'], estado: 'operativo' },
    { tipo: 'Motoniveladora', cantidad: 2, marca: 'Caterpillar', codigos: ['SZL03379', 'SZL03378'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGO-825'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGV-723'], estado: 'operativo' },
    { tipo: 'Rodillo compactador', cantidad: 2, marca: 'Hamm', codigos: ['H1762469', 'H1762462'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 2, marca: 'Komatsu', codigos: ['81371', '81492'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 9, marca: 'Mercedes Benz', codigos: ['EGV-785', 'EGV-830', 'EGV-797', 'EGV-835', 'EGV-826', 'EGV-810', 'EGV-819', 'EGV-848', 'EGV-774'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGV-847'], estado: 'inoperativo' },
    { tipo: 'Volquete', cantidad: 3, marca: 'Scania', codigos: ['EGM-882', 'EGM-833', 'EGN-591'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 1, marca: 'Scania', codigos: ['EGM-788'], estado: 'inoperativo' },
  ],
  flotaTotal: 31,
}
