# CLAUDE.md

## Qué es

Micro app **Chef personal**: subes una foto de ingredientes y propone una receta. Consume `POST /api/v1/chef/chat` (`VITE_API_URL`, cliente en `src/services/`). Vive en su propio repo y se despliega en un subdominio del portfolio de Ilemar.

## Stack

- Vite + React 19 + TypeScript (strict). SPA: no hay SEO ni router.
- Tailwind CSS v4 (plugin `@tailwindcss/vite`), tokens como variables CSS por tema en `src/styles/globals.css`.
- Framer Motion (solo `MotionConfig` y la entrada de página).
- pnpm, Deploy: Vercel. **No añadir dependencias que no se usen.**

## Comandos

```bash
pnpm dev       # http://localhost:5173
pnpm build     # tsc --noEmit + vite build
pnpm lint      # ESLint (typescript-eslint, react-hooks)
```

No hay suite de tests; la verificación es `pnpm build` + `pnpm lint` + probar en el navegador. TypeScript está fijado en 6.x porque `typescript-eslint` aún no soporta 7.

## Arquitectura

- `src/main.tsx` monta `MotionConfig` → `LanguageProvider` → `ChefPage`.
- `src/pages/ChefPage.tsx` — toda la lógica y pantalla (estados `empty`/`loading`/`result`).
- `src/components/` — un folder por componente con barrel `index.ts`; estilos con clases Tailwind en el TSX; variantes con un `Record` (ver `Button`).
- `src/hooks/useTranslation.tsx` — `LanguageProvider` + hook `useTranslation()` → `{ t, language, setLanguage }`; `t("chef.name")` con notación de punto, devuelve `""` si no existe. Idioma inicial: `localStorage` o `navigator.language`.
- Siempre agregar claves en **ambos** `src/constants/traductions/en.ts` y `es.ts`.
- Alias `@/*` → `./src/*`; usar siempre el alias.

## Design system

Lee `docs/design-system.md` antes de tocar estilos. Resumen: neubrutalismo, bordes 3px, sombras duras, radio 0, colores solo por roles de `globals.css`. **No usar colores, sombras ni radios fuera de los tokens**; si falta un rol, añadirlo en `globals.css` y replicarlo en el portfolio. Variantes de Framer Motion solo en `src/constants/animation.ts`.

## Commits

Conventional Commits + gitmoji: `tipo: :emoji: descripción corta` (e.g. `feat: :sparkles: ...`, `fix: :bug: ...`, `style: :lipstick: ...`).

## Reglas de trabajo

- No agregar comentarios salvo que el "por qué" no sea obvio.
- No abstracciones prematuras; no manejo de errores para escenarios imposibles.
