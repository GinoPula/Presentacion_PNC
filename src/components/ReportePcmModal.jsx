// Reporte PCM (FEN) -- 04/12/2026, a pedido de Franco. Muestra las intervenciones EN EJECUCIÓN de las
// regiones FEN, tipo Emergencia y Prevención (todas las actividades), con ficha, estado, km y m³
// acumulados y población beneficiada sin duplicar. Datos: src/data/reportePcm.json (lo escribe el pipeline).
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineX, HiOutlineDownload, HiOutlineDocumentText, HiOutlineExclamationCircle, HiOutlineSearch, HiOutlineLockClosed, HiOutlineKey } from 'react-icons/hi'
import reportePcm from '../data/reportePcm.json'
import { exportarReportePcmExcel, exportarReportePcmPdf, resumenPorDepto, totales } from '../lib/exportReportePcm'

const TIPO_BADGE = {
  'PREVENCIÓN': 'border-series-1/30 bg-series-1/10 text-series-1',
  EMERGENCIA: 'border-brand/30 bg-brand/10 text-brand-soft',
}

const n2 = (v) => Number(v || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const n0 = (v) => Number(v || 0).toLocaleString('es-PE', { maximumFractionDigits: 0 })

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wide transition-colors ${
        active ? 'border-brand/40 bg-brand/15 text-brand-soft' : 'border-white/10 bg-white/[0.03] text-ink-mute hover:bg-white/[0.06] hover:text-ink-dim'
      }`}
    >
      {children}
    </button>
  )
}

function ReportePcmContenido({ open, onClose }) {
  const { meta, items: todos } = reportePcm
  const [q, setQ] = useState('')
  const [deptosSel, setDeptosSel] = useState([])
  const [descargando, setDescargando] = useState(false)

  const deptos = useMemo(() => resumenPorDepto(todos), [todos])

  const items = useMemo(() => {
    const t = q.trim().toLowerCase()
    return todos
      .filter((it) => deptosSel.length === 0 || deptosSel.includes(it.depto))
      .filter((it) => !t || `${it.descripcion} ${it.distrito} ${it.provincia} ${it.ficha}`.toLowerCase().includes(t))
      .map((it, i) => ({ ...it, n: i + 1 }))
  }, [todos, q, deptosSel])

  const resumen = useMemo(() => resumenPorDepto(items), [items])
  const tot = useMemo(() => totales(items), [items])
  const scopeLabel = deptosSel.length ? deptos.filter((d) => deptosSel.includes(d.depto)).map((d) => d.label).join(', ') : ''

  const toggleDepto = (d) => setDeptosSel((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]))

  async function handleExcel() {
    setDescargando(true)
    try {
      await exportarReportePcmExcel(items, meta, scopeLabel)
    } catch (err) {
      console.error('No se pudo exportar el Excel:', err)
      window.alert('No se pudo generar el Excel. Revisa la consola para más detalle.')
    } finally {
      setDescargando(false)
    }
  }

  function handlePdf() {
    try {
      exportarReportePcmPdf(items, meta, scopeLabel)
    } catch (err) {
      console.error('No se pudo exportar el PDF:', err)
      window.alert('No se pudo generar el PDF. Revisa la consola para más detalle.')
    }
  }

  if (!open) return null

  const kpis = [
    { label: 'Intervenciones en ejecución', value: n0(tot.n), color: 'text-ink' },
    { label: 'Km acumulados', value: n2(tot.km), color: 'text-series-1' },
    { label: 'm³ acumulados', value: n0(tot.vol), color: 'text-series-3' },
    { label: 'Población beneficiada', value: n0(tot.pob), color: 'text-amber' },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-surface-0 shadow-2xl"
        >
          <div className="border-b border-white/[0.06] bg-surface-1 px-6 py-6 sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-soft">
                  Programa Nuestras Ciudades — PNC Maquinarias
                </span>
                <h2 className="mt-4 text-balance font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Reporte FEN para <span className="text-brand-soft">PCM</span>
                </h2>
                <p className="mt-1.5 text-sm text-ink-dim">Intervenciones en ejecución en las regiones FEN</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right text-xs text-ink-mute">
                  <div>
                    Corte: <span className="font-tabular font-medium text-ink-dim">{meta.fechaCorte}</span>
                  </div>
                  <div>
                    <span className="font-tabular font-medium text-ink-dim">{meta.horaCorte} hrs</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink-dim transition-colors hover:bg-white/[0.08] hover:text-ink"
                >
                  <HiOutlineX size={18} />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] text-ink-dim">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <span className="text-ink-mute">Tipo de intervención:</span> {meta.filtros.tipo}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <span className="text-ink-mute">Estado:</span> {meta.filtros.estado}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <span className="text-ink-mute">Actividad:</span> {meta.filtros.actividad}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-surface-2/60 p-4">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                <HiOutlineSearch className="shrink-0 text-ink-mute" size={16} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Buscar por descripción, distrito, provincia o ficha…"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-mute focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Departamento:</span>
                {deptos.map((d) => (
                  <Chip key={d.depto} active={deptosSel.includes(d.depto)} onClick={() => toggleDepto(d.depto)}>
                    {d.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-xl border border-white/[0.06] bg-surface-2/60 px-4 py-3.5">
                  <div className={`font-tabular font-display text-2xl font-bold tracking-tight sm:text-3xl ${k.color}`}>{k.value}</div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-ink-mute">{k.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                onClick={handleExcel}
                disabled={descargando || items.length === 0}
                className="flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/15 px-3.5 py-2 text-[13px] font-medium text-brand-soft transition-colors hover:bg-brand/25 disabled:opacity-50"
              >
                <HiOutlineDownload size={15} />
                {descargando ? 'Generando…' : 'Descargar Excel'}
              </button>
              <button
                onClick={handlePdf}
                disabled={items.length === 0}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-ink-dim transition-colors hover:bg-white/[0.08] hover:text-ink disabled:opacity-50"
              >
                <HiOutlineDocumentText size={15} />
                Descargar PDF
              </button>
            </div>
            {meta.avisos?.length > 0 && (
              <p className="mt-3 text-[11.5px] text-amber">
                Aviso: {meta.avisos.length} avance(s) con fecha futura en MAIN no se suman a los acumulados.
              </p>
            )}
          </div>

          <div className="scroll-thin max-h-[55vh] overflow-auto px-2 sm:px-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
                <HiOutlineExclamationCircle size={28} className="text-ink-mute" />
                <p className="text-sm text-ink-dim">
                  {todos.length === 0
                    ? 'Aún no hay datos: el pipeline todavía no generó el reporte PCM.'
                    : 'No se encontraron intervenciones con los filtros actuales.'}
                </p>
              </div>
            ) : (
              <>
                <table className="mb-6 mt-4 w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wide text-ink-mute">
                      <th className="px-3 py-2">Departamento</th>
                      <th className="px-3 py-2 text-right">Emergencia</th>
                      <th className="px-3 py-2 text-right">Prevención</th>
                      <th className="px-3 py-2 text-right">Total</th>
                      <th className="px-3 py-2 text-right">Km acum.</th>
                      <th className="px-3 py-2 text-right">m³ acum.</th>
                      <th className="px-3 py-2 text-right">Pob. beneficiada</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resumen.map((r) => (
                      <tr key={r.depto} className="border-b border-white/[0.05] odd:bg-white/[0.015]">
                        <td className="px-3 py-2 font-medium text-ink">{r.label}</td>
                        <td className="px-3 py-2 text-right font-tabular text-ink-dim">{r.emergencia}</td>
                        <td className="px-3 py-2 text-right font-tabular text-ink-dim">{r.prevencion}</td>
                        <td className="px-3 py-2 text-right font-tabular font-semibold text-ink">{r.total}</td>
                        <td className="px-3 py-2 text-right font-tabular text-ink-dim">{n2(r.km)}</td>
                        <td className="px-3 py-2 text-right font-tabular text-ink-dim">{n0(r.vol)}</td>
                        <td className="px-3 py-2 text-right font-tabular text-ink-dim">{n0(r.pob)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <table className="w-full min-w-[980px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="sticky top-0 z-10 bg-surface-1">
                    <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wide text-ink-mute">
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">N°</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Departamento</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Provincia / Distrito</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Ficha</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Tipo</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Estado</th>
                      <th className="px-2.5 py-2 text-right sm:px-3 sm:py-3">Km acum.</th>
                      <th className="px-2.5 py-2 text-right sm:px-3 sm:py-3">m³ acum.</th>
                      <th className="px-2.5 py-2 text-right sm:px-3 sm:py-3">Pob. benef.</th>
                      <th className="px-2.5 py-2 sm:px-3 sm:py-3">Descripción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it) => (
                      <tr key={`${it.ficha}-${it.n}`} className="border-b border-white/[0.05] align-top odd:bg-white/[0.015]">
                        <td className="px-2.5 py-2 font-tabular text-ink-mute sm:px-3 sm:py-3">{it.n}</td>
                        <td className="px-2.5 py-2 font-medium text-ink sm:px-3 sm:py-3">{it.deptoLabel}</td>
                        <td className="px-2.5 py-2 text-ink-dim sm:px-3 sm:py-3">
                          {it.provincia} / {it.distrito}
                        </td>
                        <td className="whitespace-nowrap px-2.5 py-2 font-tabular text-xs text-ink-mute sm:px-3 sm:py-3">{it.ficha}</td>
                        <td className="px-2.5 py-2 sm:px-3 sm:py-3">
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${TIPO_BADGE[it.tipo] || 'border-white/10 bg-white/[0.06] text-ink-dim'}`}>
                            {it.tipo}
                          </span>
                        </td>
                        <td className="px-2.5 py-2 sm:px-3 sm:py-3">
                          <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-soft">
                            En ejecución
                          </span>
                        </td>
                        <td className="px-2.5 py-2 text-right font-tabular text-ink-dim sm:px-3 sm:py-3">{n2(it.kmAcum)}</td>
                        <td className="px-2.5 py-2 text-right font-tabular text-ink-dim sm:px-3 sm:py-3">{n0(it.volAcum)}</td>
                        <td className="px-2.5 py-2 text-right font-tabular text-ink-dim sm:px-3 sm:py-3">{n0(it.pob)}</td>
                        <td className="max-w-[340px] px-2.5 py-2 text-ink-dim sm:px-3 sm:py-3">{it.descripcion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>

          <div className="border-t border-white/[0.06] px-6 py-3 text-[11px] text-ink-mute sm:px-8">
            Fuente: {meta.fuente}. Población beneficiada sin duplicar (Cayma y San Juan de Lurigancho cuentan una sola vez la población repetida).
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ---------------------------------------------------------------------------
// Candado de acceso -- 04/12/2026, a pedido de Franco: el reporte solo lo ve el equipo interno para
// poder subsanar los avances antes de enviarlo a PCM. Es un candado de navegador (la clave se compara
// por hash SHA-256), NO seguridad real: el sitio es estático y alguien que revise el código fuente
// podría llegar a src/data/reportePcm.json. Sirve para que un visitante casual no lo vea.
//
// Para cambiar la clave, pega esto en la consola del navegador y copia el resultado en PASS_SHA256:
//   await crypto.subtle.digest('SHA-256', new TextEncoder().encode('clave-nueva'))
//     .then(b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''))
const PASS_SHA256 = 'cee05c8d7bf69c16e56f72ec3f680e24b187116a4536b34a0590d98d052b0297'
const SESSION_KEY = 'pnc_reporte_pcm_v1'

async function sha256Hex(text) {
  const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function sesionActiva() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function guardarSesion() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // sin sessionStorage (modo privado estricto): se pedirá la clave de nuevo, no es grave.
  }
}

function ClaveForm({ onSuccess, onClose }) {
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [verificando, setVerificando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (verificando) return
    setVerificando(true)
    setError('')
    try {
      if ((await sha256Hex(pass)) === PASS_SHA256) {
        guardarSesion()
        onSuccess()
      } else {
        setError('Clave incorrecta.')
      }
    } finally {
      setVerificando(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative mt-16 w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-surface-0 shadow-2xl"
        >
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink-dim transition-colors hover:bg-white/[0.08] hover:text-ink"
          >
            <HiOutlineX size={16} />
          </button>
          <div className="px-6 py-10 sm:px-10">
            <div className="mx-auto flex max-w-sm flex-col items-center text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink-dim">
                <HiOutlineLockClosed size={22} />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-ink">Acceso restringido</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">
                El Reporte PCM es de uso interno. Ingresa la clave para verlo.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 flex w-full flex-col gap-3 text-left">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 focus-within:border-brand/50">
                  <HiOutlineKey className="shrink-0 text-ink-mute" size={16} />
                  <input
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    autoFocus
                    autoComplete="current-password"
                    placeholder="Clave"
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute"
                  />
                </div>
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-critical/30 bg-critical/[0.08] px-3.5 py-2.5 text-xs text-[#ff8080]">
                    <HiOutlineExclamationCircle className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!pass || verificando}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dim disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {verificando ? 'Verificando…' : 'Entrar'}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function ReportePcmModal({ open, onClose }) {
  const [authed, setAuthed] = useState(sesionActiva)
  if (!open) return null
  if (!authed) return <ClaveForm onSuccess={() => setAuthed(true)} onClose={onClose} />
  return <ReportePcmContenido open={open} onClose={onClose} />
}
