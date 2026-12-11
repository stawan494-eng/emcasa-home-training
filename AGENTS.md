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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The landing page was imported from GitHub repo stawan494-eng/emcasa.treino (Google AI Studio, Vite); its content lives in src/data/landingContent.ts and sections in src/components. Why: keep text edits in one data file.

- Keep the purchase destination in `CHECKOUT_URL` in `src/data/landingContent.ts`; purchase CTAs are external anchors with new-tab isolation, so all sections share one destination without modal state.
- Use pointer capture for testimonial press-and-hold pause, releasing on pointer up, cancellation, capture loss or blur; this prevents a pause sticking when release happens outside the cube.

- Offer card images opt into `protectInteractions` to disable native drag, hit testing and touch callout while retaining alt text; keep this protection scoped to offers so testimonial interactions remain unchanged.
