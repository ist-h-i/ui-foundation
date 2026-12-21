/** Single byte ranges allow native audio and video seeking in both fixture servers. */
export function servePlaybackMedia(request, response, body, mime) {
  const headers = {'Accept-Ranges':'bytes', 'Cache-Control':'no-store', 'Content-Type':mime};
  const size = body.length;
  const match = request.method === 'GET' && /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
  if (match && (match[1] || match[2])) {
    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
    if (start > end) {
      response.writeHead(416, {...headers, 'Content-Range':'bytes */' + size}).end();
      return;
    }
    response.writeHead(206, {...headers, 'Content-Range':'bytes ' + start + '-' + end + '/' + size,
      'Content-Length':end - start + 1}).end(body.subarray(start, end + 1));
    return;
  }
  response.writeHead(200, {...headers, 'Content-Length':size}).end(body);
}
