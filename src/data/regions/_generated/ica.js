// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
  ],
  ejecutadasTotal: { cantidad: 0, m3: 0, m3AguaPotable: 0, km: 0, poblacion: 0 },

  anioAnterior: '2026',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 12, m3: 135870.04, km: 4.56, poblacion: 21462, provincias: ['Ica', 'Nasca', 'Pisco'] },
    { tipo: 'Prevención', cantidad: 15, m3: 107916.58, km: 4.81, poblacion: 14040, provincias: ['Ica', 'Nasca'] },
    { tipo: 'Urgente atención', cantidad: 6, m3: 4110.0, km: null, poblacion: 4500, provincias: ['Palpa'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 33, m3: 247896.62, m3AguaPotable: 4110.0, km: 9.38, poblacion: 40002 },

  enEjecucion: [
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
  ],
  programadasTotal: { cantidad: 0, metaVol: 0, metaKm: 0, poblacion: 0 },

  programadasDetalle: [
  ],

  puntosCriticos: [
  ],

  conveniosCount: 3,
  conveniosVigentes: [
    { entidad: 'Municipalidad Provincial Palpa', detail: 'hasta 26/05/2027' },
    { entidad: 'Municipalidad Distrital San Jose De Los Molinos', detail: 'vence 01/02/2027 (a un mes de caducar)' },
    { entidad: 'Municipalidad Distrital Santiago', detail: 'hasta 11/02/2027' },
  ],

  flota: [
    { tipo: 'Camión cisterna de agua', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGN-013'], estado: 'operativo' },
    { tipo: 'Camión cisterna de combustible', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGM-939'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGL-967'], estado: 'operativo' },
    { tipo: 'Camioneta', cantidad: 1, marca: 'Toyota', codigos: ['EAJ-734'], estado: 'inoperativo' },
    { tipo: 'Cargador frontal', cantidad: 1, marca: 'John Deere', codigos: ['D001595'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['D523572'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Komatsu', codigos: ['85404'], estado: 'inoperativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'Industria Firme', codigos: ['EAJ-545'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EAJ-543'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 3, marca: 'Komatsu', codigos: ['82542', '81386', '81436'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 3, marca: 'Scania', codigos: ['EGM-925', 'EGM-829', 'EGM-823'], estado: 'operativo' },
  ],
  flotaTotal: 15,
}
