# Content gaps for recruiters

Facts the portfolio chat and site cannot answer today because they are not in `src/data/*`. Fill these into `src/data/about-me.ts` (or the other data files) when ready. Until then, the assistant says the information is not documented and points to Contact.

| Topic | Typical recruiter question | Status |
| --- | --- | --- |
| Languages | Which languages does he speak? | Not documented |
| Relocation | Is he willing to relocate? | Not documented |
| Remote preference | Remote, hybrid, or on-site? | Documented: open to full-time remote or hybrid worldwide (`site.availability`) |
| Notice period | How soon can he start? | Not documented |
| Salary | What are salary expectations? | Not documented |
| Work authorization | Work authorization / visa status outside Ethiopia? | Not documented |
| Preferred roles | Preferred titles or team types? | Not documented |
| Interests | Personal interests outside work? | Not documented |
| Project screenshots | Real UI screenshots for featured projects | Set for Selamnew Operations, Selamnew Collaboration, Workforce Intelligence and Compass (sample data only). Project Initiation Agent and AI Job Matching use diagrams |
| Quantified metrics | Users, latency, revenue, or scale numbers | Not documented — do not invent |

Documented scale: the Selamnew Operations migration (200+ projects, 260+ suppliers, 2,300+ manufacturers), approved by IE Network Solutions. Team size and release frequency are not documented.

## Deployment

- Set the AI, Redis and Resend environment variables in Vercel. Without them the chat falls back to the offline lookup and the contact form cannot send.

## Design notes

- Project cards generate architecture visuals from `diagram` / `stack` labels when `image` is absent.
- Experience rows with empty `points` show title, company and dates only — no invented bullets.
- Internal `confirmation` notes are never shown on the public UI.
