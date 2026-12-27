import { Router, Response } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { query } from '../db';
import { generateToken, authenticateToken, AuthenticatedRequest, UserRole } from '../middleware/auth';

const router = Router();

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

// POST /api/auth/login
router.post('/login', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const parseResult = loginSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: parseResult.error.errors.map((e) => e.message),
      });
    }

    const { email, password } = parseResult.data;
    const normalizedEmail = email.trim().toLowerCase();

    try {
      const { rows } = await query('SELECT id, email, password_hash, role FROM users WHERE LOWER(email) = $1', [normalizedEmail]);

      if (rows.length === 0) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
        });
      }

      const user = rows[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
        });
      }

      const role: UserRole = user.role.toLowerCase() as UserRole;
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role,
      });

      return res.json({
        success: true,
        data: {
          token,
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
          },
        },
      });
    } catch (dbErr: any) {
      console.error('Database query error during login:', dbErr.message);
      return res.status(500).json({
        success: false,
        error: 'Database connection error during authentication',
      });
    }
  } catch (error: any) {
    console.error('Unhandled auth error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error during authentication',
    });
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  return res.json({
    success: true,
    data: {
      user: req.user,
    },
  });
});

export default router;
