import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const origin = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const expectIndexable = process.env.EXPECT_INDEXABLE === "true";
const indexablePaths = new Set(["/", "/installation-cuisine-la-rochelle", "/conception-cuisine-3d", "/realisations", "/realisations/cuisine-optimisee", "/notre-approche", "/contact"]);
const paths = [
  "/",
  "/installation-cuisine-la-rochelle",
  "/conception-cuisine-3d",
  "/realisations",
  "/realisations/cuisine-optimisee",
  "/realisations/cuisine-rochefort",
  "/notre-approche",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
];
const titles = new Set();
const links = new Set();
const descriptions = new Set();
for (const path of paths) {
  const r = await fetch(origin + path);
  assert.equal(r.status, 200, path);
  if (!expectIndexable || new URL(origin).hostname !== "www.albireno.fr")
    assert.match(r.headers.get("x-robots-tag") || "", /noindex/, path);
  else if (indexablePaths.has(path))
    assert.doesNotMatch(r.headers.get("x-robots-tag") || "", /noindex/, path);
  const html = await r.text();
  const robots = html.match(/name="robots" content="([^"]+)"/)?.[1] || "";
  if (expectIndexable && indexablePaths.has(path)) {
    assert.match(robots, /(?:^|,\s*)index(?:,|$)/, path);
    assert.doesNotMatch(robots, /noindex/, path);
  } else assert.match(robots, /noindex/, path);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path + " one H1");
  assert.match(html, /<html[^>]*lang="fr"/);
  assert.match(html, /name="description"/);
  assert.doesNotMatch(
    html,
    /Luna|LUNA|NOM DE MARQUE|33781844419|Suzanne Lenglen/,
  );
  assert.doesNotMatch(html, /lazoya-beauty-center|5a59999f-0640/);
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description), "unique description " + path);
  descriptions.add(description);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical?.replace(/\/$/, ""), `https://www.albireno.fr${path}`.replace(/\/$/, ""), "canonical " + path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title);
  assert.ok(!titles.has(title), "unique title " + path);
  titles.add(title);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (!m[1].startsWith("/_next")) links.add(m[1]);
  }
  console.log("PASS " + path);
}
for (const path of links) {
  assert.equal((await fetch(origin + path)).status, 200, "link " + path);
}
const robots = await (await fetch(origin + "/robots.txt")).text();
assert.match(robots, /Allow: \/\n/);
assert.match(robots, /Disallow: \/api\//);
assert.doesNotMatch(robots, /Disallow: \/\n/);
const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
assert.equal((sitemap.match(/<loc>/g) || []).length, expectIndexable ? indexablePaths.size * 3 : 0);
const assets = JSON.parse(await readFile(new URL("../public/images/asset-manifest.json", import.meta.url), "utf8"));
for (const asset of assets) assert.equal((await fetch(origin + asset.src)).status, 200, asset.src);
const avif = await fetch(origin + "/_next/image?url=%2Fimages%2Fprojects%2Fkitchen%2Fcuisine-01.webp&w=640&q=75", { headers: { Accept: "image/avif" } });
assert.equal(avif.status, 200);
assert.match(avif.headers.get("content-type"), /image\/avif/);
assert.equal((await fetch(origin + "/does-not-exist")).status, 404);
assert.equal((await fetch(origin + "/opengraph-image")).status, 200);
assert.equal(
  (await fetch(origin + "/realisations/lazoya-beauty-center")).status,
  404,
);
for (const old of [
  "/renovation-interieure-la-rochelle",
  "/mobilier-sur-mesure",
  "/amenagement-professionnel",
  "/montage-meubles-la-rochelle",
])
  assert.equal((await fetch(origin + old)).status, 404);
const payload = {name:"Client test",phone:"0600000000",email:"",postcode:"17000",projectType:"installation",comments:"",consent:true};
for (const [from,to] of Object.entries({"/renovation-cuisine-la-rochelle":"/installation-cuisine-la-rochelle","/reparation-cuisine-la-rochelle":"/installation-cuisine-la-rochelle","/optimisation-petite-cuisine":"/conception-cuisine-3d"})) {
 const r=await fetch(origin+from,{redirect:"manual"});assert.equal(r.status,308);assert.ok(r.headers.get("location").endsWith(to));
}
assert.equal((await fetch(origin+"/simulateur-pose-cuisine")).status,200,"production estimator route");
for(const prefix of ["","/en","/ar"])for(const suffix of ["","/planner"]){const r=await fetch(origin+prefix+"/testing"+suffix,{redirect:"manual"});assert.equal(r.status,308);assert.equal(r.headers.get("location"),prefix+"/simulateur-pose-cuisine");}
for(const prefix of ["","/en","/ar"]){const r=await fetch(origin+prefix+"/devis",{redirect:"manual"});assert.equal(r.status,308);assert.equal(r.headers.get("location"),prefix+"/contact");}
const verification=await fetch(origin+"/google4b9b87ef974dde9f.html");assert.equal(verification.status,200);assert.equal(await verification.text(),"google-site-verification: google4b9b87ef974dde9f.html");
const post = (data, headers = {}) =>
  fetch(origin + "/api/devis", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });
assert.equal(
  (await post(payload, { Origin: "https://attacker.example" })).status,
  403,
);
assert.equal(
  (await post(payload, { "Content-Type": "text/plain" })).status,
  415,
);
assert.equal((await post("{")).status, 400);
assert.equal((await post({ ...payload, consent: false })).status, 400);
assert.equal((await post({ ...payload, website: "spam" })).status, 400);
assert.equal((await post("x".repeat(3_000_001))).status, 413);
assert.equal(
  (await post(payload)).status,
  process.env.EXPECT_MAIL_READY === "true" ? 400 : 503,
  "missing anti-spam token or unconfigured delivery must never claim success",
);
console.log(
  `PASS: ${paths.length} pages, ${links.size} internal targets, ${assets.length} assets, AVIF negotiation, ${expectIndexable ? "approved indexing" : "preview noindex"}, 404, social image, and API validation/fail-closed checks.`,
);
