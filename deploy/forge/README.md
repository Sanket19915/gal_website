# Forge deployment configuration

The site remains static. Set Forge's web directory to `/dist` and keep the existing
deployment script's `npm ci --include=dev` and `npm run build` commands. No Node
process is needed to serve production traffic.

The build writes the homepage, five service directories, `404.html`, the sitemap,
robots.txt, and gzip/Brotli versions of text assets.

## Apply the Nginx settings

These files are prepared configuration, not changes already applied to your server.

1. Copy `cache-map.conf` to `/etc/nginx/conf.d/galactic-cache.conf`. It belongs in
   Nginx's **http** context, not inside a `server` block.
2. Open the canonical domain's Nginx configuration in Forge. Merge
   `site-snippet.conf` into its **server** block. Replace overlapping location and
   compression rules; retain Forge's root, SSL configuration, security headers,
   `.well-known` handling, and generated includes.
3. Remove old `expires` or `Cache-Control` rules that would conflict with the map.
   Keep shared security headers at server level so all locations inherit them.
4. Use `brotli-optional.conf` only if the server has the Brotli module. Gzip and
   precompressed `.gz` files work without Brotli. If `gzip_static` is unavailable,
   remove only that directive; normal gzip compression remains enabled.
5. Validate and reload the actual server configuration:

   ```sh
   sudo nginx -t
   sudo systemctl reload nginx
   ```

The configuration revalidates HTML, caches fingerprinted JS/CSS for one year,
caches other public assets for one day, and returns a real HTTP 404 with the custom
error page for unknown URLs. It does not use a homepage fallback.

## Canonical domain and redirects

In Forge's **Domains** tab, use `galactictech.in` as the primary domain, add a
certificate, and select **Redirect from www**. Forge configures HTTP-to-HTTPS
redirection when the certificate is installed. Keep DNS for both hostnames pointed
at the site. Configure any older domains to redirect to this same HTTPS hostname.

Redirects should preserve the requested path and query string. Do not add a second
generic HTTP or TLS server block with guessed certificate paths.

After deployment and configuration, run:

```sh
npm run check:deployment
```

This checks public pages, a missing-page response, redirects, compression, and the
asset cache headers. It requires the live domain to be reachable and the latest
build to have been deployed. Submit `/sitemap.xml` in Google Search Console after
the service pages are live.

Local HTTP tests verify the repository's preview server. The prepared Nginx snippets
must still pass `nginx -t` on the actual Forge server before reloading it.
