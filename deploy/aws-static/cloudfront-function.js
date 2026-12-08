/**
 * CloudFront Function (viewer-request) — clean URLs for the static export.
 *
 * `next build` with output:"export" and trailingSlash:false emits flat files:
 * about-us.html, nsop.html, index.html. Visitors ask for /about-us. S3's REST
 * endpoint has no index-document behaviour (only the website endpoint does, and
 * that cannot be locked down with OAC), so the mapping has to happen here.
 *
 *   /                 -> /index.html
 *   /about-us         -> /about-us.html
 *   /about-us/        -> /about-us.html
 *   /_next/static/... -> unchanged  (has an extension)
 *   /api/contact      -> unchanged  (different cache behaviour, goes to Lambda)
 *
 * CloudFront Functions bill 2M invocations/month free and run in ~1ms, which is
 * why this is not Lambda@Edge — that is billed from the first request.
 *
 * Note this is CloudFront Functions' JS runtime, not Node: no async, no
 * require, ES5-ish only. Keep it simple.
 */
/**
 * Pages from the previous cPanel site that Google still has indexed. They 404
 * here, which throws away whatever authority they had and leaves dead results
 * in search until Google drops them; a 301 passes that authority to the
 * nearest current page instead.
 *
 * Keys are lower-cased; the lookup lower-cases the incoming path, because the
 * old site used mixed case (/FAQ.html, /Testimonials.html).
 */
var RETIRED = {
  "/faq.html": "/contact-us",
  "/home.html": "/",
  "/services.html": "/",
  "/career.html": "/contact-us",
  "/careers.html": "/contact-us",
  "/testimonials.html": "/about-us",
  "/index.html": "/",
  "/about.html": "/about-us",
  "/contact.html": "/contact-us",
  "/courses.html": "/ato-gto",
  "/gallery.html": "/about-us",
};

function handler(event) {
  var request = event.request;
  var uri = request.uri;

  var retired = RETIRED[uri.toLowerCase()];
  if (retired) {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: { location: { value: "https://www.polarisaviation.in" + retired } },
    };
  }

  // Canonical host is www, matching siteConfig.url in src/config/site.ts.
  // CloudFront has no built-in apex redirect, so it happens here — before the
  // URI rewriting below, so the redirect target keeps the original path.
  var host = request.headers.host && request.headers.host.value;
  if (host === "polarisaviation.in") {
    var qs = "";
    if (request.querystring) {
      // querystring is an object keyed by parameter name.
      var parts = [];
      for (var k in request.querystring) {
        parts.push(k + "=" + request.querystring[k].value);
      }
      if (parts.length) qs = "?" + parts.join("&");
    }
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: { location: { value: "https://www.polarisaviation.in" + uri + qs } },
    };
  }

  // Anything with a file extension is a real object in the bucket.
  if (uri.match(/\.[a-zA-Z0-9]+$/)) {
    return request;
  }

  // The Lambda behaviour is matched by path pattern before this runs, but be
  // explicit so a future behaviour change cannot silently rewrite it to
  // /api/contact.html.
  if (uri.indexOf("/api/") === 0) {
    return request;
  }

  if (uri === "/" || uri === "") {
    request.uri = "/index.html";
    return request;
  }

  // Drop a single trailing slash, then append .html.
  if (uri.endsWith("/")) {
    uri = uri.slice(0, -1);
  }

  request.uri = uri + ".html";
  return request;
}
