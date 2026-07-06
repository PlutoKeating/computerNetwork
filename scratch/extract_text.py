#!/usr/bin/env python3
import os
import re
import subprocess
import json
from docx import Document

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXTRACT_DIR = os.path.join(ROOT, "scratch", "extracted")
OUT_DIR = os.path.join(ROOT, "scratch", "text")
os.makedirs(OUT_DIR, exist_ok=True)

def pdf_to_text(pdf_path, txt_path):
    result = subprocess.run(["pdftotext", "-layout", pdf_path, "-"], capture_output=True, text=True)
    text = result.stdout
    # clean excessive whitespace
    text = re.sub(r'\n\s*\n+', '\n\n', text)
    text = re.sub(r'[ \t]+', ' ', text)
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text)

def docx_to_text(docx_path, txt_path):
    doc = Document(docx_path)
    paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    text = "\n\n".join(paragraphs)
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text)

manifest = []
for filename in sorted(os.listdir(ROOT)):
    if filename.startswith("Chapter") and filename.endswith((".pdf")):
        continue  # ignore existing pdfs
    if filename.startswith("Chapter") and filename.endswith((".ppt", ".pptx")):
        base = os.path.splitext(filename)[0]
        pdf_path = os.path.join(EXTRACT_DIR, base + ".pdf")
        txt_path = os.path.join(OUT_DIR, base + ".txt")
        if os.path.exists(pdf_path):
            pdf_to_text(pdf_path, txt_path)
            manifest.append({"source": filename, "text": txt_path})
    elif filename.endswith(".docx"):
        base = os.path.splitext(filename)[0]
        txt_path = os.path.join(OUT_DIR, base + ".txt")
        docx_to_text(os.path.join(ROOT, filename), txt_path)
        manifest.append({"source": filename, "text": txt_path})

with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(manifest)} files to {OUT_DIR}")
