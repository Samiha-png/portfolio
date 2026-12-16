import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ObjectId } from 'mongodb';
import { getDb } from '../_lib/db.js';
import { requireAdmin } from '../_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const admin = requireAdmin(req);
  if (!admin) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const db = await getDb();
    const collection = db.collection('leads');

    // GET — list all leads, sorted by updatedAt
    if (req.method === 'GET') {
      const leads = await collection.find({}).sort({ updatedAt: -1, createdAt: -1 }).toArray();
      return res.status(200).json({
        leads: leads.map((l) => ({ ...l, _id: l._id.toString() })),
      });
    }

    // POST — create a new lead
    if (req.method === 'POST') {
      const body = req.body || {};
      // Strip _id so Mongo generates a fresh one
      delete body._id;
      delete body.id;

      // Basic validation
      if (!body.company && !body.role) {
        return res.status(400).json({ error: 'Company or role is required' });
      }

      const now = new Date();
      const doc = {
        ...body,
        createdAt: now,
        updatedAt: now,
      };

      const result = await collection.insertOne(doc);
      return res.status(201).json({ success: true, id: result.insertedId.toString() });
    }

    // PUT — update an existing lead
    if (req.method === 'PUT') {
      const { id, ...rest } = req.body || {};
      if (!id) return res.status(400).json({ error: 'id required' });
      delete rest._id;

      rest.updatedAt = new Date();

      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: rest }
      );
      if (result.matchedCount === 0) {
        return res.status(404).json({ error: 'Lead not found' });
      }
      return res.status(200).json({ success: true });
    }

    // DELETE — delete a lead
    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: 'id required' });
      await collection.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[leads API] error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}