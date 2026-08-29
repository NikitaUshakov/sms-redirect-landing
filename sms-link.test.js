const test = require('node:test');
const assert = require('node:assert');
const { detectPlatform, buildSmsLink } = require('./sms-link');

const IOS_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';

test('detectPlatform recognizes iOS', () => {
  assert.strictEqual(detectPlatform(IOS_UA), 'ios');
});

test('detectPlatform recognizes Android', () => {
  assert.strictEqual(detectPlatform(ANDROID_UA), 'android');
});

test('detectPlatform falls back to other on desktop', () => {
  assert.strictEqual(detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'other');
});

test('iOS link uses & before body', () => {
  const link = buildSmsLink({ phone: '+15551234567', body: 'Hi there', userAgent: IOS_UA });
  assert.strictEqual(link, 'sms:+15551234567&body=Hi%20there');
});

test('Android link uses ? before body', () => {
  const link = buildSmsLink({ phone: '+15551234567', body: 'Hi there', userAgent: ANDROID_UA });
  assert.strictEqual(link, 'sms:+15551234567?body=Hi%20there');
});

test('body text is URL-encoded, including reserved characters', () => {
  const link = buildSmsLink({ phone: '+15551234567', body: 'A&B? #1', userAgent: IOS_UA });
  assert.strictEqual(link, 'sms:+15551234567&body=A%26B%3F%20%231');
});

test('desktop/unknown platform gets a plain link without a body param', () => {
  const link = buildSmsLink({ phone: '+15551234567', body: 'Hi there', userAgent: 'curl/8.0' });
  assert.strictEqual(link, 'sms:+15551234567');
});
