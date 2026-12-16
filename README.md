# Ann Naser Nabil — Academic Homepage

Personal academic homepage for **Ann Naser Nabil**, a researcher and AI systems builder based in Dhaka, Bangladesh.

The site presents my research on low-resource Bangla NLP, multilingual language models, synthetic data generation, LLM evaluation, and computational social science. It also highlights my publications, professional experience, and selected AI products.

## Website

Deployed with GitHub Pages:

**[ann-naser-nabil.github.io](https://ann-naser-nabil.github.io/)**

## Research Areas

- Low-resource NLP
- Multilingual language models
- Synthetic data generation
- LLM evaluation
- Information retrieval
- Computational social science
- AI systems for Global South contexts

## Selected Products

- **SocialFlow** — Agentic social media automation platform
- **AutoMLBench** — Automated machine-learning model benchmarking library
- **TidyFlow** — Lightweight data preprocessing toolbox
- **FireViz** — Fast and simple data visualization library

## Technology

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- MDX
- BibTeX
- GitHub Actions
- GitHub Pages

## Local Development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Build

Build the site locally:

```bash
pnpm build
```

Build the static GitHub Pages version with the `/home` base path:

```bash
pnpm build:pages
```

The static export is generated in `out/`.

## Deployment

The workflow at `.github/workflows/deploy-pages.yml`:

- Validates pull requests targeting `main`
- Builds the static site on pushes to `main`
- Deploys the exported site to GitHub Pages

In the GitHub repository settings, configure **Pages → Source** to use **GitHub Actions**.

## Content Structure

```text
app/                    Pages and routes
components/             Reusable interface components
data/home/              Homepage biography
data/news/              Research and professional updates
data/projects/          Product and project details
data/publications/      BibTeX publication records
data/profile.ts         Experience, education, research, and skills
data/website.config.ts  Identity, links, navigation, and site metadata
public/                 Profile image, CV, and public assets
```

## Contact

- Email: [ann.n.nabil@gmail.com](mailto:ann.n.nabil@gmail.com)
- GitHub: [Nabil0x](https://github.com/Nabil0x)
- LinkedIn: [Ann Naser Nabil](https://linkedin.com/in/ann-naser-nabil)
- X: [@ann_naser](https://x.com/ann_naser)
- Google Scholar: [Profile](https://scholar.google.com/citations?user=QtwobpUAAAAJ)
- ORCID: [0009-0006-3561-045X](https://orcid.org/0009-0006-3561-045X)
