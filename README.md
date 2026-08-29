# SMS redirect landing page

Drop-in page for a Google-ad landing flow: visitor taps the ad, lands here,
and gets pushed straight into their phone's default SMS app with the
business number and a preset message already filled in.

## The gotcha this solves

`sms:` links are not consistent across platforms:

- **iOS Safari** only accepts `sms:+1555...&body=...` (ampersand before `body`).
  Using `?` there either drops the body or fails silently on some iOS versions.
- **Android** wants `sms:+1555...?body=...` (question mark, standard query
  string syntax). Using `&` on Android can break the same way in reverse.
- Desktop / anything else has no SMS app to open, so the page falls back to a
  plain `sms:` link instead of guessing.

`sms-link.js` picks the right syntax from `navigator.userAgent` and URL-encodes
the message so punctuation in the prefilled text (`&`, `?`, `#`) can't break
the link. `sms-link.test.js` pins this behavior (`node --test`, 7/7 passing).

## Using it

1. Edit `PHONE` and `MESSAGE` at the top of the `<script>` block in `index.html`.
2. Drop the file in as a Wix custom HTML embed / page, or host it standalone
   and point the Google ad at its URL.
3. By default the page auto-redirects into the SMS app on load (matches "tap
   and land straight in the composer"). Append `?autoredirect=0` to the URL to
   require a manual tap on the button instead, if that tests better.

## Testing notes (what to verify on real devices before going live)

- iOS Safari, iOS Chrome: confirm the SMS composer opens with the number and
  message prefilled, and that redirecting from the ad's in-app browser
  (Google Ads click often opens in an in-app WebView first) doesn't block the
  `sms:` scheme, some in-app browsers require the visitor to tap "Open in
  Safari" first, which this page can't control.
- Android Chrome, Samsung Internet: same check, watch for Samsung Internet
  sometimes routing `sms:` links through a chooser dialog instead of opening
  the default app directly, that's expected Android behavior, not a bug here.
- Confirm the fallback hint shows correctly on desktop instead of a dead link.
