const { send, getClientIp } = require('../utils/http');

/**
 * Create an in-memory fixed-window rate limiter.
 * @param {{ windowMs?: number, max?: number, message?: string }} options
 */
function createRateLimiter({ windowMs = 60_000, max = 30, message = 'Too many requests, please try again later.' } = {}) {
    const hits = new Map();

    // Periodically prune expired entries to prevent unbounded memory growth
    const timer = setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of hits.entries()) {
            if (now >= entry.resetAt) hits.delete(key);
        }
    }, windowMs);
    if (timer.unref) timer.unref();

    return function checkRateLimit(req, res, keyPrefix = '') {
        const now = Date.now();
        const key = `${keyPrefix}:${getClientIp(req)}`;
        let entry = hits.get(key);
        if (!entry || now >= entry.resetAt) {
            entry = { count: 0, resetAt: now + windowMs };
            hits.set(key, entry);
        }
        entry.count += 1;
        if (entry.count > max) {
            const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
            res.setHeader('Retry-After', String(Math.max(1, retryAfter)));
            send(res, 429, { error: message });
            return false;
        }
        return true;
    };
}

module.exports = { createRateLimiter };
