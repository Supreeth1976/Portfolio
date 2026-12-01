# Supreeth Shivakumar · Portfolio

Personal portfolio: AI engineer heading into Tech & AI consulting. Built with Next.js 16, React 19, Tailwind CSS 4 and a small WebGL shader.

Each case study has its own page with a step-by-step replay of how the system works.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Where things live

| What | File |
| --- | --- |
| Case studies (text, results, replay steps) | `content/cases.ts` |
| Profile, numbers, principles, experience, projects, skills | `content/profile.ts` |
| Answers for the "Ask" box | `content/qa.ts` |
| Home page | `app/page.tsx` |
| Case study page | `app/work/[slug]/page.tsx` |
| Styles and design tokens | `app/globals.css` |

Edit the `content/` files to change text; the pages update from them.

## Notes

- The "Ask" box is free and local: questions are matched against `content/qa.ts` (`lib/match.ts`). It can be switched to a real LLM later through a small API route.
- Internship work is described as case studies. The code itself belongs to the companies and is not in this repository.
