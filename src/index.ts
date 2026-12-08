import { respond } from "./echo.ts";

export default {
  fetch(request) {
    // Set by Cloudflare's edge; X-Forwarded-For is client-controlled and deliberately ignored.
    const ip = request.headers.get("CF-Connecting-IP");
    return respond(request.method, new URL(request.url).pathname, ip, request.cf);
  },
} satisfies ExportedHandler;
