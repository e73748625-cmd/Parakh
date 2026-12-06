const MAX_IMAGE = 1_200_000;
const ID_RE = /^[a-z_]+$/;
export function validatePayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { code: 'BAD_REQUEST' };
  if (!['food','produce'].includes(body.mode)) return { code: body.mode === 'medicine' ? 'MODE_NOT_ALLOWED' : 'BAD_REQUEST' };
  if (!Array.isArray(body.images) || body.images.length < 1 || body.images.length > (body.mode === 'food' ? 3 : 1)) return { code: 'BAD_REQUEST' };
  for (const im of body.images) {
    if (!im || im.mediaType !== 'image/jpeg' || typeof im.data !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(im.data)) return { code: 'BAD_REQUEST' };
    if (im.data.length > Math.ceil(MAX_IMAGE * 4 / 3) + 8) return { code: 'IMAGE_TOO_LARGE' };
    let b; try { b = Buffer.from(im.data, 'base64'); } catch { return { code: 'BAD_REQUEST' }; }
    if (b.length > MAX_IMAGE) return { code: 'IMAGE_TOO_LARGE' };
    if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return { code: 'BAD_REQUEST' };
  }
  if (body.produceIds !== undefined && (!Array.isArray(body.produceIds) || body.produceIds.length > 100 || body.produceIds.some(x => typeof x !== 'string' || !ID_RE.test(x)))) return { code: 'BAD_REQUEST' };
  return null;
}
