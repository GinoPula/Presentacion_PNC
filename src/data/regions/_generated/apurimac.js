// GENERADO AUTOMATICAMENTE por generar_todas_regiones.py -- no editar a mano.
// Este archivo se sobreescribe completo en cada corrida del pipeline de datos.
export default {
  ejecutadasPorTipo: [
    { tipo: 'Emergencia', cantidad: 6, m3: 23970.0, km: 1.93, poblacion: 2120, provincias: ['Abancay', 'Andahuaylas', 'Aymaraes'] },
    { tipo: 'Prevención', cantidad: 19, m3: 140333.12, km: 24.12, poblacion: 10330, provincias: ['Abancay', 'Andahuaylas', 'Antabamba', 'Aymaraes'] },
  ],
  ejecutadasTotal: { cantidad: 25, m3: 164303.12, m3AguaPotable: 0.0, km: 26.05, poblacion: 12450 },

  anioAnterior: '2025',
  ejecutadasPorTipoAnioAnterior: [
    { tipo: 'Emergencia', cantidad: 7, m3: 92354.0, km: 3.9, poblacion: 2195, provincias: ['Abancay', 'Aymaraes'] },
    { tipo: 'Prevención', cantidad: 13, m3: 133101.66, km: 10.84, poblacion: 9983, provincias: ['Abancay', 'Andahuaylas', 'Aymaraes'] },
    { tipo: 'Urgente atención', cantidad: 6, m3: 14615.76, km: 3.39, poblacion: 5220, provincias: ['Abancay', 'Aymaraes'] },
  ],
  ejecutadasTotalAnioAnterior: { cantidad: 26, m3: 240071.42, m3AguaPotable: 0.0, km: 18.12, poblacion: 17398 },

  enEjecucion: [
    { provincia: 'Andahuaylas', distrito: 'San Jeronimo', tipo: 'Prevención', descripcion: '  LIMPIEZA Y DESCOLMATACIÓN DEL CAUCE DEL RIO CHUMBAO DEL KILOMETRO 2+650 AL KM 5+240 (PUENTE CATATAY – PUENTE MERCADO DE PAPAS) DISTRITO SAN JERÓNIMO, PROVINCIA DE ANDAHUAYLAS, DEPARTAMENTO APURÍMAC-00          ', inicio: '11/12/2026', fin: '30/12/2026', volAcum: 6860.0, kmAcum: 2.35, poblacion: 1250, poblacionSinDuplicar: 1250 },
  ],

  programadasCols: ['provincia', 'distrito'],
  programadas: [
  ],
  programadasTotal: { cantidad: 0, metaVol: 0, metaKm: 0, poblacion: 0 },

  programadasDetalle: [
  ],

  puntosCriticos: [
  ],

  conveniosCount: 11,
  conveniosVigentes: [
    { entidad: 'Gobierno Regional', detail: '1 convenio vigente' },
    { entidad: 'Municipalidad Provincial', detail: '1 convenio vigente' },
    { entidad: 'Municipalidad Distrital', detail: '9 convenios vigentes' },
  ],

  flota: [
    { tipo: 'Camioneta', cantidad: 1, marca: 'Mitsubishi', codigos: ['EGR-087'], estado: 'operativo' },
    { tipo: 'Cargador frontal', cantidad: 3, marca: 'Caterpillar', codigos: ['JLX00277', 'JLX00247', 'JLX00832'], estado: 'operativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'John Deere', codigos: ['810370'], estado: 'inoperativo' },
    { tipo: 'Excavadora hidráulica', cantidad: 1, marca: 'Komatsu', codigos: ['85423'], estado: 'operativo' },
    { tipo: 'Plataforma (cama baja)', cantidad: 1, marca: 'Industria Firme', codigos: ['EAK-048'], estado: 'operativo' },
    { tipo: 'Remolcador', cantidad: 1, marca: 'Mercedes Benz', codigos: ['EGV-851'], estado: 'operativo' },
    { tipo: 'Retroexcavadora', cantidad: 1, marca: 'John Deere', codigos: ['286608'], estado: 'operativo' },
    { tipo: 'Tractor sobre oruga', cantidad: 2, marca: 'Komatsu', codigos: ['81442', '82538'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 3, marca: 'Mercedes Benz', codigos: ['EGV-792', 'EGV-803', 'EGV-778'], estado: 'operativo' },
    { tipo: 'Volquete', cantidad: 5, marca: 'Scania', codigos: ['EGM-828', 'EGM-780', 'EGM-781', 'EGM-872', 'EGM-777'], estado: 'operativo' },
  ],
  flotaTotal: 19,
}
