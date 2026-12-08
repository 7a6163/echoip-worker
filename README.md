# echoip-worker

Look up your own public IP from a Cloudflare Worker. Paths and JSON fields are compatible with [echoip](https://github.com/mpolden/echoip).

```sh
curl echo.2ac.io            # your IP
curl -4 echo.2ac.io         # force IPv4 (-6 forces IPv6)
curl echo.2ac.io/json
```

| Path | Returns |
|---|---|
| `/`, `/ip` | IP address |
| `/country` | Country name in English |
| `/country-iso` | ISO country code (`T1` for Tor) |
| `/city` | City |
| `/coordinates` | `latitude,longitude` |
| `/asn` | ASN, e.g. `AS3462` |
| `/json` | All fields; missing ones are omitted |

Plain-text paths return 404 when the value is unknown. Location data is Cloudflare's estimate. See [GLOSSARY.md](GLOSSARY.md) for terms and [docs/adr](docs/adr) for design decisions.

```sh
npm test         # unit tests
npm run check    # type check
npm run dev      # run locally
npm run deploy   # deploy to echo.2ac.io
```
