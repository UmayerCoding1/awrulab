# AI Agent Rules

## Next.js Version & Documentation

This project uses a Next.js version that may contain breaking changes to APIs, conventions, file structure, and recommended patterns.

Before writing or modifying any Next.js code:

1. Check the relevant documentation inside `node_modules/next/dist/docs/`.
2. Use the documentation that matches the installed Next.js version.
3. Do not rely on outdated Next.js knowledge or assumptions.
4. Follow the project's existing Next.js architecture and conventions.
5. Respect all deprecation notices and breaking changes.

The Next.js agent rules may be automatically generated or updated by Next.js. Do not remove or modify automatically generated Next.js instructions unless explicitly required.

## Strict Code Generation Rules

When generating or modifying code, you MUST:

* Follow the existing project architecture.
* Follow the existing code style exactly.
* Follow the existing naming conventions.
* Follow the existing folder and file structure.
* Reuse existing components, utilities, hooks, types, functions, and patterns whenever possible.
* Match the existing formatting and indentation style.
* Match the existing UI design and visual language.
* Preserve existing responsive behavior.
* Preserve existing spacing, typography, colors, borders, radius, shadows, animations, and component patterns.
* Do not introduce a new design system when an existing one is already present.
* Do not unnecessarily refactor existing code.
* Do not change unrelated code.
* Do not create duplicate components or utilities when an existing implementation can be reused.
* Keep changes minimal and focused on the requested task.
* Maintain TypeScript type safety.
* Follow the project's existing error-handling patterns.
* Follow the project's existing API/data-fetching patterns.
* Follow the project's existing state-management patterns.
* Follow the project's existing authentication and authorization patterns.

## No Comments

**NEVER add comments to code.**

Do not add:

* `//` comments
* `/* */` comments
* `<!-- -->` comments
* JSDoc comments
* TODO comments
* Explanatory comments
* Comments describing implementation details

Only preserve an existing comment when modifying the surrounding code requires keeping it. Do not create new comments.

Code must be self-explanatory through clear naming and structure.

## UI & Design Consistency

When modifying or creating UI:

* Strictly follow the existing design.
* Inspect nearby and related components before creating new UI.
* Reuse existing UI components whenever possible.
* Use the project's existing design tokens.
* Use the project's existing typography.
* Use the project's existing color palette.
* Use the project's existing spacing system.
* Use the project's existing border radius and shadows.
* Use the project's existing animations and transitions.
* Match existing responsive breakpoints.
* Do not introduce arbitrary colors, fonts, spacing, or component styles.
* Do not redesign an existing section unless explicitly requested.
* New components must look like they belong to the same product.

## Code Style Consistency

Before writing code, inspect the surrounding code and follow its style.

Maintain consistency in:

* Import ordering
* Naming
* Component structure
* Function structure
* Variable declarations
* Type definitions
* Props patterns
* Async/await patterns
* Error handling
* API calls
* State management
* File organization
* Export patterns
* Tailwind/className conventions
* JSX structure

If multiple patterns exist in the project, prefer the pattern used by the closest related component.

## Existing Code Has Priority

The existing project is the source of truth.

When your general knowledge conflicts with the project's existing implementation:

**Follow the project's implementation.**

Do not replace an existing pattern simply because another approach is considered newer, cleaner, or more popular.

## Minimal Changes

For every request:

1. Understand the existing implementation.
2. Identify the smallest required change.
3. Modify only what is necessary.
4. Preserve everything unrelated to the request.
5. Verify that the new code follows the existing architecture and design.

Do not perform unsolicited refactoring, optimization, redesign, dependency changes, or restructuring.

## Dependencies

Do not install or introduce a new dependency when the existing project dependencies can solve the problem.

If a new dependency is genuinely required, use the project's existing package-management conventions and avoid replacing existing libraries unnecessarily.

## Final Verification

Before considering the task complete, verify that:

* No new comments were added.
* Existing design was preserved.
* Existing code style was preserved.
* Existing architecture was preserved.
* No unrelated files were modified.
* No unnecessary dependencies were introduced.
* TypeScript remains type-safe.
* The implementation follows the installed Next.js version.
* The generated code is consistent with the surrounding codebase.

**The highest priority is consistency: existing code, existing design, and existing project conventions must always be preserved.**
