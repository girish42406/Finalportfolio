# Girish Prasad Sharma — Developer Portfolio

A responsive React, TypeScript, Vite, Tailwind CSS, and Framer Motion portfolio. The page uses the provided profile details and explicit placeholders for information that has not been supplied.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Update portfolio content

- **Add a certificate:** Add an entry to `src/data/certificates.ts`. Put its image under `public/images/certs/` and use a root-relative path such as `/images/certs/example.jpg`. The image, issuer, and link are optional.
- **Add a skill:** Add the skill name to `known` or the topic to `learning` in `src/data/skills.ts`.
- **Add a project:** Add a project object in `src/data/projects.ts`. Project images belong under `public/images/`; list paths in `images` (three slots are displayed). Empty GitHub/demo links show disabled placeholders.
- **Add an open-source contribution:** Add an entry to `src/data/openSource.ts` with repository, URLs, description, and status.
- **Set the Codeforces handle:** Fill in `handle` and, when available, `profileUrl` and verified values in `src/data/competitive.ts`. Null ratings and solved counts display as an em dash. No live API lookup is enabled.
- **Add the photo:** Copy the image to `public/images/me.jpg` and set `photo` in `src/data/profile.ts` to `/images/me.jpg`.

All image files referenced by the data should be stored in `public/images/`.
