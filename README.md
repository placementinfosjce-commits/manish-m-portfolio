# Manish M · Digital Performance Marketer

A static React and TypeScript portfolio with a 3D market globe, campaign case studies, small-business concepts, AI project demos and a contact form that opens an email draft. Production pages include rendered HTML for search engines and hydrate in the browser for interactive features. The project has no required backend, account credentials or paid services.

## Run locally

Install Node.js 22.12 or later. From the project folder in PowerShell or your preferred terminal, run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to type-check and generate the deployable `dist/` folder. Run `npm run preview` to preview that production build locally.

## Edit the portfolio

| Content | File |
| --- | --- |
| Profile, portrait, contact details, resume, campaign headline metrics | `src/content/personal.ts` |
| Skills and tools | `src/content/skills.ts` |
| Case studies, filters and chart data | `src/content/caseStudies.ts` |
| Small-business projects and images | `src/content/businesses.ts` |
| AI applications and feature status | `src/content/aiProjects.ts` |
| Professional experience | `src/content/experience.ts` |
| Education | `src/content/education.ts` |
| Certifications | `src/content/certifications.ts` |
| LinkedIn and GitHub URLs | `src/content/socials.ts` |
| End-of-page reel carousel and Google Drive file IDs | `src/content/reels.ts` |
| SEO, canonical address and social image | `src/content/seo.ts` |
| Growth ecosystem and working approach | `src/content/ecosystem.ts` |

Place new photos, resumes and project visuals in `public/assets/`. Set paths in the relevant content file using the form `assets/filename.webp`. The hero portrait comes from the original resume and was converted to WebP. Its original composition and face were preserved. Leave blank contact fields or social URLs to hide their associated links. The project demos run only in the browser and use sample data. The contact form uses the configured email address and the visitor’s email application.

The three small-business images in `public/assets/` were made with the built-in image generator and cropped from one composition. Its prompt requested three equal-width editorial architectural panels with a pleated mosquito screen on an apartment balcony, a premium villa interior with floor-to-ceiling aluminium windows, and a commercial structural glazing facade. The composition used cinematic cool slate and navy lighting and excluded people, text and logos. Product concepts, 3D models and website mockups are identified as illustrations in the site. Confirm the delivery status of individual work areas before adding completion claims.

Reel videos are played through their existing Google Drive previews and are loaded when a visitor selects Play. Use Drive sharing settings that let the intended audience view each file. The active slide also provides a direct Drive link.

Before pushing a public copy, review the resume, campaign figures and contact information. To remove the PDF, set `resume` to an empty string and remove the PDF from `public/assets/`. To omit campaign numbers from the interface, set `showCampaignMetrics` to `false`. To keep the figures out of a public repository and its downloadable JavaScript, also remove them from the content files and the dashboard’s conversion detail in `src/components/Performance.tsx`. Remove any excluded content from Git history before publishing a repository that has previously tracked it.

## Publish to GitHub Pages

1. Create an empty GitHub repository named `manish-m-portfolio`.
2. From the project root run the following commands, substituting your GitHub username and repo name. If the folder is already a Git repository, check `git remote -v` before adding or changing the remote.

   ```sh
   git init -b main
   git add .
   git commit -m "Build Manish M portfolio"
   git remote add origin https://github.com/YOUR-USERNAME/manish-m-portfolio.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and select **GitHub Actions** under **Source**. If the initial workflow ran before Pages was enabled, run **Deploy portfolio to GitHub Pages** again from the **Actions** tab.
4. Open the URL shown in the workflow’s deployment environment. Every subsequent push to `main` rebuilds and deploys the site.

The workflow uses the Pages URL to set the Vite base path, canonical URL, Open Graph image and sitemap. The first local build uses `/` and an empty sitemap until a canonical URL is configured. To test a repository path before publishing, run:

```powershell
$env:PORTFOLIO_URL = 'https://YOUR-USERNAME.github.io/manish-m-portfolio/'
npm run build
npm run preview
```

Open `http://localhost:4173/manish-m-portfolio/` using the port printed by Vite. To use a custom domain later, configure it and its DNS in GitHub Pages, then rerun the deploy workflow. A production build outside the workflow can read the final URL from `src/content/seo.ts` or `PORTFOLIO_URL`. A separate `PORTFOLIO_BASE` override is available for unusual hosting paths.

Deployment reference [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).
