# Nikhil A Shet — Portfolio

A responsive, animated personal portfolio built with React, TypeScript, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Personalize before publishing

Open `src/App.tsx` and update:

- `profile.github` and `profile.linkedin` if your profile links change.
- Replace `your-email@example.com` in the `copyEmail` function with your real email.
- Update project links to each project's actual GitHub repository.
- Add a real profile photo if desired; the hero currently uses an initials-based avatar.
- Add your resume PDF to `public/` and add a Resume download link if you want one.
- Verify all project descriptions and experience dates before publishing.

## Deploy

Push the folder to a GitHub repository and import it into Vercel. Vercel will detect Vite automatically; use `npm run build` as the build command and `dist` as the output directory.
