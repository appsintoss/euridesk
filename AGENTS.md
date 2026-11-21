<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site copy/data lives in src/lib/content.ts and calculator math in src/lib/calc.ts (tested in calc.test.ts) — keeps pages thin and formulas verifiable.
- Public AI files are static assets in public/; regenerate with `bun scripts/generate-ai-files.ts` after route, content or calculator changes so crawlers can read the same information without JavaScript.
- Speaking outlines use shared content and client-side clipboard access with a manual-copy fallback; no server or storage is needed.
- English content uses independent leaf routes with the shared shell selecting its language from the pathname; hreflang pairs only equivalent home introductions, not opposite-direction entry guides.
- Practice-area slots, confirmation slots and the Korea entry guide use shared content; the shared Article wrapper supplies author details to every local column.
- The UK-entry diagnostic lives in src/features/uk-entry-check with a TanStack leaf route; isolate its styles and browser-only storage so existing pages and SSR stay unchanged.
- Diagnostic booking URLs contain summaries but never raw answers or emails; this resolves the brief's conflicting URL-prefill and privacy requirements in favour of data minimisation.
