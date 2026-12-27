// Cover crop changed to right half (a=right). Add a version param to
// /api/img URLs in data JSON so cached center-cropped images expire.
// img.js ignores the unknown v param.
export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  if (res.status !== 200 || !url.pathname.startsWith('/data/') || !url.pathname.endsWith('.json')) {
    return res;
  }
  const text = await res.text();
  const body = text
    .replaceAll('/api/img?', '/api/img?v=2&')
    .replaceAll('\\/api\\/img?', '\\/api\\/img?v=2&');
  if (body === text) return new Response(text, res);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('etag');
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
}
