/**
 * sms: deep-link builder that handles the iOS/Android syntax split.
 * iOS Safari only accepts "&" before body; Android accepts "?" and rejects "&".
 * Desktop / unknown platforms get a plain sms: link with no prefilled body
 * (no SMS app to open, but the link stays valid instead of silently breaking).
 */
function detectPlatform(userAgent) {
  const ua = (userAgent || '').toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';
  return 'other';
}

function buildSmsLink({ phone, body, userAgent }) {
  const platform = detectPlatform(userAgent);
  const encodedBody = encodeURIComponent(body || '');
  if (platform === 'ios') return `sms:${phone}&body=${encodedBody}`;
  if (platform === 'android') return `sms:${phone}?body=${encodedBody}`;
  return `sms:${phone}`;
}

module.exports = { detectPlatform, buildSmsLink };
