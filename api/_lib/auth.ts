import fs from 'node:fs';
import path from 'node:path';
import type { VercelRequest } from '@vercel/node';
import jwt from 'jsonwebtoken';

// 🔥 MANUALLY LOAD ENV FILE FOR VERCEL DEV
if (!process.env.JWT_SECRET) {
  try {
    const envPath = path.resolve(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
      const envFile = fs.readFileSync(envPath, 'utf8');
      envFile.split('\n').forEach((line) => {
        const match = line.match(/^([^=]+)=["']?(.*?)["']?$/);
        if (match) process.env[match[1].trim()] = match[2];
      });
    }
  } catch (e) {
    console.error('Failed to load env file', e);
  }
}

const JWT_SECRET = process.env.JWT_SECRET as string;
if (!JWT_SECRET) throw new Error('JWT_SECRET is not set. Check your .env.local file.');

export interface AdminPayload {
  username: string;
  role: 'admin';
}

export function signToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

export function verifyToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch {
    return null;
  }
}

export function getAuthToken(req: VercelRequest): string | null {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  return auth.slice(7);
}

export function requireAdmin(req: VercelRequest): AdminPayload | null {
  const token = getAuthToken(req);
  if (!token) return null;
  return verifyToken(token);
}