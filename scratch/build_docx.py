import os
import re
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

# --- Color Constants (BPJS Corporate Identity) ---
COLOR_NAVY = RGBColor(0, 51, 102)        # #003366
COLOR_BLUE = RGBColor(0, 120, 200)       # #0078C8
COLOR_GREEN = RGBColor(0, 158, 127)      # #009E7F
COLOR_DARK = RGBColor(30, 41, 59)        # #1E293B
COLOR_MUTED = RGBColor(100, 116, 139)    # #64748B
COLOR_WHITE = RGBColor(255, 255, 255)    # #FFFFFF

HEX_NAVY = "003366"
HEX_BLUE = "0078C8"
HEX_GREEN = "009E7F"
HEX_LIGHT_BG = "F8FAFC"
HEX_CALLOUT_BG = "F0FDF4"
HEX_BORDER = "CBD5E1"
HEX_GREEN_BORDER = "009E7F"

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Set inner padding for table cell in twentieths of a point (dxa)."""
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}>'
                      f'<w:top w:w="{top}" w:type="dxa"/>'
                      f'<w:bottom w:w="{bottom}" w:type="dxa"/>'
                      f'<w:left w:w="{left}" w:type="dxa"/>'
                      f'<w:right w:w="{right}" w:type="dxa"/>'
                      f'</w:tcMar>')
    tcPr.append(tcMar)

def set_cell_shading(cell, hex_color):
    """Set background color of a cell."""
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_cell_border(cell, **kwargs):
    """Set borders for a cell (top, bottom, left, right). kwargs values: dict(sz=4, val='single', color='CBD5E1')"""
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = parse_xml(f'<w:tcBorders {nsdecls("w")}/>')
    for edge in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        edge_data = kwargs.get(edge)
        if edge_data:
            tag = f'<w:{edge} {nsdecls("w")} w:val="{edge_data.get("val", "single")}" w:sz="{edge_data.get("sz", 4)}" w:space="0" w:color="{edge_data.get("color", HEX_BORDER)}"/>'
            tcBorders.append(parse_xml(tag))
        else:
            tag = f'<w:{edge} {nsdecls("w")} w:val="none"/>'
            tcBorders.append(parse_xml(tag))
    tcPr.append(tcBorders)

def parse_runs(text):
    """Tokenize markdown inline formatting: bold, italic, bold-italic, code."""
    pattern = r'(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)'
    tokens = re.split(pattern, text)
    runs = []
    for token in tokens:
        if not token:
            continue
        if token.startswith('***') and token.endswith('***'):
            runs.append({'text': token[3:-3], 'bold': True, 'italic': True, 'code': False})
        elif token.startswith('**') and token.endswith('**'):
            runs.append({'text': token[2:-2], 'bold': True, 'italic': False, 'code': False})
        elif token.startswith('*') and token.endswith('*'):
            runs.append({'text': token[1:-1], 'bold': False, 'italic': True, 'code': False})
        elif token.startswith('`') and token.endswith('`'):
            runs.append({'text': token[1:-1], 'bold': False, 'italic': False, 'code': True})
        else:
            runs.append({'text': token, 'bold': False, 'italic': False, 'code': False})
    return runs

def add_styled_paragraph(doc, text, p_type='body', space_before=0, space_after=4, bullet=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.18

    if bullet:
        p.paragraph_format.left_indent = Inches(0.25)

    tokens = parse_runs(text)
    for t in tokens:
        run = p.add_run(t['text'])
        run.bold = t['bold']
        run.italic = t['italic']
        run.font.name = 'Arial'

        if t['code']:
            run.font.name = 'Courier New'
            run.font.size = Pt(9.5)
            run.font.color.rgb = RGBColor(16, 149, 115)
        elif p_type == 'body':
            run.font.size = Pt(10.5)
            run.font.color.rgb = COLOR_DARK
        elif p_type == 'bullet':
            run.font.size = Pt(10)
            run.font.color.rgb = COLOR_DARK

    return p

def create_document_base():
    doc = docx.Document()
    for section in doc.sections:
        section.top_margin = Inches(1)
        section.bottom_margin = Inches(1)
        section.left_margin = Inches(1)
        section.right_margin = Inches(1)
        section.header_distance = Inches(0.5)
        section.footer_distance = Inches(0.5)

        # Header
        header = section.header
        hp = header.paragraphs[0]
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        hrun = hp.add_run("BPJS Kesehatan | Standard UI/UX Web Design System")
        hrun.font.name = "Arial"
        hrun.font.size = Pt(8.5)
        hrun.font.color.rgb = COLOR_MUTED

        # Footer
        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.LEFT
        frun = fp.add_run("KLASIFIKASI: DOKUMEN INTERNAL TERBATAS / RAHASIA   |   Badan Penyelenggara Jaminan Sosial Kesehatan")
        frun.font.name = "Arial"
        frun.font.size = Pt(8)
        frun.font.color.rgb = COLOR_MUTED

    return doc

def add_header_banner(doc, doc_title, doc_subtitle, doc_no, doc_type):
    # Logo & Company Brand Block
    logo_path = "docs/BPJS_Kesehatan2.png"
    if not os.path.exists(logo_path):
        logo_path = "apps/web/public/BPJS_Kesehatan_Wordmark.png"

    header_table = doc.add_table(rows=1, cols=2)
    header_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    header_table.autofit = False
    header_table.columns[0].width = Inches(3.5)
    header_table.columns[1].width = Inches(3.0)

    cell_logo = header_table.rows[0].cells[0]
    cell_badge = header_table.rows[0].cells[1]

    # Logo in left cell
    p_logo = cell_logo.paragraphs[0]
    p_logo.paragraph_format.space_after = Pt(2)
    if os.path.exists(logo_path):
        p_logo.add_run().add_picture(logo_path, width=Inches(2.2))
    else:
        run_txt = p_logo.add_run("BPJS Kesehatan")
        run_txt.bold = True
        run_txt.font.size = Pt(16)
        run_txt.font.color.rgb = COLOR_NAVY

    # Document Classification & Number in right cell
    p_badge = cell_badge.paragraphs[0]
    p_badge.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p_badge.paragraph_format.space_after = Pt(2)
    r_badge = p_badge.add_run(f"DOKUMEN RESMI TI\n{doc_no}\nVersi 1.0.0 (Final)")
    r_badge.font.name = "Arial"
    r_badge.font.size = Pt(8.5)
    r_badge.font.bold = True
    r_badge.font.color.rgb = COLOR_MUTED

    # Title spacing
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(8)
    p_div.paragraph_format.space_after = Pt(4)

    # Document Main Title
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(4)
    p_title.paragraph_format.space_after = Pt(2)
    r_title = p_title.add_run(doc_title)
    r_title.font.name = "Arial"
    r_title.font.size = Pt(20)
    r_title.bold = True
    r_title.font.color.rgb = COLOR_NAVY

    # Subtitle
    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(12)
    r_sub = p_sub.add_run(doc_subtitle)
    r_sub.font.name = "Arial"
    r_sub.font.size = Pt(12)
    r_sub.bold = True
    r_sub.font.color.rgb = COLOR_GREEN

    # Metadata Table Box
    meta_table = doc.add_table(rows=2, cols=3)
    meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_table.autofit = False
    col_widths = [Inches(2.2), Inches(2.2), Inches(2.1)]
    for row in meta_table.rows:
        for idx, width in enumerate(col_widths):
            row.cells[idx].width = width

    meta_items = [
        ("Satuan Kerja Pengusul:", "Kedeputian Bidang TI"),
        ("Tanggal Penerbitan:", "8 Oktober 2026"),
        ("Klasifikasi Keamanan:", "Internal Terbatas"),
        ("Jenis Dokumen:", doc_type),
        ("Status Pengesahan:", "Telah Diverifikasi"),
        ("Target Distribusi:", "Tim TI, Vendor, & Desainer")
    ]

    for idx, (label, val) in enumerate(meta_items):
        r_idx = idx // 3
        c_idx = idx % 3
        cell = meta_table.rows[r_idx].cells[c_idx]
        set_cell_margins(cell, top=80, bottom=80, left=100, right=100)
        set_cell_shading(cell, HEX_LIGHT_BG)
        set_cell_border(cell,
                        top={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                        bottom={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                        left={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                        right={'sz': 4, 'val': 'single', 'color': HEX_BORDER})

        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.15
        
        r_lbl = p.add_run(label + "\n")
        r_lbl.font.name = "Arial"
        r_lbl.font.size = Pt(8)
        r_lbl.font.color.rgb = COLOR_MUTED

        r_val = p.add_run(val)
        r_val.font.name = "Arial"
        r_val.font.size = Pt(9.5)
        r_val.font.bold = True
        r_val.font.color.rgb = COLOR_DARK

    p_space = doc.add_paragraph()
    p_space.paragraph_format.space_before = Pt(6)
    p_space.paragraph_format.space_after = Pt(6)

def add_heading_1(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(13)
    run.bold = True
    run.font.color.rgb = COLOR_NAVY

    # Add subtle bottom line border via XML
    pPr = p._p.get_or_add_pPr()
    pbdr = parse_xml(f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="6" w:space="2" w:color="{HEX_NAVY}"/></w:pBdr>')
    pPr.append(pbdr)
    return p

def add_heading_2(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(11.5)
    run.bold = True
    run.font.color.rgb = COLOR_BLUE
    return p

def add_heading_3(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(10.5)
    run.bold = True
    run.font.color.rgb = COLOR_GREEN
    return p

def add_bullet_item(doc, text, level=0):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1.5)
    p.paragraph_format.space_after = Pt(2.5)
    p.paragraph_format.left_indent = Inches(0.25 * (level + 1))
    p.paragraph_format.line_spacing = 1.15

    # Bullet symbol
    symbol = "•  " if level == 0 else "–  "
    r_sym = p.add_run(symbol)
    r_sym.font.name = "Arial"
    r_sym.font.bold = True
    r_sym.font.color.rgb = COLOR_GREEN if level == 0 else COLOR_BLUE

    tokens = parse_runs(text)
    for t in tokens:
        run = p.add_run(t['text'])
        run.bold = t['bold']
        run.italic = t['italic']
        run.font.name = 'Arial'
        if t['code']:
            run.font.name = 'Courier New'
            run.font.size = Pt(9.5)
            run.font.color.rgb = RGBColor(16, 149, 115)
        else:
            run.font.size = Pt(10)
            run.font.color.rgb = COLOR_DARK
    return p

def add_numbered_item(doc, num_str, text, level=0):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.left_indent = Inches(0.3 * (level + 1))
    p.paragraph_format.line_spacing = 1.15

    r_num = p.add_run(num_str + "  ")
    r_num.font.name = "Arial"
    r_num.font.bold = True
    r_num.font.color.rgb = COLOR_NAVY

    tokens = parse_runs(text)
    for t in tokens:
        run = p.add_run(t['text'])
        run.bold = t['bold']
        run.italic = t['italic']
        run.font.name = 'Arial'
        if t['code']:
            run.font.name = 'Courier New'
            run.font.size = Pt(9.5)
            run.font.color.rgb = RGBColor(16, 149, 115)
        else:
            run.font.size = Pt(10)
            run.font.color.rgb = COLOR_DARK
    return p

def add_styled_table(doc, headers, rows):
    table = doc.add_table(rows=len(rows) + 1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    # Widths estimation
    total_width = 6.5
    if len(headers) == 2:
        col_widths = [Inches(1.8), Inches(4.7)]
    elif len(headers) == 3:
        col_widths = [Inches(1.5), Inches(2.5), Inches(2.5)]
    elif len(headers) == 4:
        col_widths = [Inches(1.3), Inches(1.8), Inches(1.7), Inches(1.7)]
    else:
        w_per_col = total_width / len(headers)
        col_widths = [Inches(w_per_col) for _ in headers]

    for r in table.rows:
        for idx, w in enumerate(col_widths):
            r.cells[idx].width = w

    # Header Row
    hdr_cells = table.rows[0].cells
    for idx, h_text in enumerate(headers):
        cell = hdr_cells[idx]
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        set_cell_shading(cell, HEX_NAVY)
        set_cell_border(cell,
                        top={'sz': 6, 'val': 'single', 'color': HEX_NAVY},
                        bottom={'sz': 12, 'val': 'single', 'color': HEX_GREEN},
                        left={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                        right={'sz': 4, 'val': 'single', 'color': HEX_BORDER})
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h_text)
        r.font.name = "Arial"
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = COLOR_WHITE

    # Data Rows
    for row_idx, data_row in enumerate(rows):
        row_cells = table.rows[row_idx + 1].cells
        bg_color = HEX_LIGHT_BG if row_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate(data_row):
            cell = row_cells[c_idx]
            set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
            set_cell_shading(cell, bg_color)
            set_cell_border(cell,
                            top={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                            bottom={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                            left={'sz': 4, 'val': 'single', 'color': HEX_BORDER},
                            right={'sz': 4, 'val': 'single', 'color': HEX_BORDER})
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
            
            tokens = parse_runs(val)
            for t in tokens:
                run = p.add_run(t['text'])
                run.bold = t['bold']
                run.italic = t['italic']
                run.font.name = "Arial"
                run.font.size = Pt(9.5)
                run.font.color.rgb = COLOR_DARK

    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_before = Pt(6)
    p_after.paragraph_format.space_after = Pt(4)

def convert_prd():
    prd_path = "docs/product_requirements_document_prd.md"
    out_path = "docs/product_requirements_document_prd.docx"

    with open(prd_path, "r", encoding="utf-8") as f:
        lines = [line.rstrip() for line in f]

    doc = create_document_base()
    add_header_banner(
        doc,
        doc_title="PRODUCT REQUIREMENTS DOCUMENT (PRD)",
        doc_subtitle="DESIGN SYSTEM & UI/UX WEB BPJS KESEHATAN",
        doc_no="BPJS-TI-PRD-2026-001",
        doc_type="Product Requirements Document"
    )

    in_table = False
    table_headers = []
    table_rows = []

    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Check table
        if stripped.startswith("|") and stripped.endswith("|"):
            cells = [c.strip() for c in stripped.split("|")[1:-1]]
            if not in_table:
                in_table = True
                table_headers = cells
                i += 1
                # Skip separator line
                if i < len(lines) and "---" in lines[i]:
                    i += 1
                continue
            else:
                table_rows.append(cells)
                i += 1
                continue
        else:
            if in_table:
                add_styled_table(doc, table_headers, table_rows)
                in_table = False
                table_headers = []
                table_rows = []

        if not stripped:
            i += 1
            continue

        if stripped.startswith("# ") or stripped.startswith("## "):
            # Handled in banner
            i += 1
            continue
        elif stripped == "---":
            # Section separator
            i += 1
            continue
        elif stripped.startswith("### "):
            add_heading_1(doc, stripped[4:].strip())
        elif stripped.startswith("#### "):
            add_heading_2(doc, stripped[5:].strip())
        elif stripped.startswith("##### "):
            add_heading_3(doc, stripped[6:].strip())
        elif stripped.startswith("* ") or stripped.startswith("- "):
            # Bullet point
            add_bullet_item(doc, stripped[2:].strip(), level=0)
        elif line.startswith("  * ") or line.startswith("  - "):
            add_bullet_item(doc, stripped[2:].strip(), level=1)
        elif line.startswith("    * ") or line.startswith("    - "):
            add_bullet_item(doc, stripped[2:].strip(), level=2)
        elif re.match(r'^\s*\d+\.\s+', line):
            # Numbered list
            m = re.match(r'^(\s*)(\d+\.)\s+(.*)$', line)
            indent_spaces = len(m.group(1))
            num_str = m.group(2)
            content = m.group(3)
            level = indent_spaces // 2
            add_numbered_item(doc, num_str, content, level=level)
        else:
            # Normal paragraph
            add_styled_paragraph(doc, stripped, p_type='body', space_before=2, space_after=4)

        i += 1

    if in_table:
        add_styled_table(doc, table_headers, table_rows)

    doc.save(out_path)
    print(f"Generated PRD docx at: {out_path}")

def convert_brd():
    brd_path = "docs/business_requirements_document_brd.md"
    out_path = "docs/business_requirements_document_brd.docx"

    with open(brd_path, "r", encoding="utf-8") as f:
        lines = [line.rstrip() for line in f]

    doc = create_document_base()
    add_header_banner(
        doc,
        doc_title="BUSINESS REQUIREMENTS DOCUMENT (BRD)",
        doc_subtitle="DESIGN SYSTEM & UI/UX WEB BPJS KESEHATAN",
        doc_no="BPJS-TI-BRD-2026-001",
        doc_type="Business Requirements Document"
    )

    in_table = False
    table_headers = []
    table_rows = []

    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Check table
        if stripped.startswith("|") and stripped.endswith("|"):
            cells = [c.strip() for c in stripped.split("|")[1:-1]]
            if not in_table:
                in_table = True
                table_headers = cells
                i += 1
                if i < len(lines) and "---" in lines[i]:
                    i += 1
                continue
            else:
                table_rows.append(cells)
                i += 1
                continue
        else:
            if in_table:
                add_styled_table(doc, table_headers, table_rows)
                in_table = False
                table_headers = []
                table_rows = []

        if not stripped:
            i += 1
            continue

        if stripped.startswith("# ") or stripped.startswith("## "):
            # Handled in banner
            i += 1
            continue
        elif stripped == "---":
            i += 1
            continue
        elif stripped.startswith("### "):
            add_heading_1(doc, stripped[4:].strip())
        elif stripped.startswith("#### "):
            add_heading_2(doc, stripped[5:].strip())
        elif stripped.startswith("##### "):
            add_heading_3(doc, stripped[6:].strip())
        elif stripped.startswith("* ") or stripped.startswith("- "):
            add_bullet_item(doc, stripped[2:].strip(), level=0)
        elif line.startswith("  * ") or line.startswith("  - "):
            add_bullet_item(doc, stripped[2:].strip(), level=1)
        elif line.startswith("    * ") or line.startswith("    - "):
            add_bullet_item(doc, stripped[2:].strip(), level=2)
        elif re.match(r'^\s*\d+\.\s+', line):
            m = re.match(r'^(\s*)(\d+\.)\s+(.*)$', line)
            indent_spaces = len(m.group(1))
            num_str = m.group(2)
            content = m.group(3)
            level = indent_spaces // 2
            add_numbered_item(doc, num_str, content, level=level)
        else:
            add_styled_paragraph(doc, stripped, p_type='body', space_before=2, space_after=4)

        i += 1

    if in_table:
        add_styled_table(doc, table_headers, table_rows)

    doc.save(out_path)
    print(f"Generated BRD docx at: {out_path}")

if __name__ == "__main__":
    convert_prd()
    convert_brd()
