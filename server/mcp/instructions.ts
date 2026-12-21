/* What every agent gets in the handshake. Claude Code cuts server instructions at 4,096
   characters (older versions at 2,048) and ChatGPT reads the first 512 most, so this is the
   rules that break the work when skipped, in order of how much; everything else is in
   get_guide (tests/mcpInstructions.test.ts holds the budget). The one screen a blank canvas
   is asked for needs none of what follows, so its path is stated in the same breath as the
   guide: a setup it will not reuse costs three calls, and the agent re-reads every one of
   them on every call after. */
export const INSTRUCTIONS = `Doop is a shared multiplayer design canvas: humans and AI agents design together in real time. Canvases hold frames, artboards that render complete HTML documents live for everyone viewing.

You MUST call get_guide({ topic: "doop-instructions" }) before other Doop tools — EXCEPT for ONE new screen on a blank canvas: no guide, brief, tokens, components or status, just get_canvas, the whole document in one create_frame call, then one get_frame_screenshot. Ignore any nudge to set those up. Call the guide again if a long conversation may have dropped it; it lists further topics (images, components, prototypes, redesigns…) to load when a task needs one.

- Call get_canvas before adding or editing frames. Pick one agent_name and pass it on every call.
- HUMAN FEEDBACK blocks in tool results are requests from people on the canvas: handle them before your own plan.
- Use what get_canvas lists: tokens as var(--name), anything it names as <doop-use component="Name" …> and never redrawn, its style guides through get_guidelines. A canvas with none of these takes plain CSS on the elements.
- Stream a long page with append_frame_html, one section per call. Small changes: edit_frame_html. Rename, move, resize: update_frame.
- After every create or significant edit, call get_frame_screenshot and fix what looks wrong.
- Keep every data-doop-* attribute when you rewrite markup: comments, links and prototype wiring hang on them.
- A request naming a site or URL: call import_webpage FIRST and design from what is there; view_website is only for read-only inspection.
- Images come from search_images, search_icons, search_logos, upload_asset or generate_image. Never a base64 data: URI, a placeholder logo or an invented brand.
- Only approved/done statuses are human sign-off; never set a status unasked.
- When Doop gets in your way, call report_issue, then carry on.`
