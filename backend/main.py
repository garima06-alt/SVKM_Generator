import base64
import io
import os
from pathlib import Path
from typing import Any, Dict

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, Response
from fastapi.staticfiles import StaticFiles

from backend.image_generator import render_timetable_image
from backend.ocr_parser import parse_syllabus_file
from backend.sample_data import SAMPLE_DATA
from backend.solver import TimetableSolver

app = FastAPI(
    title="Automated College Timetable Generator (SVKM SBMP Format)",
    version="2.0.0",
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_no_cache_headers(request, call_next):
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    return response

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"
os.makedirs(STATIC_DIR, exist_ok=True)

# Mount static folder
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/", response_class=HTMLResponse)
def read_root():
    index_file = STATIC_DIR / "index.html"
    if index_file.exists():
        return HTMLResponse(content=index_file.read_text(encoding="utf-8"))
    return HTMLResponse("<h1>Timetable Generator Service Running</h1>")


@app.get("/api/sample-data")
def get_sample_data() -> Dict[str, Any]:
    """Returns realistic pre-configured SVKM CSE/IT sample data."""
    return SAMPLE_DATA


@app.post("/api/schedule")
def generate_schedule(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Runs the constraint satisfaction scheduling engine.
    Ensures zero faculty clashes, zero room clashes, and exact load satisfaction.
    """
    try:
        classes = payload.get("classes", [])
        if not classes:
            return {
                "status": "error",
                "message": "Please add at least one class before generating timetables.",
            }

        total_subjects = sum(len(c.get("subjects", [])) for c in classes)
        if total_subjects == 0:
            return {
                "status": "error",
                "message": "No subjects found in your classes. Please add subjects in Tab 2 (Dynamic Syllabus) or click 'Load SVKM Sample Data'.",
            }

        solver = TimetableSolver(payload)
        result = solver.solve()
        return result
    except Exception as e:
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Scheduling constraint error: {str(e)}",
        }


@app.post("/api/render-image")
def render_image(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Renders high-resolution PNG image matching the SVKM template.
    """
    try:
        class_info = payload.get("class_info", {})
        grid = payload.get("grid", {})
        days = payload.get(
            "days",
            ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        )
        periods = payload.get("periods", [])

        class_id = class_info.get("id", "timetable")
        out_filename = f"generated_{class_id}.png"
        out_path = str(STATIC_DIR / out_filename)

        img = render_timetable_image(
            class_info=class_info,
            grid=grid,
            days=days,
            periods=periods,
            output_path=out_path,
        )

        # Also get base64
        buffered = io.BytesIO()
        img.save(buffered, format="PNG")
        img_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

        return {
            "status": "success",
            "image_url": f"/static/{out_filename}",
            "base64": f"data:image/png;base64,{img_b64}",
            "width": img.width,
            "height": img.height,
        }
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Image rendering error: {str(e)}"
        )


@app.post("/api/parse-syllabus")
async def parse_syllabus(file: UploadFile = File(...)) -> Dict[str, Any]:
    """
    Parses an uploaded syllabus file (image, CSV, text) using OCR & heuristic extraction.
    """
    try:
        content = await file.read()
        res = parse_syllabus_file(content, file.filename or "syllabus.txt")
        return res
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Failed to parse syllabus: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
