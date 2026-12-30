const jwt = require('jsonwebtoken');
const { send } = require('../utils/http');

function createAuthMiddleware({ jwtSecret, pool }) {
    function signToken(payload) {
        return jwt.sign(payload, jwtSecret, { expiresIn: '7d' });
    }

    function verifyToken(req) {
        const auth = req.headers['authorization'] || '';
        if (!auth.startsWith('Bearer ')) return null;
        try {
            return jwt.verify(auth.slice(7), jwtSecret);
        } catch {
            return null;
        }
    }

    function authenticate(req, res) {
        const payload = verifyToken(req);
        if (!payload || payload.role !== 'teacher') {
            send(res, 401, { error: 'Authentication required. Please log in again.' });
            return null;
        }
        return payload;
    }

    function authenticateAdmin(req, res) {
        const payload = verifyToken(req);
        if (!payload) {
            send(res, 401, { error: 'Authentication required. Please log in again.' });
            return null;
        }
        if (payload.role !== 'admin') {
            send(res, 403, { error: 'Forbidden: admin access only.' });
            return null;
        }
        return payload;
    }

    async function authenticateCoordinator(req, res) {
        const payload = verifyToken(req);
        if (!payload || !payload.enrollment) {
            send(res, 401, { error: 'Authentication required. Please log in as a student.' });
            return null;
        }
        const { enrollment } = payload;
        const r = await pool.query(
            'SELECT enrollment, name, section, semester, is_coordinator FROM students WHERE enrollment = $1',
            [enrollment]
        );
        if (!r.rows.length) {
            send(res, 403, { error: 'Student record not found.' });
            return null;
        }
        const student = r.rows[0];
        const sem = (student.semester || '').trim();
        const sec = (student.section || '').trim();
        if (!student.is_coordinator || !sem || !sec) {
            send(res, 403, { error: 'Forbidden: coordinator privileges required with valid semester and section assigned.' });
            return null;
        }
        return student;
    }

    return { signToken, verifyToken, authenticate, authenticateAdmin, authenticateCoordinator };
}

module.exports = { createAuthMiddleware };
