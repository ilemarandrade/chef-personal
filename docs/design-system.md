# Design system "Ilemar Brutal"

Neubrutalismo con un único sistema para todos los proyectos de Ilemar. Este documento resume las reglas; la fuente de verdad del código es `src/styles/globals.css`.

## Procedencia

- Diseñado en **Claude Design** (claude.ai/design). Enlace al proyecto: _pendiente de añadir_. El Claude Design standalone cierra el 2026-12-14 y pasa a vivir dentro de Claude: si el enlace cambia, actualizarlo aquí.
- Implementado primero en el repo del portfolio (`ilemarandrade/personal-portfolio`, carpeta `frontend`), que es el origen del código. **Si cambias un token o un componente base, replica el cambio en ambos repos.**

## Reglas

- Bordes de 3px (`border-3`, color `border-line`), sombras duras sin blur (`shadow-hard-*`), radio 0 (no existe ningún `rounded-*` salvo `rounded-round`).
- Colores planos por rol: `bg-primary text-on-primary`, `bg-surface text-ink`, `text-fg`. **El naranja nunca lleva texto blanco.**
- Dos temas: **Brasa** (claro) y **Carbón** (oscuro). `data-theme` en `<html>`; sin atributo sigue `prefers-color-scheme`. `ThemeToggle` guarda en `localStorage` y el script de `index.html` lo aplica antes del primer pintado. No hay variantes `dark:`: el tema cambia las variables.
- `@theme` resetea colores, sombras, radios y fuentes de Tailwind: solo existen los roles del sistema. No usar valores arbitrarios de color o sombra; si falta un rol, añadirlo en `globals.css` (y en el portfolio).
- Fuentes: Bricolage Grotesque (`font-display`), Space Grotesk (`font-sans`), JetBrains Mono (`font-mono`, etiquetas).
- Animaciones: duraciones 0.09 / 0.16 / 0.28 s con ease out, siempre desde `src/constants/animation.ts`; `MotionConfig reducedMotion="user"`.
- Contenido con texto nunca con altura fija; responsive con `sm:`, `md:`, `lg:`.

## Diferencias respecto al portfolio

- Las fuentes se cargan con `<link>` de Google Fonts en `index.html` (no hay `next/font`), por lo que `globals.css` no usa las variables `--font-*-face`.
- Se eliminó la clase `.prose-nb` (solo servía para descripciones en Markdown).
- Componentes base copiados sin cambios de estilo: `Button`, `Panel`, `ThemeToggle`, `TechTag`, `PageHero`, `StepList`, `ImageUploader`, `ChipInput`, `EmptyState`, `ErrorMessage`, `ThinkingIndicator`.
