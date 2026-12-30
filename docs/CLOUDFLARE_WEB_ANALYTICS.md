# Cloudflare Web Analytics

The site loads the Cloudflare Web Analytics beacon only after a visitor chose "Allow" in the
cookie notice, and only when the build variable `NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN`
is present. When the variable is missing, the beacon is never emitted.

## Activate it

1. In Cloudflare, open **Web Analytics** and add the relevant hostname.
2. Use the manual JavaScript setup so the existing hosting and DNS configuration remain unchanged.
3. Set the site token in the environment used for the static build:

   ```text
   NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN=your-site-token
   ```

4. Run `npm run build` and deploy the resulting `out/` directory.

Do not commit the token or a local `.env` file. Only one Web Analytics beacon should be active:
do not enable Cloudflare's automatic injection in addition to the beacon included by this app.

The choice is stored per scope (`site`, `app:{slug}`) in the first-party cookie
`gv_cookie_notice_*` as `<notice version>-yes` or `<notice version>-no` for up to 180 days and
logged through `/consent/log.php` as `accept_all` or `reject_all`. The older opt-out cookie
`gv_analytics_optout` is no longer written but still counts as "no". Raise `NOTICE_VERSION` in
`src/lib/cloudflareWebAnalytics.ts` when the notice changes in substance; everyone is asked again.

A loaded beacon survives client-side navigation. Links into a scope without consent therefore
trigger a full page load, and withdrawing consent reloads the page.

## Verify the deployment

After deployment, open the site with browser developer tools. Before a choice and after
"Decline" there must be no request to Cloudflare. After "Allow" the beacon loads from `https://static.cloudflareinsights.com/beacon.min.js`. Cloudflare's dashboard should start
showing data after the first page views with consent. Numbers cover
consenting visitors only and are therefore lower than before the switch to opt-in.

The main English and German privacy statements, as well as the app landing-page privacy text,
describe this integration and link to Cloudflare's current Privacy Policy and Data Processing
Addendum.
