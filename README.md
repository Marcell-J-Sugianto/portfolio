# Marcell JS — Portfolio

A personal portfolio showcasing my projects, experience, and the tools I use. The site features an animated coastal scene and a responsive layout with light and dark themes.

## Built with

- Next.js and React
- TypeScript
- CSS Modules and CSS custom properties

## Getting started

You will need Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. Changes to the source are reflected by the development server.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build after running `npm run build`. |
| `npm run lint` | Run ESLint. |

## Project structure

- `src/pages/index.tsx` contains the home page and the `stack`, `milestones`, and `projects` data arrays.
- `src/components/` contains the scenery, navigation, experience and project entries, and shared controls.
- `src/styles/globals.css` defines the site palette and theme variables. Component styles live alongside it as CSS Modules.
- `src/theme/ThemeContext.tsx` manages the selected theme and saves it in browser storage when available.
- `public/` contains the icons, experience photos, project images, and theme-specific favicons.

The coastal scene and smooth scrolling respect the visitor’s reduced-motion preference. Stack icons and the portfolio project image change with the selected theme.

## Links

- [Portfolio](https://portfolio.marcell-js.com/)
- [GitHub](https://github.com/Marcell-J-Sugianto)
- [LinkedIn](https://www.linkedin.com/in/marcell-sugianto-135a9a338/)
