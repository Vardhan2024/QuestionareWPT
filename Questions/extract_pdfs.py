"""Extract question text from PDFs in this folder into _extracted.txt."""

from pathlib import Path

from pypdf import PdfReader

QUESTIONS_DIR = Path(__file__).resolve().parent
OUTPUT = QUESTIONS_DIR / "_extracted.txt"


def extract_pdf(path: Path) -> str:
    reader = PdfReader(path)
    parts: list[str] = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            parts.append(text.strip())
    return "\n\n".join(parts)


def main() -> None:
    pdfs = sorted(QUESTIONS_DIR.glob("*.pdf"))
    if not pdfs:
        print("No PDF files found.")
        return

    blocks: list[str] = []
    for pdf in pdfs:
        blocks.append(f"===FILE: {pdf.name}===")
        blocks.append(extract_pdf(pdf))
        blocks.append("")

    OUTPUT.write_text("\n".join(blocks).strip() + "\n", encoding="utf-8")
    print(f"Wrote {OUTPUT} ({len(pdfs)} file(s))")


if __name__ == "__main__":
    main()
