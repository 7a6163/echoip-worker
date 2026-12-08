type Cf = Partial<IncomingRequestCfProperties>;
type VisitorInfo = Record<string, string | number>;

const NO_STORE = { "Cache-Control": "no-store" };
const regionNames = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });

// Field names follow echoip's /json so existing clients keep working.
function visitorInfo(ip: string | null, cf: Cf = {}): VisitorInfo {
  const country: string | undefined = cf.country; // widened: Cloudflare sends XX, absent from its types
  const iso = country === "XX" ? undefined : country; // XX = Cloudflare could not tell
  const info = {
    ip,
    country: iso && /^[A-Z]{2}$/.test(iso) ? regionNames.of(iso) : undefined, // T1 (Tor) has no name
    country_iso: iso,
    region_name: cf.region,
    region_code: cf.regionCode,
    zip_code: cf.postalCode,
    city: cf.city,
    latitude: cf.latitude ? Number(cf.latitude) : undefined,
    longitude: cf.longitude ? Number(cf.longitude) : undefined,
    time_zone: cf.timezone,
    asn: cf.asn ? `AS${cf.asn}` : undefined,
    asn_org: cf.asOrganization,
  };
  return Object.fromEntries(Object.entries(info).filter(([, v]) => v != null && v !== "")) as VisitorInfo;
}

const textRoutes: Record<string, (i: VisitorInfo) => string | number | undefined> = {
  "/": (i) => i.ip,
  "/ip": (i) => i.ip,
  "/country": (i) => i.country,
  "/country-iso": (i) => i.country_iso,
  "/city": (i) => i.city,
  "/coordinates": (i) => (i.latitude !== undefined && i.longitude !== undefined ? `${i.latitude},${i.longitude}` : undefined),
  "/asn": (i) => i.asn,
};

export function respond(method: string, path: string, ip: string | null, cf?: Cf): Response {
  if (method !== "GET" && method !== "HEAD") return text("method not allowed", 405, { Allow: "GET, HEAD" });
  const info = visitorInfo(ip, cf);
  if (path === "/json") return Response.json(info, { headers: NO_STORE });
  const value = textRoutes[path]?.(info);
  return value === undefined ? text("not found", 404) : text(String(value), 200);
}

function text(body: string, status: number, extra?: Record<string, string>): Response {
  return new Response(`${body}\n`, {
    status,
    headers: { ...NO_STORE, "Content-Type": "text/plain; charset=utf-8", ...extra },
  });
}
