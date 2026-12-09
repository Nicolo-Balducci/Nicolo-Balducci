# Nicolò Balducci — Academic Website

Personal academic website of Nicolò Balducci, Research Fellow in Applied Economics.

**[Visit the academic website](https://nicolo-balducci.github.io/Nicolo-Balducci/)** · [Google Scholar](https://scholar.google.com/citations?user=axJfS9MAAAAJ&hl=en) · [ORCID](https://orcid.org/0009-0001-4419-6047) · [Curriculum vitae (PDF)](images/Nicolo_Balducci_CV.pdf)

## Research

The website presents research on firm productivity, innovation, green and digital technologies, publications, working papers, and academic experience.

## Website architecture

A lightweight, responsive static website hosted on GitHub Pages, with a light/dark theme, searchable publications, citation export, and content management through Pages CMS.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and metadata |
| `v2.css` | Responsive visual design |
| `v2.js` | Content rendering and interactions |
| `content.json` | Academic content |
| `.pages.yml` | Pages CMS configuration |
| `images/` | Profile photograph and curriculum vitae |
| `robots.txt`, `sitemap.xml` | Search engine discovery |

## Content management

Open [Pages CMS](https://app.pagescms.org/), select this repository and the `main` branch to update the live website without editing code. For substantial design changes, create a separate branch and test a Vercel preview before merging.

See the [website maintenance guide](MANAGE-WEBSITE.md) for detailed instructions.

## Deployment

The official website is hosted on GitHub Pages. Changes to `main` are published through the existing GitHub Pages deployment workflow. The previous website is preserved in the `backup-before-redesign-v2` branch.

For local testing, serve the repository through an HTTP server rather than opening the HTML file directly.

```sh
python -m http.server 8000
```

Open http://localhost:8000/ in a browser.

