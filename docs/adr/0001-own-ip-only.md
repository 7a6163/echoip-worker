# Answer only the visitor's own IP; no arbitrary IP lookup

echoip supports `?ip=` lookups for any IP, but that needs a bundled GeoIP database (licensing, size capped by the Worker bundle limit, regular updates). We answer only the Visitor IP and take all location and network data from what Cloudflare attaches to the request, so no database is needed. Adding arbitrary IP lookup back would bring those database costs back.
