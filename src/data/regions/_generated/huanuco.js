// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 3, m3: 9177.4, km: 1.7, poblacion: 1758, provincias: ['Huanuco', 'Leoncio Prado', 'Puerto Inca'] },
    { tipo: 'Prevención', cantidad: 20, m3: 101424.0, km: 11.25, poblacion: 18712, provincias: ['Ambo', 'Dos De Mayo', 'Huanuco', 'Leoncio Prado', 'Marañon', 'Puerto Inca'] },
    { tipo: 'Urgente atención', cantidad: 1, m3: 2350.0, km: 0.24, poblacion: 120, provincias: ['Ambo'] },
  ],
  ejecutadasTotal: { cantidad: 24, m3: 112951.4, m3AguaPotable: 0.0, km: 13.19, poblacion: 20590 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 8, m3: 57334.0, km: 7.22, poblacion: 4038, provincias: ['Huanuco'] },
    { tipo: 'Prevención', cantidad: 23, m3: 227090.0, km: 16.43, poblacion: 12288, provincias: ['Ambo', 'Huanuco', 'Leoncio Prado', 'Marañon', 'Puerto Inca'] },
    { tipo: 'Urgente atención', cantidad: 3, m3: 3625.0, km: 3.61, poblacion: 9900, provincias: ['Ambo', 'Leoncio Prado', 'Puerto Inca'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 34, m3: 288049.0, m3AguaPotable: 0.0, km: 27.26, poblacion: 26226 },

  enEjecucion: [
    { provincia: 'Dos De Mayo', distrito: 'La Union', tipo: 'Prevención', descripcion: ' LIMPIEZA, DESCOLMATACIóN, ENCAUZAMIENTO Y CONFORMACION DE DIQUES EN AMBAS MARGENES DEL RIO CHACAMAYO, ENTRE EL KM 00+000 Y EL KM 00+330, SECTOR URBANO, DISTRITO DE LA UNION, PROVINCIA DE DOS DE MAYO, DEPARTAMENTO DE HUáNUCO       ', inicio: '04/12/2026', fin: '18/12/2026', volAcum: 5429.0, kmAcum: 0.31, poblacion: 150, poblacionSinDuplicar: 150 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
  ],
  programadasTotal: { cantidad: 0, metaVol: 0, metaKm: 0, poblacion: 0 },

  programadasDetalle: [
  ],

  puntosCriticos: [
  ],

  conveniosCount: 2,
  conveniosVigentes: [
    { entidad: 'Gobierno Regional', detail: 'hasta 24/02/2027' },
    { entidad: 'Municipalidad Provincial Huanuco', detail: 'hasta 19/08/2027' },
  ],

  flota: [
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGL-984'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 1, marca: 'Caterpillar', codigos: ['JLX00245'], estado: 'inoperativo' },
    { tipo: 'Cargador frontal', cantidad: 1, marca: 'Caterpillar', codigos: ['JLX00821'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Caterpillar', codigos: ['TJT10096'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['810156'], estado: 'inoperativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['810397'], estado: 'operativo' },
    { tipo: 'Mini cargador', cantidad: 1, marca: 'Caterpillar', codigos: ['LMST05753'], estado: 'operativo' },
    { tipo: 'Mini cargador', cantidad: 1, marca: 'John Deere', codigos: ['272094'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'RMB Sateci', codigos: ['EGO-412'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-104'], estado: 'operativo' },
    { tipo: 'Retroexcavadora', cantidad: 1, marca: 'John Deere', codigos: ['286758'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 1, marca: 'Komatsu', codigos: ['81478'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 2, marca: 'Mercedes Benz', codigos: ['EGV-841', 'EGV-798'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 5, marca: 'Scania', codigos: ['EGN-536', 'EGN-535', 'EGM-934', 'EGN-507', 'EGM-820'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 1, marca: 'Scania', codigos: ['EGM-776'], estado: 'inoperativo' },
  ],
  flotaTotal: 20,
}
