# Builder Portfolio

A static-exportable Next.js App Router portfolio for Vijayaragavan G. The top bar, navigation, breadcrumbs and context rail share a single layout. Project detail routes are generated during the build.

## Run locally

Use Node.js 20.9 or newer and npm. The GitHub Pages workflow runs on Node 20.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check and build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The build validates local assets, project slugs, graph references, skill mappings and the QR target before exporting the site to `out/`. Preview the export with `python3 -m http.server --directory out 3000`. To deploy, upload `out/` to a static host that serves directory index files and configure the host to return `404.html` for missing paths. Include the generated `.txt` files so Next.js can fetch route data during navigation.

## Update content

- Edit `src/data/portfolioData.ts` for profile details, credentials, project case studies, skills, experience and FAQs.
- Put public résumé, credential and project assets inside the matching folder in `public/assets/`. Use paths beginning with `/assets/` and include actual image dimensions when adding images.
- Add documented architecture nodes and edges to a project. Every node needs a unique ID within that project and a role. Add named project technologies to the appropriate skill group. Skill usage is computed from the project stacks.
- The QR uses a checked-in vector generated with Python's `qrcode` package. After changing `profile.portfolioUrl`, run `python3 scripts/generate-qr.py '<new URL>'`. Inter and JetBrains Mono are bundled with their licenses so builds can run offline after dependency installation.
- `MISSING_DATA.md` records source gaps. It is outside the exported site.
- The terminal reads the published profile data. The contact form opens a draft in the visitor's email app.

## GitHub Pages

This site targets the root of the GitHub Pages user domain. In the repository settings, open **Pages** and select **GitHub Actions** under **Build and deployment → Source**. Push to `main` or run **Deploy portfolio to GitHub Pages** from the Actions tab. The workflow installs locked dependencies, checks lint, builds the static export, and deploys `out/`.
