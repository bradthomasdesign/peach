export const prerender = false;

export async function GET() {
  return new Response(JSON.stringify({
    hasClientId: !!process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    hasClientSecret: !!process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    hasSecret: !!process.env.KEYSTATIC_SECRET,
    hasAppSlug: !!import.meta.env.PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
