interface FeedbackService {
  submitFeedback(text: string): Promise<{ ok: boolean; error?: string }>;
}

interface Env {
  feedback_wall: Fetcher & FeedbackService;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/feedback" && request.method === "POST") {
      try {
        const { text } = (await request.json()) as { text?: string };

        const result = await env.feedback_wall.submitFeedback(text ?? "");

        const status = result.ok ? 200 : 400;
        return Response.json(result, { status });
		
      } catch {
        return Response.json(
          { ok: false, error: "invalid JSON body" },
          { status: 400 },
        );
      }
    }

    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;