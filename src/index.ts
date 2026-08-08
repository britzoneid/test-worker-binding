/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

interface FeedbackService {
  submitFeedback(text: string): Promise<{ ok: boolean; error?: string }>;
}

interface Env {
  feedback_wall: Fetcher & FeedbackService;
  FEEDBACK_ROOM: DurableObjectNamespace;
}

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname === "/api/feedback") {
			const { text } = (await request.json()) as { text: string }
			const result = await env.feedback_wall.submitFeedback(text)
		}
		return new Response("Hello World!");
	},
} satisfies ExportedHandler<Env>;
