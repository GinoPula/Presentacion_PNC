#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Reporte FEN para PCM -- v3, 04/12/2026, a pedido de Franco (urgente, antes de las 4:45 p. m.).

Qué reporta (filtros fijos acordados con Franco):
    Tipo de intervención : EMERGENCIA y PREVENCIÓN
    Estado               : EN EJECUCIÓN
    Actividad            : todas (ya no solo limpieza y descolmatación)
    Departamentos        : Piura, Tumbes, Lambayeque, La Libertad, Ica, Ancash, Arequipa y Lima

Por cada intervención: ficha, estado, km acumulado, m³ acumulado y población beneficiada SIN DUPLICAR
(misma regla del pipeline: Cayma y San Juan de Lurigancho cuentan una sola vez la población repetida).

Salidas:
    reportes_pcm/Reporte_FEN_PCM_AAAAMMDD.xlsx   UNA sola hoja: resumen por departamento arriba + detalle abajo
    reportes_pcm/Reporte_FEN_PCM_AAAAMMDD.txt    resumen corto para el correo / chat
    <repo>/src/data/reportePcm.json              datos del botón "Reporte PCM" del sitio (si existe src/data)

Uso (con la VPN de VIVIENDA conectada):
    python generar_reporte_pcm.py
    python generar_reporte_pcm.py --repo "C:\\ruta\\pnc-tumbes"     # a qué proyecto escribir el JSON del sitio
    python generar_reporte_pcm.py --fecha 03/12/2026

Además, generar_todas_regiones.py llama a generar_json() en cada corrida (misma conexión), así el sitio
se refresca solo junto con el resto de los datos.

Requiere: psycopg2-binary y openpyxl  (pip install psycopg2-binary openpyxl)
"""
import os
import re
import sys
import json
import argparse
from datetime import datetime, date

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar_todas_regiones as g  # noqa: E402  (importarlo no ejecuta nada: main() está protegido)

# Orden en que lo pide PCM (+ Lima).
DEPTOS_FEN = ["PIURA", "TUMBES", "LAMBAYEQUE", "LA LIBERTAD", "ICA", "ANCASH", "AREQUIPA", "LIMA"]
DEPTO_LABEL = {"PIURA": "Piura", "TUMBES": "Tumbes", "LAMBAYEQUE": "Lambayeque", "LA LIBERTAD": "La Libertad",
               "ICA": "Ica", "ANCASH": "Áncash", "AREQUIPA": "Arequipa", "LIMA": "Lima"}
TIPOS_PCM = ["EMERGENCIA", "PREVENCIÓN"]
FILTROS_TXT = {"tipo": "Emergencia y Prevención", "estado": "En ejecución", "actividad": "Todas"}

_AV = "pnc.fc_em_intervencion_avance"

SQL_DETALLE = f"""
    SELECT inte.id_intervencion, upper(inte.departamento) AS departamento,
           inte.provincia, inte.distrito, inte.tipo, inte.ficha_tec, inte.estado, inte.descripcion,
           (SELECT sum(av.avance_km)  FROM {_AV} av
             WHERE av.id_intervencion = inte.id_intervencion AND av.fecha::date <= %(dia)s) AS km_acum,
           (SELECT sum(av.avance_vol) FROM {_AV} av
             WHERE av.id_intervencion = inte.id_intervencion AND av.fecha::date <= %(dia)s) AS vol_acum,
           {g.SQL_POB_SD} AS pob
    FROM pnc.tb_em_intervencion inte{g.SQL_JOIN_POB_SD}
    WHERE inte.periodo = %(periodo)s
      AND upper(inte.departamento) = ANY(%(deptos)s)
      AND inte.estado = 'EN EJECUCIÓN'
      AND upper(inte.tipo) IN ('EMERGENCIA', 'PREVENCIÓN', 'PREVENCION')
    ORDER BY inte.departamento, inte.provincia, inte.distrito, inte.ficha_tec;
"""

# Avances con fecha posterior al día del reporte (error de digitación): no suman, solo se avisa por consola.
SQL_FECHAS_FUTURAS = f"""
    SELECT upper(inte.departamento) AS departamento, inte.ficha_tec,
           av.fecha::date AS fecha, av.fec_reg::date AS fec_reg
    FROM {_AV} av
    JOIN pnc.tb_em_intervencion inte ON inte.id_intervencion = av.id_intervencion
    WHERE inte.periodo = %(periodo)s AND upper(inte.departamento) = ANY(%(deptos)s)
      AND inte.estado = 'EN EJECUCIÓN' AND av.fecha::date > %(dia)s
    ORDER BY 1, 2, 3;
"""


def limpiar_ficha(f):
    """Solo para mostrar: quita 'FTI N°' / 'FT I N°', espacios internos y guiones largos."""
    f = g.clean_text(f).replace("–", "-").replace("—", "-")
    f = re.sub(r"(?i)^FT\s*I\s*N\s*°?\s*", "", f)
    return re.sub(r"\s+", "", f)


def consultar(cur, dia, periodo):
    params = {"dia": dia, "periodo": periodo, "deptos": DEPTOS_FEN}
    cur.execute(SQL_DETALLE, params)
    items = []
    for r in cur.fetchall():
        dep = g.clean_text(r["departamento"]).upper()
        tipo = g.clean_text(r.get("tipo")).upper().replace("PREVENCION", "PREVENCIÓN")
        items.append({
            "depto": dep, "deptoLabel": DEPTO_LABEL.get(dep, g.titlecase_es(dep)),
            "provincia": g.titlecase_es(g.clean_text(r.get("provincia"))),
            "distrito": g.titlecase_es(g.clean_text(r.get("distrito"))),
            "ficha": limpiar_ficha(r.get("ficha_tec")), "tipo": tipo,
            "estado": g.clean_text(r.get("estado")).upper(),
            "descripcion": g.clean_text(r.get("descripcion")),
            "kmAcum": round(g.num(r.get("km_acum"), 0.0), 3),
            "volAcum": round(g.num(r.get("vol_acum"), 0.0), 2),
            "pob": g.entero(r.get("pob"), 0),
        })
    items.sort(key=lambda x: (DEPTOS_FEN.index(x["depto"]) if x["depto"] in DEPTOS_FEN else 99,
                              x["provincia"], x["distrito"], x["ficha"]))
    for i, it in enumerate(items, 1):
        it["n"] = i
    futuras = []
    try:
        cur.execute(SQL_FECHAS_FUTURAS, params)
        futuras = [{"depto": g.clean_text(r["departamento"]).upper(), "ficha": limpiar_ficha(r["ficha_tec"]),
                    "fecha": r["fecha"], "fec_reg": r["fec_reg"]} for r in cur.fetchall()]
    except Exception as e:
        cur.connection.rollback()
        g.avisar(f"No se pudo revisar avances con fecha futura ({e.__class__.__name__}).")
    return items, futuras


def resumen(items):
    out = {}
    for d in DEPTOS_FEN:
        sub = [i for i in items if i["depto"] == d]
        out[d] = {"emergencia": sum(1 for i in sub if i["tipo"] == "EMERGENCIA"),
                  "prevencion": sum(1 for i in sub if i["tipo"] == "PREVENCIÓN"),
                  "total": len(sub), "km": round(sum(i["kmAcum"] for i in sub), 3),
                  "vol": round(sum(i["volAcum"] for i in sub), 2), "pob": sum(i["pob"] for i in sub)}
    return out


def generar_json(cur, repo, periodo, dia=None):
    """Escribe <repo>/src/data/reportePcm.json (lo lee el botón 'Reporte PCM' del sitio).
    Lo llama también generar_todas_regiones.main() en cada corrida automática."""
    dia = dia or date.today()
    items, futuras = consultar(cur, dia, periodo)
    ahora = datetime.now()
    out = {"meta": {"fuente": f"Consulta en vivo a MAIN (producción), periodo {periodo}",
                    "fechaCorte": ahora.strftime("%d/%m/%Y"), "horaCorte": ahora.strftime("%H:%M"),
                    "filtros": FILTROS_TXT,
                    "avisos": [f"{DEPTO_LABEL.get(f['depto'], f['depto'])} {f['ficha']}: avance con fecha futura "
                               f"{f['fecha']:%d/%m/%Y} (no se suma)" for f in futuras]},
           "items": items}
    destino = os.path.join(repo, "src", "data", "reportePcm.json")
    with open(destino, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"OK -- Reporte PCM: {len(items)} intervenciones -> {destino}")
    return destino, items, futuras


def escribir_excel(ruta, items, dia, ahora, periodo):
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter as L

    F = "Arial"
    wb = Workbook()
    ws = wb.active
    ws.title = "Reporte FEN"
    ws.sheet_view.showGridLines = False
    gris = Font(name=F, size=10, color="566074")
    ws["A1"] = f"Reporte FEN para PCM – Intervenciones en ejecución al {dia.strftime('%d/%m/%Y')}"
    ws["A1"].font = Font(name=F, size=14, bold=True, color="E3262E")
    ws["A2"] = (f"Programa Nuestras Ciudades – Maquinarias, MVCS. Fuente: MAIN (producción), periodo {periodo}. "
                f"Corte: {ahora.strftime('%d/%m/%Y %H:%M')}.")
    ws["A2"].font = gris
    ws["A3"] = (f"Filtros: Tipo de intervención = {FILTROS_TXT['tipo']} · Estado = {FILTROS_TXT['estado']} · "
                f"Actividad = {FILTROS_TXT['actividad']}. Km y m³ acumulados a la fecha; población beneficiada sin duplicar.")
    ws["A3"].font = gris

    COLS = ["N°", "Departamento", "Provincia", "Distrito", "Ficha técnica", "Tipo", "Estado", "Km acumulado",
            "m³ acumulado", "Población beneficiada (sin duplicar)", "Descripción de la intervención"]
    ANCHOS = [5, 14, 16, 20, 22, 14, 14, 12, 13, 17, 80]
    C = {n: i + 1 for i, n in enumerate(COLS)}
    fill_h = PatternFill("solid", fgColor="1D2433")
    bd = Border(bottom=Side(style="thin", color="D9DEE7"))

    def head(r, pares):
        for col, txt in pares:
            c = ws.cell(r, col, txt)
            c.font = Font(name=F, bold=True, color="FFFFFF", size=10)
            c.fill = fill_h
            c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

    nd = len(DEPTOS_FEN)
    rh = 6                       # encabezado del resumen
    D0 = rh + nd + 1 + 3         # encabezado del detalle
    ND = len(items)
    f1, fl = D0 + 1, D0 + max(ND, 1)

    def rng(nombre):
        return f"${L(C[nombre])}${f1}:${L(C[nombre])}${fl}"

    # ---- Resumen (fórmulas sobre el detalle, mismas columnas que el detalle) ----
    ws.cell(5, 1, "Resumen por departamento").font = Font(name=F, bold=True, size=11)
    head(rh, [(C["Departamento"], "Departamento"), (C["Provincia"], "Emergencia (n°)"), (C["Distrito"], "Prevención (n°)"),
              (C["Ficha técnica"], "Total intervenciones"), (C["Km acumulado"], "Km acumulado"),
              (C["m³ acumulado"], "m³ acumulado"), (C["Población beneficiada (sin duplicar)"], "Población beneficiada")])
    ws.row_dimensions[rh].height = 32
    dep = rng("Departamento")
    for k, d in enumerate(DEPTOS_FEN):
        r = rh + 1 + k
        b = f"B{r}"
        ws.cell(r, C["Departamento"], DEPTO_LABEL[d])
        ws.cell(r, C["Provincia"], f'=COUNTIFS({dep},{b},{rng("Tipo")},"Emergencia")')
        ws.cell(r, C["Distrito"], f'=COUNTIFS({dep},{b},{rng("Tipo")},"Prevención")')
        ws.cell(r, C["Ficha técnica"], f"=COUNTIFS({dep},{b})")
        ws.cell(r, C["Km acumulado"], f'=SUMIFS({rng("Km acumulado")},{dep},{b})')
        ws.cell(r, C["m³ acumulado"], f'=SUMIFS({rng("m³ acumulado")},{dep},{b})')
        ws.cell(r, C["Población beneficiada (sin duplicar)"], f'=SUMIFS({rng("Población beneficiada (sin duplicar)")},{dep},{b})')
        for j in (2, 3, 4, 5, 8, 9, 10):
            c = ws.cell(r, j)
            c.font = Font(name=F, size=10)
            c.border = bd
        ws.cell(r, 8).number_format = "#,##0.00"
        ws.cell(r, 9).number_format = "#,##0.00"
        ws.cell(r, 10).number_format = "#,##0"
    rt = rh + 1 + nd
    ws.cell(rt, 2, "TOTAL FEN")
    for j in (3, 4, 5, 8, 9, 10):
        ws.cell(rt, j, f"=SUM({L(j)}{rh + 1}:{L(j)}{rt - 1})")
    ws.cell(rt, 8).number_format = "#,##0.00"
    ws.cell(rt, 9).number_format = "#,##0.00"
    ws.cell(rt, 10).number_format = "#,##0"
    for j in (2, 3, 4, 5, 8, 9, 10):
        ws.cell(rt, j).font = Font(name=F, bold=True, size=10)
        ws.cell(rt, j).fill = PatternFill("solid", fgColor="F1F3F7")

    # ---- Detalle (misma hoja) ----
    ws.cell(D0 - 1, 1, "Detalle de intervenciones").font = Font(name=F, bold=True, size=11)
    head(D0, [(i + 1, n) for i, n in enumerate(COLS)])
    ws.row_dimensions[D0].height = 34
    for i, it in enumerate(items):
        r = D0 + 1 + i
        vals = {"N°": it["n"], "Departamento": it["deptoLabel"], "Provincia": it["provincia"], "Distrito": it["distrito"],
                "Ficha técnica": it["ficha"], "Tipo": it["tipo"].capitalize(), "Estado": it["estado"].capitalize(),
                "Km acumulado": it["kmAcum"], "m³ acumulado": it["volAcum"],
                "Población beneficiada (sin duplicar)": it["pob"], "Descripción de la intervención": it["descripcion"]}
        for nom, v in vals.items():
            c = ws.cell(r, C[nom], v)
            c.font = Font(name=F, size=10)
            c.border = bd
            c.alignment = Alignment(vertical="top", wrap_text=(nom == "Descripción de la intervención"))
        ws.cell(r, C["Km acumulado"]).number_format = "#,##0.00"
        ws.cell(r, C["m³ acumulado"]).number_format = "#,##0.00"
        ws.cell(r, C["Población beneficiada (sin duplicar)"]).number_format = "#,##0"
        ws.cell(r, C["Estado"]).font = Font(name=F, size=10, bold=True, color="E3262E")
    if not items:
        ws.cell(f1, 2, "Sin intervenciones que cumplan los filtros.").font = Font(name=F, size=10, italic=True)
    T = fl + 1
    ws.cell(T, C["Departamento"], "TOTAL")
    ws.cell(T, 1, f"=COUNTA({rng('Ficha técnica')})")
    for nom in ("Km acumulado", "m³ acumulado", "Población beneficiada (sin duplicar)"):
        c = ws.cell(T, C[nom], f"=SUM({L(C[nom])}{f1}:{L(C[nom])}{fl})")
        c.number_format = "#,##0.00" if nom != "Población beneficiada (sin duplicar)" else "#,##0"
    for j in range(1, len(COLS) + 1):
        ws.cell(T, j).font = Font(name=F, bold=True, size=10)
        ws.cell(T, j).fill = PatternFill("solid", fgColor="F1F3F7")

    for j, w in enumerate(ANCHOS, 1):
        ws.column_dimensions[L(j)].width = w
    ws.freeze_panes = None
    ws.auto_filter.ref = f"A{D0}:{L(len(COLS))}{fl}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    wb.save(ruta)


def escribir_txt(ruta, items, dia, ahora):
    res = resumen(items)
    L = [f"REPORTE FEN PARA PCM – {dia.strftime('%d/%m/%Y')} (corte {ahora.strftime('%H:%M')})",
         f"Intervenciones en ejecución · Tipo: {FILTROS_TXT['tipo']} · Actividad: {FILTROS_TXT['actividad']}", ""]
    tt = tk = tv = tp = 0
    for d in DEPTOS_FEN:
        r = res[d]
        tt += r["total"]; tk += r["km"]; tv += r["vol"]; tp += r["pob"]
        L.append(f"• {DEPTO_LABEL[d]}: {r['total']} {'intervención' if r['total'] == 1 else 'intervenciones'} "
                 f"({r['emergencia']} emergencia, {r['prevencion']} prevención) · {r['km']:.2f} km · "
                 f"{r['vol']:,.0f} m³ · {r['pob']:,} hab.")
    L += ["", f"TOTAL FEN: {tt} intervenciones en ejecución · {tk:.2f} km · {tv:,.0f} m³ acumulados · "
              f"{tp:,} habitantes beneficiados (sin duplicar)."]
    with open(ruta, "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")


def main():
    g.cargar_env_local()
    ap = argparse.ArgumentParser(description="Reporte FEN para PCM (Excel + texto + JSON del sitio), en vivo desde Producción.")
    ap.add_argument("--fecha", default=None, help="Día del reporte DD/MM/AAAA (por defecto, hoy).")
    ap.add_argument("--periodo", default=str(date.today().year), help="Periodo (texto), por defecto el año actual.")
    ap.add_argument("--repo", default=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")),
                    help="Carpeta del proyecto del sitio (para escribir src/data/reportePcm.json).")
    ap.add_argument("--salida", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "reportes_pcm"),
                    help="Carpeta donde dejar el Excel y el texto.")
    args = ap.parse_args()

    dia = datetime.strptime(args.fecha, "%d/%m/%Y").date() if args.fecha else date.today()
    ahora = datetime.now()
    os.makedirs(args.salida, exist_ok=True)

    host = g.pedir_dato("PGHOST", "Servidor (host) [S01pgeo001.vivienda.gob.pe]: ", default="S01pgeo001.vivienda.gob.pe")
    port = g.pedir_dato("PGPORT", "Puerto [5432]: ", default="5432")
    dbname = g.pedir_dato("PGDATABASE", "Base de datos: ")
    user = g.pedir_dato("PGUSER", "Usuario: ")
    password = g.pedir_dato("PGPASSWORD", "Contraseña (no se muestra): ", oculto=True)
    try:
        conn = g.psycopg2.connect(host=host, port=port, dbname=dbname, user=user, password=password, connect_timeout=10)
    except Exception as e:
        print(f"NO SE PUDO CONECTAR: {e}")
        sys.exit(1)
    conn.set_session(readonly=True, autocommit=True)  # solo lectura
    cur = conn.cursor(cursor_factory=g.psycopg2.extras.RealDictCursor)

    items, futuras = consultar(cur, dia, args.periodo)
    sello = dia.strftime("%Y%m%d")
    xlsx = os.path.join(args.salida, f"Reporte_FEN_PCM_{sello}.xlsx")
    txt = os.path.join(args.salida, f"Reporte_FEN_PCM_{sello}.txt")
    escribir_excel(xlsx, items, dia, ahora, args.periodo)
    escribir_txt(txt, items, dia, ahora)

    if os.path.isdir(os.path.join(args.repo, "src", "data")):
        generar_json(cur, args.repo, args.periodo, dia)
    else:
        print(f"[!] No encontré {os.path.join(args.repo, 'src', 'data')} -- no se escribió reportePcm.json (usa --repo).")

    res = resumen(items)
    print(f"\nOK -- {len(items)} intervenciones (Emergencia y Prevención, en ejecución)")
    print(f"  {'':<12} {'total':>5} {'emerg':>6} {'prev':>5}  {'km acum':>9} {'m³ acum':>12} {'pob. sin dup.':>14}")
    for d in DEPTOS_FEN:
        r = res[d]
        print(f"  {DEPTO_LABEL[d]:<12} {r['total']:>5} {r['emergencia']:>6} {r['prevencion']:>5}  {r['km']:>9.2f} {r['vol']:>12,.0f} {r['pob']:>14,}")
    print(f"\nExcel: {xlsx}\nTexto: {txt}")
    for fu in futuras:
        print(f"  [!] Avance con fecha futura: {DEPTO_LABEL.get(fu['depto'], fu['depto'])} {fu['ficha']} "
              f"fecha {fu['fecha']:%d/%m/%Y} (registrado {fu['fec_reg']:%d/%m/%Y}) -- no se suma; corregir en MAIN.")
    if g.INCIDENCIAS:
        print("\nAvisos:")
        for m in g.INCIDENCIAS:
            print(f"  - {m}")


if __name__ == "__main__":
    main()
