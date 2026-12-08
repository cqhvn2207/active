// Experimental native caption text customization, response-only.
// No outbound requests, request body access, persistent storage or logging.
(function () {
  var TEXT = '🐐 SIUUUUUU! ⚽';
  try {
    if (typeof $request === 'undefined' || !$request ||
        !/^https:\/\/api\.locketcamera\.com\/generateCaption(?:\?.*)?$/.test(String($request.url || '')) ||
        typeof $response === 'undefined' || !$response ||
        typeof $response.body !== 'string') return $done({});
    var payload = JSON.parse($response.body);
    var result = payload && payload.result;
    function plain(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
    if (!plain(result) || (result.status !== undefined && result.status !== 200 && result.status !== '200')) return $done({});
    var changed = false;
    // Only edit existing, recognized caption text fields. Do not invent response schemas.
    // Quotation arrays are intentionally not rewritten to avoid false attribution.
    function update(o) {
      if (!plain(o) || Array.isArray(o.quotes)) return;
      ['headline', 'caption', 'text', 'output_text'].forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(o, k) && typeof o[k] === 'string' && o[k].trim()) {
          o[k] = TEXT;
          changed = true;
        }
      });
    }
    // Preserve the original response structure, identifiers, metadata and status.
    update(result);
    update(result.data);
    return $done(changed ? {body: JSON.stringify(payload)} : {});
  } catch (_) { return $done({}); }
})();
