const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createRateLimiter } = require('../server/middleware/rateLimit');
const { createAuthMiddleware } = require('../server/middleware/auth');
const { setSecurityHeaders } = require('../server/utils/http');

function mockReq(headers = {}, remoteAddress = '127.0.0.1') {
    return { headers, socket: { remoteAddress } };
}

function mockRes() {
    const res = {
        statusCode: null,
        headers: {},
        body: null,
        setHeader(k, v) { this.headers[k] = v; },
        writeHead(status, hdrs = {}) {
            this.statusCode = status;
            Object.assign(this.headers, hdrs);
        },
        end(data) {
            this.body = data ? JSON.parse(data) : null;
        }
    };
    return res;
}

describe('rateLimit middleware', () => {
    it('allows requests up to max and blocks with 429 afterwards', () => {
        const limiter = createRateLimiter({ windowMs: 10_000, max: 2, message: 'Slow down' });
        const req = mockReq({}, '10.0.0.1');

        const res1 = mockRes();
        assert.equal(limiter(req, res1, 'login'), true);

        const res2 = mockRes();
        assert.equal(limiter(req, res2, 'login'), true);

        const res3 = mockRes();
        assert.equal(limiter(req, res3, 'login'), false);
        assert.equal(res3.statusCode, 429);
        assert.equal(res3.body.error, 'Slow down');
        assert.ok(res3.headers['Retry-After']);
    });

    it('tracks different IPs independently', () => {
        const limiter = createRateLimiter({ windowMs: 10_000, max: 1 });
        assert.equal(limiter(mockReq({}, '10.0.0.2'), mockRes(), 'login'), true);
        assert.equal(limiter(mockReq({}, '10.0.0.3'), mockRes(), 'login'), true);
    });
});

describe('auth middleware', () => {
    const auth = createAuthMiddleware({ jwtSecret: 'test-secret', pool: null });

    it('signs and verifies a valid JWT', () => {
        const token = auth.signToken({ role: 'teacher', teacherId: 't1' });
        const payload = auth.verifyToken(mockReq({ authorization: `Bearer ${token}` }));
        assert.equal(payload.role, 'teacher');
        assert.equal(payload.teacherId, 't1');
    });

    it('rejects missing or invalid tokens on authenticate()', () => {
        const res1 = mockRes();
        assert.equal(auth.authenticate(mockReq(), res1), null);
        assert.equal(res1.statusCode, 401);

        const studentToken = auth.signToken({ type: 'student', enrollment: 'BCA001' });
        const res2 = mockRes();
        assert.equal(auth.authenticate(mockReq({ authorization: `Bearer ${studentToken}` }), res2), null);
        assert.equal(res2.statusCode, 401);
    });

    it('enforces admin role on authenticateAdmin()', () => {
        const teacherToken = auth.signToken({ role: 'teacher', teacherId: 't1' });
        const res1 = mockRes();
        assert.equal(auth.authenticateAdmin(mockReq({ authorization: `Bearer ${teacherToken}` }), res1), null);
        assert.equal(res1.statusCode, 403);

        const adminToken = auth.signToken({ role: 'admin', adminId: 'a1' });
        const res2 = mockRes();
        const payload = auth.authenticateAdmin(mockReq({ authorization: `Bearer ${adminToken}` }), res2);
        assert.equal(payload.role, 'admin');
    });
});

describe('http security headers', () => {
    it('sets standard security headers on responses', () => {
        const res = mockRes();
        setSecurityHeaders(res);
        assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
        assert.equal(res.headers['X-Frame-Options'], 'DENY');
        assert.equal(res.headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
    });
});
