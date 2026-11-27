"""
Pixel-perfect image renderer for the official SVKM SBMP College Timetable.
Renders high-resolution (print-ready) PNG images matching the reference template.
"""

import os
from pathlib import Path
from typing import Any, Dict, List, Optional
from PIL import Image, ImageDraw, ImageFont

# Font paths
FONT_BOLD_PATH = "/System/Library/Fonts/Supplemental/Times New Roman Bold.ttf"
FONT_REG_PATH = "/System/Library/Fonts/Supplemental/Times New Roman.ttf"

if not os.path.exists(FONT_BOLD_PATH):
    FONT_BOLD_PATH = "/System/Library/Fonts/Times.ttc"
if not os.path.exists(FONT_REG_PATH):
    FONT_REG_PATH = "/System/Library/Fonts/Times.ttc"


def get_fonts():
    try:
        f_title = ImageFont.truetype(FONT_BOLD_PATH, 22)
        f_header_h1 = ImageFont.truetype(FONT_BOLD_PATH, 16)
        f_header_sub = ImageFont.truetype(FONT_BOLD_PATH, 13)
        f_header_reg = ImageFont.truetype(FONT_REG_PATH, 12)
        f_meta = ImageFont.truetype(FONT_BOLD_PATH, 13)
        f_meta_reg = ImageFont.truetype(FONT_REG_PATH, 13)
        f_table_head = ImageFont.truetype(FONT_BOLD_PATH, 13)
        f_cell_bold = ImageFont.truetype(FONT_BOLD_PATH, 12)
        f_cell_small = ImageFont.truetype(FONT_BOLD_PATH, 10.5)
        f_legend = ImageFont.truetype(FONT_REG_PATH, 11)
        f_legend_bold = ImageFont.truetype(FONT_BOLD_PATH, 11)
    except Exception:
        # Fallback to default PIL font
        default = ImageFont.load_default()
        return (default,) * 11

    return (
        f_title,
        f_header_h1,
        f_header_sub,
        f_header_reg,
        f_meta,
        f_meta_reg,
        f_table_head,
        f_cell_bold,
        f_cell_small,
        f_legend,
        f_legend_bold,
    )


def render_timetable_image(
    class_info: Dict[str, Any],
    grid: Dict[str, List[List[Dict[str, Any]]]],
    days: List[str],
    periods: List[Dict[str, Any]],
    output_path: Optional[str] = None,
) -> Image.Image:
    """
    Renders high-resolution timetable PNG matching SVKM template.
    """
    (
        f_title,
        f_header_h1,
        f_header_sub,
        f_header_reg,
        f_meta,
        f_meta_reg,
        f_table_head,
        f_cell_bold,
        f_cell_small,
        f_legend,
        f_legend_bold,
    ) = get_fonts()

    # Image canvas dimensions
    IMG_W = 1200
    MARGIN_X = 35
    TABLE_W = IMG_W - (2 * MARGIN_X)  # 1130 px

    # Calculate dynamic height based on legend entries
    subjects = class_info.get("subjects", [])
    legend_count = max(len(subjects), 6)
    LEGEND_ROW_H = 22
    TABLE_HEADER_H = 32
    PERIOD_ROW_H = 68
    TOTAL_PERIODS = len(periods)

    HEADER_BOX_H = 105
    META_ROW_H = 26
    META_TOTAL_H = META_ROW_H * 3  # 78px
    GRID_TOTAL_H = TABLE_HEADER_H + (PERIOD_ROW_H * TOTAL_PERIODS)
    LEGEND_TOTAL_H = legend_count * LEGEND_ROW_H

    IMG_H = 50 + HEADER_BOX_H + META_TOTAL_H + GRID_TOTAL_H + LEGEND_TOTAL_H + 40

    img = Image.new("RGB", (IMG_W, IMG_H), color=(255, 255, 255))
    draw = ImageDraw.Draw(img)

    # 1. Top Title
    title_text = "CLASS WISE TIME TABLE WITH TEACHER NAMES"
    title_bbox = draw.textbbox((0, 0), title_text, font=f_title)
    title_w = title_bbox[2] - title_bbox[0]
    draw.text(((IMG_W - title_w) // 2, 16), title_text, fill=(0, 0, 0), font=f_title)

    # 2. Institution Header Box
    head_y0 = 48
    head_y1 = head_y0 + HEADER_BOX_H
    draw.rectangle(
        [MARGIN_X, head_y0, MARGIN_X + TABLE_W, head_y1],
        outline=(0, 0, 0),
        width=1,
    )

    # Place logos
    logo_dir = Path(__file__).resolve().parent.parent / "static"
    svkm_logo_path = logo_dir / "svkm_logo.png"
    seal_logo_path = logo_dir / "college_seal.png"

    if svkm_logo_path.exists():
        try:
            s_logo = Image.open(svkm_logo_path).convert("RGBA")
            s_logo.thumbnail((90, 85))
            logo_y = head_y0 + (HEADER_BOX_H - s_logo.height) // 2
            img.paste(s_logo, (MARGIN_X + 20, logo_y), s_logo)
        except Exception:
            pass

    if seal_logo_path.exists():
        try:
            c_seal = Image.open(seal_logo_path).convert("RGBA")
            c_seal.thumbnail((115, 88))
            seal_y = head_y0 + (HEADER_BOX_H - c_seal.height) // 2
            img.paste(c_seal, (MARGIN_X + TABLE_W - c_seal.width - 20, seal_y), c_seal)
        except Exception:
            pass

    # Institution Text Lines
    lines = [
        ("SHRI VILE PARLE KELAVANI MANDAL'S", f_header_sub, 6),
        (
            "SHRI BHAGUBHAI MAFATLAL POLYTECHNIC AND COLLEGE OF ENGINEERING",
            f_header_h1,
            24,
        ),
        (
            "Autonomous GOVT. AIDED Polytechnic – Approved by AICTE",
            f_header_reg,
            47,
        ),
        (
            "Accredited Institute by National Board of Accreditation (NBA)",
            f_header_reg,
            64,
        ),
        ("(DTE Code : 3025)", f_header_sub, 82),
    ]

    for text, font, offset_y in lines:
        t_bbox = draw.textbbox((0, 0), text, font=font)
        t_w = t_bbox[2] - t_bbox[0]
        draw.text(
            ((IMG_W - t_w) // 2, head_y0 + offset_y),
            text,
            fill=(0, 0, 0),
            font=font,
        )

    # 3. Metadata Grid (3 Rows)
    meta_y0 = head_y1
    meta_y1 = meta_y0 + META_ROW_H
    meta_y2 = meta_y1 + META_ROW_H
    meta_y3 = meta_y2 + META_ROW_H

    # Outlines
    draw.rectangle(
        [MARGIN_X, meta_y0, MARGIN_X + TABLE_W, meta_y3],
        outline=(0, 0, 0),
        width=1,
    )
    draw.line([MARGIN_X, meta_y1, MARGIN_X + TABLE_W, meta_y1], fill=(0, 0, 0), width=1)
    draw.line([MARGIN_X, meta_y2, MARGIN_X + TABLE_W, meta_y2], fill=(0, 0, 0), width=1)

    # Row 1: Program left, w.e.f right
    prog_text = f"Program: {class_info.get('program_name', 'S.Y.B.Tech - Computer Science and Engineering')}"
    wef_text = f"{class_info.get('wef_date', 'w.e.f. 14/9/2026')}"
    if not wef_text.startswith("w.e.f"):
        wef_text = f"w.e.f. {wef_text}"

    split_x1 = MARGIN_X + TABLE_W - 220
    draw.line([split_x1, meta_y0, split_x1, meta_y1], fill=(0, 0, 0), width=1)
    draw.text((MARGIN_X + 10, meta_y0 + 5), prog_text, fill=(0, 0, 0), font=f_meta)
    draw.text((split_x1 + 10, meta_y0 + 5), wef_text, fill=(0, 0, 0), font=f_meta)

    # Row 2: Semester and Academic Year (plus Coordinator & Version if present)
    coord = class_info.get("coordinator", "").strip() if class_info.get("coordinator") else ""
    ver = class_info.get("version", "").strip() if class_info.get("version") else ""
    sem_text = f"Semester: {class_info.get('semester', 'III')}"
    ay_text = f"Academic Year: {class_info.get('academic_year', '2026 - 27')}"

    if coord or ver:
        col_w = TABLE_W / 5.0
        c_x1 = MARGIN_X + col_w * 1.5
        c_x2 = MARGIN_X + col_w * 2.8
        c_x3 = MARGIN_X + col_w * 3.8

        draw.line([c_x1, meta_y1, c_x1, meta_y2], fill=(0, 0, 0), width=1)
        draw.line([c_x2, meta_y1, c_x2, meta_y2], fill=(0, 0, 0), width=1)
        draw.line([c_x3, meta_y1, c_x3, meta_y2], fill=(0, 0, 0), width=1)

        coord_lbl = f"Class Coordinator: {coord}" if coord else ""
        ver_text = ver or ""

        draw.text((MARGIN_X + 10, meta_y1 + 5), coord_lbl, fill=(0, 0, 0), font=f_meta)
        draw.text((c_x1 + 15, meta_y1 + 5), sem_text, fill=(0, 0, 0), font=f_meta)
        draw.text((c_x2 + 20, meta_y1 + 5), ver_text, fill=(0, 0, 0), font=f_meta)
        draw.text((c_x3 + 15, meta_y1 + 5), ay_text, fill=(0, 0, 0), font=f_meta)
    else:
        mid_x = MARGIN_X + (TABLE_W / 2.0)
        draw.line([mid_x, meta_y1, mid_x, meta_y2], fill=(0, 0, 0), width=1)
        draw.text((MARGIN_X + 15, meta_y1 + 5), sem_text, fill=(0, 0, 0), font=f_meta)
        draw.text((mid_x + 15, meta_y1 + 5), ay_text, fill=(0, 0, 0), font=f_meta)

    # Row 3: Classroom: AS SHOWN (Centered bold)
    cr_text = f"Classroom: {class_info.get('classroom', 'AS SHOWN')}"
    cr_bbox = draw.textbbox((0, 0), cr_text, font=f_meta)
    cr_w = cr_bbox[2] - cr_bbox[0]
    draw.text(((IMG_W - cr_w) // 2, meta_y2 + 5), cr_text, fill=(0, 0, 0), font=f_meta)

    # 4. Main Timetable Grid
    grid_y0 = meta_y3

    # Column widths
    COL_PERIOD_W = 65
    COL_TIME_W = 115
    REMAINING_W = TABLE_W - COL_PERIOD_W - COL_TIME_W
    COL_DAY_W = REMAINING_W / float(len(days))  # 6 days -> ~158 px each

    col_x_offsets = [MARGIN_X, MARGIN_X + COL_PERIOD_W, MARGIN_X + COL_PERIOD_W + COL_TIME_W]
    for d_idx in range(len(days)):
        col_x_offsets.append(col_x_offsets[-1] + COL_DAY_W)

    # Header Row
    head_row_y1 = grid_y0 + TABLE_HEADER_H
    draw.rectangle([MARGIN_X, grid_y0, MARGIN_X + TABLE_W, head_row_y1], outline=(0, 0, 0), width=1)

    headers = ["Period", "Time"] + days
    for idx, (hx, hw) in enumerate(zip(col_x_offsets[:-1], [COL_PERIOD_W, COL_TIME_W] + [COL_DAY_W] * len(days))):
        draw.line([hx, grid_y0, hx, head_row_y1], fill=(0, 0, 0), width=1)
        h_text = headers[idx]
        tb = draw.textbbox((0, 0), h_text, font=f_table_head)
        tw = tb[2] - tb[0]
        th = tb[3] - tb[1]
        draw.text((hx + (hw - tw) / 2, grid_y0 + (TABLE_HEADER_H - th) / 2), h_text, fill=(0, 0, 0), font=f_table_head)

    # Period Rows 1 to 10
    cur_y = head_row_y1
    for p_idx, p_info in enumerate(periods):
        row_y0 = cur_y
        row_y1 = row_y0 + PERIOD_ROW_H

        draw.rectangle([MARGIN_X, row_y0, MARGIN_X + TABLE_W, row_y1], outline=(0, 0, 0), width=1)

        # Period Number
        p_num = str(p_info.get("period", p_idx + 1))
        tb = draw.textbbox((0, 0), p_num, font=f_table_head)
        draw.text(
            (col_x_offsets[0] + (COL_PERIOD_W - (tb[2] - tb[0])) / 2, row_y0 + (PERIOD_ROW_H - (tb[3] - tb[1])) / 2),
            p_num,
            fill=(0, 0, 0),
            font=f_table_head,
        )

        # Time String (can wrap: e.g. "8:00 to\n9:00")
        t_str = p_info.get("time", "")
        t_lines = t_str.split(" to ")
        if len(t_lines) == 2:
            l1, l2 = f"{t_lines[0]} to", t_lines[1]
        else:
            l1, l2 = t_str, ""

        t_y = row_y0 + (PERIOD_ROW_H - 30) / 2
        tb1 = draw.textbbox((0, 0), l1, font=f_meta_reg)
        draw.text((col_x_offsets[1] + (COL_TIME_W - (tb1[2] - tb1[0])) / 2, t_y), l1, fill=(0, 0, 0), font=f_meta_reg)
        if l2:
            tb2 = draw.textbbox((0, 0), l2, font=f_meta_reg)
            draw.text((col_x_offsets[1] + (COL_TIME_W - (tb2[2] - tb2[0])) / 2, t_y + 16), l2, fill=(0, 0, 0), font=f_meta_reg)

        # Day Columns
        for d_idx, day_name in enumerate(days):
            cell_x0 = col_x_offsets[2 + d_idx]
            cell_w = COL_DAY_W

            # Draw vertical line
            draw.line([cell_x0, row_y0, cell_x0, row_y1], fill=(0, 0, 0), width=1)

            # Get scheduled sessions for this cell
            entries = grid.get(day_name, [[]])[p_idx] if p_idx < len(grid.get(day_name, [])) else []

            if entries:
                is_break = any(
                    e.get("type") == "break" or e.get("subject_code") in ["RECESS", "BREAK"]
                    for e in entries
                )
                if is_break:
                    # Render centered BREAK / RECESS
                    b_txt1 = "RECESS"
                    b_txt2 = "(BREAK)"
                    tb1 = draw.textbbox((0, 0), b_txt1, font=f_cell_bold)
                    tb2 = draw.textbbox((0, 0), b_txt2, font=f_cell_small)
                    start_y = row_y0 + (PERIOD_ROW_H - 26) / 2
                    draw.text(
                        (cell_x0 + (cell_w - (tb1[2] - tb1[0])) / 2, start_y),
                        b_txt1,
                        fill=(140, 70, 0),
                        font=f_cell_bold,
                    )
                    draw.text(
                        (cell_x0 + (cell_w - (tb2[2] - tb2[0])) / 2, start_y + 14),
                        b_txt2,
                        fill=(140, 70, 0),
                        font=f_cell_small,
                    )
                elif len(entries) > 1:
                    # Parallel batch labs (e.g. CSE1 DSL and CSE2 OOPL)
                    lines = []
                    time_sub = entries[0].get("time_range", "")
                    for e in entries:
                        b_str = f" {e['batch']}" if e.get("batch") and e["batch"] != "ALL" else ""
                        rm_clean = e.get("room", "").split()[0]
                        lines.append(f"{e['faculty_initials']}{b_str} {e['subject_code']} ({rm_clean})")
                    if time_sub:
                        lines.append(time_sub)

                    start_text_y = row_y0 + (PERIOD_ROW_H - (len(lines) * 13)) / 2
                    for l_i, l_txt in enumerate(lines):
                        ltb = draw.textbbox((0, 0), l_txt, font=f_cell_small)
                        draw.text(
                            (cell_x0 + (cell_w - (ltb[2] - ltb[0])) / 2, start_text_y + (l_i * 13)),
                            l_txt,
                            fill=(0, 0, 0),
                            font=f_cell_small,
                        )
                else:
                    entry = entries[0]
                    if entry.get("type") == "lab":
                        # Multi-line Lab block
                        batch_str = f" {entry['batch']}" if entry.get("batch") and entry["batch"] != "ALL" else ""
                        line1 = f"{entry['faculty_initials']}{batch_str} {entry['subject_code']}"

                        room_str = entry.get("room", "")
                        # Split long lab room strings intelligently
                        if "ROBOTICS LAB" in room_str:
                            line2 = "ROBOTICS LAB"
                            line3 = "6TH FLOOR MPSTME"
                        elif "DEL" in room_str and "SECOND FLOOR" in room_str:
                            line2 = "DEL SECOND FLOOR"
                            line3 = "SBMP"
                        elif "DEL" in room_str and "2nd FLOOR" in room_str:
                            line2 = "DEL 2nd FLOOR"
                            line3 = "SBMP"
                        elif "IE-I" in room_str:
                            line2 = "IE-I 2nd FLOOR"
                            line3 = "SBMP"
                        elif "CC1" in room_str:
                            line2 = "CC1 / DSL"
                            line3 = ""
                        else:
                            line2 = room_str[:18]
                            line3 = room_str[18:36]

                        time_sub = entry.get("time_range", "")

                        lab_lines = [l for l in [line1, line2, line3, time_sub] if l]
                        start_text_y = row_y0 + (PERIOD_ROW_H - (len(lab_lines) * 14)) / 2

                        for l_i, l_txt in enumerate(lab_lines):
                            ltb = draw.textbbox((0, 0), l_txt, font=f_cell_small)
                            draw.text(
                                (cell_x0 + (cell_w - (ltb[2] - ltb[0])) / 2, start_text_y + (l_i * 14)),
                                l_txt,
                                fill=(0, 0, 0),
                                font=f_cell_small,
                            )
                    else:
                        # Theory cell (1-2 lines)
                        t_line1 = f"{entry['faculty_initials']} {entry['subject_code']}"
                        t_line2 = f"{entry.get('room', '')}"

                        # If fits in 1 line
                        one_line = f"{t_line1} {t_line2}"
                        ol_bbox = draw.textbbox((0, 0), one_line, font=f_cell_bold)
                        if ol_bbox[2] - ol_bbox[0] < cell_w - 12:
                            draw.text(
                                (cell_x0 + (cell_w - (ol_bbox[2] - ol_bbox[0])) / 2, row_y0 + (PERIOD_ROW_H - 16) / 2),
                                one_line,
                                fill=(0, 0, 0),
                                font=f_cell_bold,
                            )
                        else:
                            # 2 lines
                            tb1 = draw.textbbox((0, 0), t_line1, font=f_cell_bold)
                            tb2 = draw.textbbox((0, 0), t_line2, font=f_cell_bold)
                            draw.text(
                                (cell_x0 + (cell_w - (tb1[2] - tb1[0])) / 2, row_y0 + PERIOD_ROW_H / 2 - 17),
                                t_line1,
                                fill=(0, 0, 0),
                                font=f_cell_bold,
                            )
                            draw.text(
                                (cell_x0 + (cell_w - (tb2[2] - tb2[0])) / 2, row_y0 + PERIOD_ROW_H / 2 + 1),
                                t_line2,
                                fill=(0, 0, 0),
                                font=f_cell_bold,
                            )

        cur_y = row_y1

    # 5. Bottom Legend / Course Details Footer
    leg_y0 = cur_y
    for s_idx, subj in enumerate(subjects):
        ly0 = leg_y0 + (s_idx * LEGEND_ROW_H)
        ly1 = ly0 + LEGEND_ROW_H

        draw.rectangle([MARGIN_X, ly0, MARGIN_X + TABLE_W, ly1], outline=(0, 0, 0), width=1)

        # Format legend row:
        # [Code] - [Full Subject Name] ([Course Code]) - [Faculty Initials] - [Faculty Name] [[L]+[P]]
        s_code = subj.get("code", "")
        s_name = subj.get("name", "")
        c_code = subj.get("course_code", "")
        c_code_str = f" ({c_code})" if c_code else ""
        th_load = subj.get("load_theory", 0)
        lab_load = subj.get("load_lab", 0)
        load_str = f"[{th_load}+{lab_load}]"

        facs = subj.get("faculties", [])
        if facs:
            fac_str_parts = []
            for f in facs:
                fac_str_parts.append(f"{f}")
            fac_display = ", ".join(fac_str_parts)
        else:
            fac_display = "FAC"

        leg_text = f"{s_code} - {s_name}{c_code_str} - {fac_display} {load_str}"

        # Truncate if overflows
        max_chars = 145
        if len(leg_text) > max_chars:
            leg_text = leg_text[:max_chars] + "..."

        draw.text((MARGIN_X + 12, ly0 + 4), leg_text, fill=(0, 0, 0), font=f_legend)

    if output_path:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        img.save(output_path, "PNG", dpi=(300, 300))

    return img
