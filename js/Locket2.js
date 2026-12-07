// Adapted from itsduyah/ModuleIOS, LocketGoldVer1/Locket2.js.
// Local request header processing only; restricted to Locket User-Agent.
(function () {
    try {
        const original = $request.headers || {};
        const uaKey = Object.keys(original).find(k => k.toLowerCase() === 'user-agent');
        const ua = uaKey ? String(original[uaKey]) : '';
        if (!/^Locket(?:[\/\s]|$)/i.test(ua)) return $done({});
        const headers = Object.assign({}, original);
        for (const key of Object.keys(headers)) {
            if (key.toLowerCase() === 'x-revenuecat-etag') delete headers[key];
        }
        return $done({headers: headers});
    } catch (_) {
        return $done({});
    }
})();
