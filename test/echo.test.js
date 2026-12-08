import { test } from "node:test";
import assert from "node:assert/strict";
import { respond } from "../src/echo.ts";

const taipei = {
  country: "TW",
  region: "Taipei City",
  regionCode: "TPE",
  city: "Taipei",
  latitude: "25.0478",
  longitude: "121.5319",
  timezone: "Asia/Taipei",
  asn: 3462,
  asOrganization: "Chunghwa Telecom",
};

const get = (path, cf = taipei, ip = "203.0.113.7") => respond("GET", path, ip, cf);

test("/ and /ip return the visitor IP as one line, uncached", async () => {
  for (const path of ["/", "/ip"]) {
    const res = get(path);
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "203.0.113.7\n");
    assert.equal(res.headers.get("Cache-Control"), "no-store");
    assert.equal(res.headers.get("Content-Type"), "text/plain; charset=utf-8");
  }
});

test("single-value routes", async () => {
  assert.equal(await get("/country").text(), "Taiwan\n");
  assert.equal(await get("/country-iso").text(), "TW\n");
  assert.equal(await get("/city").text(), "Taipei\n");
  assert.equal(await get("/coordinates").text(), "25.0478,121.5319\n");
  assert.equal(await get("/asn").text(), "AS3462\n");
});

test("/json uses echoip field names and numeric coordinates", async () => {
  const res = get("/json");
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await res.json(), {
    ip: "203.0.113.7",
    country: "Taiwan",
    country_iso: "TW",
    region_name: "Taipei City",
    region_code: "TPE",
    city: "Taipei",
    latitude: 25.0478,
    longitude: 121.5319,
    time_zone: "Asia/Taipei",
    asn: "AS3462",
    asn_org: "Chunghwa Telecom",
  });
});

test("missing values: 404 on text routes, omitted from JSON", async () => {
  const cf = { country: "TW", city: "" };
  assert.equal(get("/city", cf).status, 404);
  assert.equal(get("/coordinates", cf).status, 404);
  assert.equal(get("/asn", cf).status, 404);
  assert.deepEqual(await get("/json", cf).json(), { ip: "203.0.113.7", country: "Taiwan", country_iso: "TW" });
  assert.equal(get("/ip", {}, null).status, 404);
});

test("XX means unknown country", async () => {
  assert.equal(get("/country", { country: "XX" }).status, 404);
  assert.equal(get("/country-iso", { country: "XX" }).status, 404);
  assert.deepEqual(await get("/json", { country: "XX" }).json(), { ip: "203.0.113.7" });
});

test("T1 (Tor) keeps its code but has no country name", async () => {
  assert.equal(await get("/country-iso", { country: "T1" }).text(), "T1\n");
  assert.equal(get("/country", { country: "T1" }).status, 404);
});

test("unknown path is 404, non-GET/HEAD is 405", () => {
  assert.equal(get("/nope").status, 404);
  assert.equal(respond("HEAD", "/", "203.0.113.7", taipei).status, 200);
  const res = respond("POST", "/", "203.0.113.7", taipei);
  assert.equal(res.status, 405);
  assert.equal(res.headers.get("Allow"), "GET, HEAD");
});
