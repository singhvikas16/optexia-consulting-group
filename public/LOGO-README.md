# Logo assets

Your **real logo** is now used across the site. From the original (`optexia-logo.png`,
2000×2000, white background) I generated clean, transparent web assets:

| File | What it is | Used where |
|------|-----------|------------|
| `optexia-logo.png` | Full lockup, **background removed** (transparent) | available for light surfaces |
| `optexia-mark.png` | Just the "O" mark, transparent | **light header** |
| `optexia-mark-light.png` | The mark with navy recoloured to white | **dark footer & mobile menu** |

The `<Logo>` component (`components/Icons.tsx`) renders the mark via `next/image` plus the
"Optexia / Consulting Group" wordmark set in Poppins. `tone="light"` uses the colour mark;
`tone="dark"` uses the white-navy mark.

## Regenerating these assets

If you replace `optexia-logo.png` with a new export, re-run the processing script
(`scripts/process-logo.py` if saved, or ask Claude) to regenerate the mark + light variant.
A transparent-background source makes the result even cleaner.
