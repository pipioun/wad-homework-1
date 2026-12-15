const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

const { pool, initializeDatabase } = require('./database');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

const secret = process.env.JWT_SECRET;
const maxAge = 60 * 60;

app.post('/auth/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        const existingUser = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                error: 'User already exists'
            });
        }

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id',
            [email, hashedPassword]
        );

        const token = generateJWT(newUser.rows[0].id);

        res.status(201)
            .cookie('jwt', token, {
                httpOnly: true,
                maxAge: maxAge * 1000,
                sameSite: 'lax'
            })
            .json({
                user_id: newUser.rows[0].id
            });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                error: 'User already exists'
            });
        }

        console.error(error.message);
        res.status(500).json({
            error: 'Registration failed'
        });
    }
});

app.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if (user.rows.length === 0) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.rows[0].password
        );

        if (!validPassword) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        const token = generateJWT(user.rows[0].id);

        res.status(200)
            .cookie('jwt', token, {
                httpOnly: true,
                maxAge: maxAge * 1000,
                sameSite: 'lax'
            })
            .json({
                user_id: user.rows[0].id
            });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Login failed'
        });
    }
});

app.get('/auth/authenticate', (req, res) => {
    const token = req.cookies.jwt;

    if (!token) {
        return res.status(200).json({
            authenticated: false
        });
    }

    try {
        jwt.verify(token, secret);

        res.status(200).json({
            authenticated: true
        });

    } catch (error) {
        res.status(200).json({
            authenticated: false
        });
    }
});

function requireAuth(req, res, next) {
    const token = req.cookies.jwt;

    if (!token) {
        return res.status(401).json({
            error: 'Authentication required'
        });
    }

    try {
        const decoded = jwt.verify(token, secret);

        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            error: 'Invalid or expired token'
        });
    }
}

app.get('/auth/logout', (req, res) => {
    res.status(202)
        .clearCookie('jwt', {
            httpOnly: true,
            sameSite: 'lax'
        })
        .json({
            message: 'Logged out successfully'
        });
});

app.get('/api/posts', requireAuth, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM posts ORDER BY date DESC, id DESC'
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not load posts'
        });
    }
});

app.get('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        const id = req.params.id;

        const result = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not load post'
        });
    }
});

app.post('/api/posts', requireAuth, async (req, res) => {
    try {
        const { body } = req.body;

        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({
                error: 'Post body is required'
            });
        }

        const result = await pool.query(
            'INSERT INTO posts (body) VALUES ($1) RETURNING *',
            [body]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not create post'
        });
    }
});

app.put('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        const id = req.params.id;
        const { body } = req.body;

        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({
                error: 'Post body is required'
            });
        }

        const result = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not update post'
        });
    }
});

app.delete('/api/posts/:id', requireAuth, async (req, res) => {
    try {
        const id = req.params.id;

        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.status(200).json({
            message: 'Post deleted successfully'
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not delete post'
        });
    }
});

app.delete('/api/posts', requireAuth, async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM posts'
        );

        res.status(200).json({
            message: 'All posts deleted successfully',
            deletedCount: result.rowCount
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Could not delete posts'
        });
    }
});


function generateJWT(id) {
    return jwt.sign({ id }, secret, {
        expiresIn: maxAge
    });
}

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Backend is running'
    });
});

async function startServer() {
    try {
        await initializeDatabase();

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}


startServer();