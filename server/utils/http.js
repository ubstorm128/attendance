/**
 * Apply standard security headers to an HTTP response.
 * @param {import('http').ServerResponse} res
 */
function setSecurityHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

/**
 * Send a JSON HTTP response.
 * @param {import('http').ServerResponse} res
 * @param {number} status
 * @param {unknown} data
 */
function send(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

/**
 * Read and parse a JSON request body (up to 1 MB).
 * @param {import('http').IncomingMessage} req
 * @returns {Promise<Record<string, any>>}
 */
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
            if (body.length > 1e6) {
                req.destroy();
                reject(new Error('Request body too large'));
            }
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                resolve({});
            }
        });
        req.on('error', reject);
    });
}

/**
 * Extract client IP address from request headers or socket.
 * @param {import('http').IncomingMessage} req
 * @returns {string}
 */
function getClientIp(req) {
    const fwd = req.headers['x-forwarded-for'];
    if (typeof fwd === 'string' && fwd.trim()) {
        return fwd.split(',')[0].trim();
    }
    return req.socket?.remoteAddress || 'unknown';
}

module.exports = { send, readBody, getClientIp, setSecurityHeaders };
