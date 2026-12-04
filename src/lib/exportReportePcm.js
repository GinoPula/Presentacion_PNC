// Exportación del Reporte PCM (FEN): Excel (una sola hoja: resumen arriba + detalle abajo) y PDF.
// 04/12/2026, a pedido de Franco. Datos: src/data/reportePcm.json (lo escribe el pipeline).
import ExcelJS from 'exceljs'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const fmt2 = (n) => Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const fmt0 = (n) => Number(n || 0).toLocaleString('es-PE', { maximumFractionDigits: 0 })

export function resumenPorDepto(items) {
  const orden = []
  const map = new Map()
  for (const it of items) {
    if (!map.has(it.depto)) {
      map.set(it.depto, { depto: it.depto, label: it.deptoLabel, emergencia: 0, prevencion: 0, total: 0, km: 0, vol: 0, pob: 0 })
      orden.push(it.depto)
    }
    const r = map.get(it.depto)
    r.total += 1
    if (it.tipo === 'EMERGENCIA') r.emergencia += 1
    if (it.tipo === 'PREVENCIÓN') r.prevencion += 1
    r.km += it.kmAcum || 0
    r.vol += it.volAcum || 0
    r.pob += it.pob || 0
  }
  return orden.map((d) => map.get(d))
}

export function totales(items) {
  return items.reduce(
    (a, it) => ({ n: a.n + 1, km: a.km + (it.kmAcum || 0), vol: a.vol + (it.volAcum || 0), pob: a.pob + (it.pob || 0) }),
    { n: 0, km: 0, vol: 0, pob: 0 },
  )
}

function descargar(blob, nombre) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nombre
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

function sello(meta) {
  const [d, m, y] = (meta.fechaCorte || '').split('/')
  return y ? `${y}${m}${d}` : 'reporte'
}

export async function exportarReportePcmExcel(items, meta, scopeLabel) {
  const wb = new ExcelJS.Workbook()
  const ws = wb.addWorksheet('Reporte FEN', { views: [{ showGridLines: false }] })
  const AZUL = 'FF1D2433'
  const head = (cell) => {
    cell.font = { name: 'Arial', bold: true, size: 10, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: AZUL } }
    cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
  }
  ws.getCell('A1').value = `Reporte FEN para PCM – Intervenciones en ejecución al ${meta.fechaCorte}`
  ws.getCell('A1').font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FFE3262E' } }
  ws.getCell('A2').value = `Programa Nuestras Ciudades – Maquinarias, MVCS. Fuente: MAIN (producción). Corte: ${meta.fechaCorte} ${meta.horaCorte}.${scopeLabel ? ` Alcance: ${scopeLabel}.` : ''}`
  ws.getCell('A3').value = `Filtros: Tipo de intervención = ${meta.filtros.tipo} · Estado = ${meta.filtros.estado} · Actividad = ${meta.filtros.actividad}. Km y m³ acumulados; población beneficiada sin duplicar.`
  ;['A2', 'A3'].forEach((c) => (ws.getCell(c).font = { name: 'Arial', size: 10, color: { argb: 'FF566074' } }))

  const widths = [5, 14, 16, 20, 22, 14, 14, 12, 13, 17, 80]
  widths.forEach((w, i) => (ws.getColumn(i + 1).width = w))

  ws.getCell('A5').value = 'Resumen por departamento'
  ws.getCell('A5').font = { name: 'Arial', bold: true, size: 11 }
  const rs = resumenPorDepto(items)
  const hdR = { 2: 'Departamento', 3: 'Emergencia (n°)', 4: 'Prevención (n°)', 5: 'Total intervenciones', 8: 'Km acumulado', 9: 'm³ acumulado', 10: 'Población beneficiada' }
  Object.entries(hdR).forEach(([c, t]) => { ws.getCell(6, Number(c)).value = t; head(ws.getCell(6, Number(c))) })
  ws.getRow(6).height = 32
  let r = 7
  for (const x of rs) {
    ws.getCell(r, 2).value = x.label
    ws.getCell(r, 3).value = x.emergencia
    ws.getCell(r, 4).value = x.prevencion
    ws.getCell(r, 5).value = x.total
    ws.getCell(r, 8).value = Number(x.km.toFixed(3))
    ws.getCell(r, 9).value = Number(x.vol.toFixed(2))
    ws.getCell(r, 10).value = x.pob
    ;[2, 3, 4, 5, 8, 9, 10].forEach((c) => (ws.getCell(r, c).font = { name: 'Arial', size: 10 }))
    ws.getCell(r, 8).numFmt = '#,##0.00'; ws.getCell(r, 9).numFmt = '#,##0.00'; ws.getCell(r, 10).numFmt = '#,##0'
    r += 1
  }
  const t = totales(items)
  ws.getCell(r, 2).value = 'TOTAL'
  ws.getCell(r, 3).value = rs.reduce((a, x) => a + x.emergencia, 0)
  ws.getCell(r, 4).value = rs.reduce((a, x) => a + x.prevencion, 0)
  ws.getCell(r, 5).value = t.n
  ws.getCell(r, 8).value = Number(t.km.toFixed(3)); ws.getCell(r, 8).numFmt = '#,##0.00'
  ws.getCell(r, 9).value = Number(t.vol.toFixed(2)); ws.getCell(r, 9).numFmt = '#,##0.00'
  ws.getCell(r, 10).value = t.pob; ws.getCell(r, 10).numFmt = '#,##0'
  ;[2, 3, 4, 5, 8, 9, 10].forEach((c) => {
    ws.getCell(r, c).font = { name: 'Arial', bold: true, size: 10 }
    ws.getCell(r, c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F3F7' } }
  })

  r += 3
  ws.getCell(r - 1, 1).value = 'Detalle de intervenciones'
  ws.getCell(r - 1, 1).font = { name: 'Arial', bold: true, size: 11 }
  const cols = ['N°', 'Departamento', 'Provincia', 'Distrito', 'Ficha técnica', 'Tipo', 'Estado', 'Km acumulado', 'm³ acumulado', 'Población beneficiada (sin duplicar)', 'Descripción de la intervención']
  cols.forEach((c, i) => { ws.getCell(r, i + 1).value = c; head(ws.getCell(r, i + 1)) })
  ws.getRow(r).height = 34
  const headerRow = r
  items.forEach((it, i) => {
    r += 1
    const vals = [i + 1, it.deptoLabel, it.provincia, it.distrito, it.ficha, it.tipo.charAt(0) + it.tipo.slice(1).toLowerCase(), 'En ejecución', it.kmAcum, it.volAcum, it.pob, it.descripcion]
    vals.forEach((v, j) => {
      const c = ws.getCell(r, j + 1)
      c.value = v
      c.font = { name: 'Arial', size: 10 }
      c.alignment = { vertical: 'top', wrapText: j === 10 }
      c.border = { bottom: { style: 'thin', color: { argb: 'FFD9DEE7' } } }
    })
    ws.getCell(r, 8).numFmt = '#,##0.00'; ws.getCell(r, 9).numFmt = '#,##0.00'; ws.getCell(r, 10).numFmt = '#,##0'
    ws.getCell(r, 7).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFE3262E' } }
  })
  r += 1
  ws.getCell(r, 2).value = 'TOTAL'
  ws.getCell(r, 1).value = t.n
  ws.getCell(r, 8).value = Number(t.km.toFixed(3)); ws.getCell(r, 8).numFmt = '#,##0.00'
  ws.getCell(r, 9).value = Number(t.vol.toFixed(2)); ws.getCell(r, 9).numFmt = '#,##0.00'
  ws.getCell(r, 10).value = t.pob; ws.getCell(r, 10).numFmt = '#,##0'
  for (let j = 1; j <= 11; j += 1) {
    ws.getCell(r, j).font = { name: 'Arial', bold: true, size: 10 }
    ws.getCell(r, j).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F3F7' } }
  }
  ws.autoFilter = { from: { row: headerRow, column: 1 }, to: { row: headerRow + items.length, column: 11 } }
  ws.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 }

  const buf = await wb.xlsx.writeBuffer()
  descargar(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `Reporte_FEN_PCM_${sello(meta)}.xlsx`)
}

export function exportarReportePcmPdf(items, meta, scopeLabel) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' })
  const W = doc.internal.pageSize.getWidth()
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.setTextColor(224, 41, 61)
  doc.text(`Reporte FEN para PCM – Intervenciones en ejecución al ${meta.fechaCorte}`, 36, 38)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(90, 100, 121)
  doc.text(`Programa Nuestras Ciudades – Maquinarias, MVCS · Fuente: MAIN · Corte ${meta.fechaCorte} ${meta.horaCorte}${scopeLabel ? ` · ${scopeLabel}` : ''}`, 36, 54)
  doc.text(`Tipo: ${meta.filtros.tipo} · Estado: ${meta.filtros.estado} · Actividad: ${meta.filtros.actividad} · Población beneficiada sin duplicar`, 36, 67, { maxWidth: W - 72 })

  const rs = resumenPorDepto(items)
  const t = totales(items)
  autoTable(doc, {
    startY: 78,
    head: [['Departamento', 'Emergencia', 'Prevención', 'Total', 'Km acum.', 'm³ acum.', 'Población benef.']],
    body: [
      ...rs.map((x) => [x.label, x.emergencia, x.prevencion, x.total, fmt2(x.km), fmt0(x.vol), fmt0(x.pob)]),
      ['TOTAL', rs.reduce((a, x) => a + x.emergencia, 0), rs.reduce((a, x) => a + x.prevencion, 0), t.n, fmt2(t.km), fmt0(t.vol), fmt0(t.pob)],
    ],
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [29, 36, 51] },
    margin: { left: 36, right: 36 },
    tableWidth: 460,
    didParseCell: (d) => { if (d.row.index === rs.length && d.section === 'body') d.cell.styles.fontStyle = 'bold' },
  })
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 14,
    head: [['N°', 'Departamento', 'Provincia / Distrito', 'Ficha', 'Tipo', 'Estado', 'Km acum.', 'm³ acum.', 'Pob. benef.', 'Descripción']],
    body: items.map((it, i) => [i + 1, it.deptoLabel, `${it.provincia} / ${it.distrito}`, it.ficha, it.tipo, 'En ejecución', fmt2(it.kmAcum), fmt0(it.volAcum), fmt0(it.pob), it.descripcion]),
    styles: { fontSize: 7, cellPadding: 2.5, valign: 'top' },
    headStyles: { fillColor: [29, 36, 51] },
    columnStyles: { 0: { cellWidth: 20 }, 3: { cellWidth: 70 }, 6: { halign: 'right' }, 7: { halign: 'right' }, 8: { halign: 'right' }, 9: { cellWidth: 230 } },
    margin: { left: 36, right: 36 },
  })
  doc.save(`Reporte_FEN_PCM_${sello(meta)}.pdf`)
}
