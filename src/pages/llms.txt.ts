import { llms } from "@/lib/llms";

export const GET = async () => new Response(await llms(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
