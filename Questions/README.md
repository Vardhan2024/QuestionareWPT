# Director questions

Place each person's questions here (PDF or `.md`). The site reads content from `src/data/directors.ts`.

## Current files

| File | Person | Questions |
|------|--------|-----------|
| `becky.pdf` | Becky | 3 |
| `Milind (Saf Infra).pdf` | Milind (Saf Infra) | 6 |
| `jayathu.pdf` | Jayathu | 5 |
| `Milind (QC).pdf` | Milind (QC) | 5 |

## Extract text from PDFs

```bash
python Questions/extract_pdfs.py
```

Writes `Questions/_extracted.txt`. Then update `src/data/directors.ts`.

## Adding another director

1. Add their PDF to this folder.
2. Run `python Questions/extract_pdfs.py`.
3. Add their profile and problems to `src/data/directors.ts` (verbatim problem, current working, and approach text).
4. Run `npm run dev` to preview.

Do not include tool names or time-saved estimates unless the director provided them.
