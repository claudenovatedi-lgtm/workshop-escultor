# Carballo Portfolio v3 Prototype

**CRITICAL**: This is a static-only React app. No backend — `bun run build` produces `dist/` served from Cloudflare R2 via Workshop auth-proxy.

## What's built
Full-stack prototype for **Escultor Carballo** (Galician stone sculpture portfolio).

### Routes
- **Public**: `/` · `/obras` · `/obras/:categoria` · `/obra/:slug` · `/encargo` · `/sobre-nicanor-carballo` · `/servicios` · `/exposicion` · `/prensa` · `/contacto` · `/blog` · `/blog/:slug` + legal stubs
- **Admin** (login at `/admin`): `/admin/dashboard` + 10 sub-screens
- **Cliente** (login at `/admin`, redirect to `/cuenta`): 3 screens

### Architecture
- `src/data/index.ts` — ALL mock data (works ~30, categories 10, commissions 5, press 5, blog 4, users 5)
- `src/context/AppContext.tsx` — Auth + hero variant + commissions state (persisted to localStorage)
- `src/components/layout/` — Header, Footer, Logo
- `src/pages/public/` — all public pages
- `src/pages/admin/` — 13 admin files (AdminLogin + AdminLayout + 11 screens)
- `src/pages/cuenta/` — 4 client files

### Design system (Carballo B skin)
- Cormorant Garamond (display) + Inter (body)
- Gold `#A9843C` / Forest green `#0E1A14` / White / Cream `#EDE6D6`
- Sharp corners everywhere (radius 0)
- CSS utilities in `index.css`: `.overline-label`, `.greca-rule`, `.gold-link`, `.animate-slide-up-*`, `.overlay-dark`
- Tailwind tokens: `text-gold`, `bg-gold`, `bg-forest`, `text-cream`, `border-stone-border`

### Demo credentials (all login at `/admin`)
| Email | Password | Role | Redirect |
|---|---|---|---|
| admin@escultorcarballo.com | admin1234 | Administrador | /admin/dashboard |
| gerente@escultorcarballo.com | gerente1234 | Gerente | /admin/dashboard |
| marketing@escultorcarballo.com | marketing1234 | Marketing | /admin/dashboard |
| jose@escultorcarballo.com | empleado1234 | Empleado | /admin/dashboard |
| maria.gonzalez@gmail.com | cliente1234 | Cliente | /cuenta |

### Key rules when editing
- **verbatimModuleSyntax=ON**: always use `import type` for TypeScript interfaces/types
- **No border-radius**: sharp corners everywhere, no `rounded-*` classes
- **No backend**: all state in React + localStorage via AppContext
- `bun add` for new packages (not npm/pnpm)
- Run `bunx --bun vite build` to verify builds after changes

## Frontend Implementation - CRITICAL
**When your task involves frontend code, invoke the `frontend-design:frontend-design` skill before writing any related code** and follow its guidelines for design and UX.
