// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
  ],
  ejecutadasTotal: { cantidad: 0, m3: 0, m3AguaPotable: 0, km: 0, poblacion: 0 },

  anioAnterior: '2026',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 8, m3: 69541.25, km: 12.06, poblacion: 19280, provincias: ['Carlos Fermin Fitzcarrald', 'Huarmey', 'Santa'] },
    { tipo: 'Prevención', cantidad: 68, m3: 260908.0, km: 28.34, poblacion: 69457, provincias: ['Bolognesi', 'Huaraz', 'Huarmey', 'Ocros', 'Recuay', 'Santa', 'Yungay'] },
    { tipo: 'Urgente atención', cantidad: 9, m3: 9448.0, km: 6.3, poblacion: 6071, provincias: ['Huaraz', 'Recuay'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 85, m3: 339897.25, m3AguaPotable: 570.0, km: 46.69, poblacion: 94808 },

  enEjecucion: [
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
    { provincia: 'Recuay', distrito: 'Catac', cantidad: 3, metaVol: 15015.0, metaKm: 1.62, poblacion: 10818 },
  ],
  programadasTotal: { cantidad: 3, metaVol: 15015.0, metaKm: 1.62, poblacion: 10818 },

  programadasDetalle: [
    { provincia: 'Recuay', distrito: 'Catac', sector: 'Utcuyacu', ficha: '001-2026-LDP-ANC', descripcion: ' DESCOLMATACIÓN Y REFORZAMIENTO DE DIQUE DEL RIO OTCORURI SECTOR DE UTCUYACU DEL DISTRITO DE CATAC, PROVINCIA RECUAY, REGIÓN ÁNCASH            ', fechaInicio: '05/01/2027', fechaFin: '10/01/2027', metaVol: 1995.0, metaKm: 0.38, poblacion: 3603, poblacionSinDuplicar: 3603 },
    { provincia: 'Recuay', distrito: 'Catac', sector: 'Utcuyacu', ficha: '026-2026-LDP-ANC', descripcion: 'DESCOLMATACIÓN Y REFORZAMIENTO DE DIQUE DEL MARGEN IZQUIERDO DEL CAUCE DEL RIO SANTA DEL SECTOR DE UTCUYACU DEL DISTRITO DE CATAC, PROVINCIA RECUAY, REGIÓN ÁNCASH-00          ', fechaInicio: '15/01/2027', fechaFin: '28/01/2027', metaVol: 6300.0, metaKm: 0.6, poblacion: 3603, poblacionSinDuplicar: 3603 },
    { provincia: 'Recuay', distrito: 'Catac', sector: 'Chahuapampa', ficha: '027-2026-LDP-ANC', descripcion: ' DESCOLMATACION Y REFORZAMIENTO DE DIQUE DEL MARGEN IZQUIERDO DEL RIO SANTA DEL SECTOR DE CHAHUAPAMPA DEL DISTRITO DE CATAC, PROVINCIA RECUAY, REGION ANCASH-00      ', fechaInicio: '30/01/2027', fechaFin: '13/02/2027', metaVol: 6720.0, metaKm: 0.64, poblacion: 3612, poblacionSinDuplicar: 3612 },
  ],

  puntosCriticos: [
  ],

  conveniosCount: 4,
  conveniosVigentes: [
    { entidad: 'Gobierno Regional', detail: 'hasta 03/03/2027' },
    { entidad: 'Municipalidad Provincial Yungay', detail: 'hasta 07/07/2027' },
    { entidad: 'Municipalidad Provincial Huaraz', detail: 'hasta 21/07/2027' },
    { entidad: 'Municipalidad Provincial Casma', detail: 'hasta 21/08/2027' },
  ],

  flota: [
    { tipo: 'Camión cisterna de agua', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGM-994'], estado: 'operativo' },
    { tipo: 'Camión cisterna de combustible', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-025'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Toyota', codigos: ['EAJ-733'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 1, marca: 'John Deere', codigos: ['D001597'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10127'], estado: 'inoperativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10129'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['D523228'], estado: 'inoperativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 2, marca: 'Komatsu', codigos: ['A10879', '85461'], estado: 'inoperativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'Industria Firme', codigos: ['EAJ-572'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGO-601'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 2, marca: 'Mercedes Benz', codigos: ['EAJ-560', 'EGN-071'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 2, marca: 'Komatsu', codigos: ['82454', '81373'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGV-808'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 2, marca: 'Scania', codigos: ['EGM-924', 'EGM-824'], estado: 'operativo' },
  ],
  flotaTotal: 18,
}
