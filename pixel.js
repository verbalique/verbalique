/* Meta Pixel for Verbalique.
   The Pixel ID lives in config.js (META_PIXEL_ID). Leave it empty to switch tracking off.
   Events sent: PageView (every page), ViewContent (course previews), InitiateCheckout,
   Purchase (with the amount paid) and Lead (free-lessons sign-up). */
(function () {
  var C = window.EA_CONFIG || {};
  var id = String(C.META_PIXEL_ID || "").trim();
  window.vqTrack = function () {};
  if (!/^\d{6,20}$/.test(id)) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  window.fbq("init", id);
  window.fbq("track", "PageView");

  window.vqTrack = function (event, params, eventId) {
    try { window.fbq("track", event, params || {}, eventId ? { eventID: String(eventId) } : {}); } catch (e) {}
  };

  /* Course previews: /trial/<course>.html */
  var m = location.pathname.match(/\/trial\/([a-z0-9-]+)\.html$/);
  if (m) {
    var p = (C.PRICES && C.PRICES.launch && C.PRICES.launch.course) || {};
    var launch = Date.now() < Date.parse(C.DEADLINE || "2027-01-01T00:00:00+01:00");
    var price = launch ? p.NGN : (C.PRICES && C.PRICES.regular && C.PRICES.regular.course.NGN);
    window.vqTrack("ViewContent", { content_ids: [m[1]], content_type: "product", content_name: document.title, value: price || 0, currency: "NGN" });
  }
})();
