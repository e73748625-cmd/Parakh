export const config = { path: '/api/health' };
export default async function health() {
  return Response.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL), version: '1.0.0', time: new Date().toISOString() }, { headers: { 'Cache-Control': 'no-store' } });
}
