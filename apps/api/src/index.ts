import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from '@ahgora/database';
import type { ApiResponse } from '@ahgora/types';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (_req: Request, res: Response<ApiResponse>) => {
  res.json({
    success: true,
    message: 'API is healthy',
  });
});

app.get('/api/users/:id', async (req: Request, res: Response<ApiResponse>) => {
  try {
    const { id } = req.params;
    const user = await db.findUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

app.post('/api/users', async (req: Request, res: Response<ApiResponse>) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({
        success: false,
        error: 'Email and name are required',
      });
    }

    const user = await db.createUser({ email, name });

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

// Start server
app.listen(PORT, async () => {
  await db.connect();
  console.log(`API server running on http://localhost:${PORT}`);
});

export { app };
