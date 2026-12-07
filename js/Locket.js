// Adapted from itsduyah/ModuleIOS, LocketGoldVer1/Locket.js.
// Local response processing only. No network requests or persistent storage.
(function () {
    try {
        const headers = $request.headers || {};
        const uaKey = Object.keys(headers).find(k => k.toLowerCase() === 'user-agent');
        const ua = uaKey ? String(headers[uaKey]) : '';
        if (!/^Locket(?:[\/\s]|$)/i.test(ua)) return $done({});

        if (typeof $response.body !== 'string') return $done({});
        const data = JSON.parse($response.body);
        const subscriber = data && data.subscriber;
        if (!subscriber || !subscriber.subscriptions || !subscriber.entitlements ||
            typeof subscriber.subscriptions !== 'object' ||
            typeof subscriber.entitlements !== 'object' ||
            Array.isArray(subscriber.subscriptions) || Array.isArray(subscriber.entitlements)) {
            return $done({});
        }

        const product = 'com.locket02.premium.yearly';
        const expiry = '2099-12-18T01:04:17Z';
        const purchased = '2026-11-21T05:04:17Z';
        subscriber.subscriptions[product] = {
            is_sandbox: false,
            ownership_type: 'PURCHASED',
            billing_issues_detected_at: null,
            period_type: 'normal',
            expires_date: expiry,
            grace_period_expires_date: null,
            unsubscribe_detected_at: null,
            original_purchase_date: '2026-11-21T05:04:18Z',
            purchase_date: purchased,
            store: 'app_store'
        };
        subscriber.entitlements.Gold = {
            grace_period_expires_date: null,
            purchase_date: purchased,
            product_identifier: product,
            expires_date: expiry
        };
        return $done({body: JSON.stringify(data)});
    } catch (_) {
        return $done({});
    }
})();
