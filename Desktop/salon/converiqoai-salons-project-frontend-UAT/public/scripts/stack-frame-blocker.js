(function () {
    'use strict';
    // Immediately block __nextjs_original-stack-frames requests
    var originalFetch = window.fetch;
    var originalXHROpen = XMLHttpRequest.prototype.open;
    var originalXHRSend = XMLHttpRequest.prototype.send;

    var stackFrameCache = new Map();
    var requestCount = 0;
    var MAX_REQUESTS = 3; // Allow only 3 requests total, then block completely
    var BLOCK_DURATION = 60000; // Block for 60 seconds after max requests
    var blockUntil = 0;

    function extractUrl(input) {
        if (typeof input === 'string') return input;
        if (input instanceof Request) return input.url;
        if (input && typeof input === 'object') return input.url || String(input);
        return '';
    }

    function isStackFrameRequest(url) {
        return String(url).includes('__nextjs_original-stack-frames');
    }

    function shouldBlockStackFrameRequest() {
        var now = Date.now();

        // If we're in a blocking period, continue blocking
        if (now < blockUntil) {
            return true;
        }

        // If we've exceeded max requests, start blocking period
        if (requestCount >= MAX_REQUESTS) {
            blockUntil = now + BLOCK_DURATION;
            return true;
        }

        return false;
    }

    function getCachedResponse(url) {
        var cached = stackFrameCache.get(url);
        if (cached && Date.now() - cached.time < 30000) { // 30 second cache
            return cached.data;
        }
        return null;
    }

    function cacheResponse(url, data) {
        stackFrameCache.set(url, {
            data: data,
            time: Date.now()
        });
        // Limit cache size
        if (stackFrameCache.size > 3) {
            var firstKey = Array.from(stackFrameCache.keys())[0];
            stackFrameCache.delete(firstKey);
        }
    }

    // Intercept fetch requests
    window.fetch = function () {
        var args = Array.prototype.slice.call(arguments);
        var url = extractUrl(args[0]);

        if (isStackFrameRequest(url)) {
            // Check if we should block
            if (shouldBlockStackFrameRequest()) {
                var cached = getCachedResponse(url);
                if (cached) {
                    return Promise.resolve(new Response(cached, {
                        status: 200,
                        headers: { 'Content-Type': 'application/json' }
                    }));
                }
                return Promise.resolve(new Response('{}', {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                }));
            }

            // Check cache first
            var cachedData = getCachedResponse(url);
            if (cachedData) {
                return Promise.resolve(new Response(cachedData, {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                }));
            }

            requestCount++;

            // Make the request and cache it
            return originalFetch.apply(this, args).then(function (response) {
                if (response.ok) {
                    return response.clone().json().then(function (data) {
                        cacheResponse(url, JSON.stringify(data));
                        return new Response(JSON.stringify(data), {
                            status: 200,
                            headers: { 'Content-Type': 'application/json' }
                        });
                    }).catch(function () {
                        return new Response('{}', {
                            status: 200,
                            headers: { 'Content-Type': 'application/json' }
                        });
                    });
                }
                return response;
            }).catch(function () {
                return new Response('{}', {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                });
            });
        }

        return originalFetch.apply(this, args);
    };

    // Intercept XMLHttpRequest
    XMLHttpRequest.prototype.open = function (method, url) {
        this._url = url;
        return originalXHROpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function () {
        var self = this;
        if (this._url && isStackFrameRequest(this._url)) {
            if (shouldBlockStackFrameRequest()) {
                var cached = getCachedResponse(this._url);
                var responseText = cached || '{}';
                Object.defineProperty(this, 'responseText', { value: responseText, writable: false });
                Object.defineProperty(this, 'status', { value: 200, writable: false });
                Object.defineProperty(this, 'readyState', { value: 4, writable: false });
                if (this.onreadystatechange) {
                    this.onreadystatechange();
                }
                return;
            }

            var cachedXHR = getCachedResponse(this._url);
            if (cachedXHR) {
                Object.defineProperty(this, 'responseText', { value: cachedXHR, writable: false });
                Object.defineProperty(this, 'status', { value: 200, writable: false });
                Object.defineProperty(this, 'readyState', { value: 4, writable: false });
                if (this.onreadystatechange) {
                    this.onreadystatechange();
                }
                return;
            }

            requestCount++;
        }

        return originalXHRSend.apply(this, arguments);
    };
})();
