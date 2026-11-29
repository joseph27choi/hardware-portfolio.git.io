# Digital Systems Portfolio

A responsive React portfolio built with TypeScript, Vite, and imported CSS Modules. It features Joseph Choi's FPGA accelerator, RISC-V processor, and CueCircle app.

## Run locally

```sh
npm install
npm run dev
```

For a production build, run `npm run build`. Vite writes the site to `dist/`.

## Publish with GitHub Pages

In your GitHub repository, go to **Settings → Pages** and select **GitHub Actions** as the source. Commit and push the source files, including `.github/workflows/deploy-pages.yml`, to `main`. GitHub builds and publishes `dist/` on every push to that branch.

If you already uploaded files to the repository, clone it first and add the source files to that checkout to preserve its history. The workflow publishes the new build from `dist/`.

## Add your content

Edit [`src/data/site.ts`](src/data/site.ts) to change the introduction, about text, and project entries. Each project supports:

- A title, summary, category, and technology list
- Challenge, approach, and outcome text
- An optional link with a label
- An optional image with alt text

Place images in `public/images/` and set a project's image `src` to `${projectImages}your-file.jpg` in a template literal. Include alt text and a caption. Without an image, the site displays a styled placeholder visual. Adding an entry to the `projects` array automatically adds it to the project selector.

The accelerator visual is cropped from the technical manual supplied with the project brief. The processor visual is an illustrative public-domain five-stage pipeline diagram by [Inductiveload on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:5_Stage_Pipeline.svg); it is not a schematic of Joseph's exact processor.

The app is in `src/App.tsx`. Component styles are imported from `src/App.module.css`; base styles are in `src/global.css`. The `useActiveSection` hook highlights the current navigation section.
