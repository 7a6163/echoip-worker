# echoip-worker

A service that tells visitors their own public IP, with its approximate location and network. It answers "who am I", never lookups for arbitrary IPs.

## Language

**Visitor IP**:
The source IP of the connection as seen by Cloudflare's edge. Behind a VPN or proxy, this is the exit IP.
_Avoid_: Client IP, real IP, forwarded IP

**Visitor Info**:
The Visitor IP together with Cloudflare's estimate of its location (country, region, city, coordinates, time zone) and network (ASN, organization name). An estimate, not authoritative data.
_Avoid_: Geo data, IP info, location
