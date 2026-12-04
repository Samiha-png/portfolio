import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ObjectId } from 'mongodb';
import { getDb, COLLECTIONS } from '../_lib/db';
import { requireAdmin } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const admin = requireAdmin(req);
  if (!admin) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const db = await getDb();
    const collection = db.collection(COLLECTIONS.CONTACTS);

    if (req.method === 'GET') {
      const { status, search } = req.query;
      
      // Build the filter
      const filter: Record<string, any> = {};
      if (status && status !== 'all') filter.status = status;
      
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { subject: { $regex: search, $options: 'i' } },
        ];
      }

      // Fetch submissions
      const docs = await collection.find(filter).sort({ createdAt: -1 }).limit(100).toArray();
      
      // Fetch global counts (ignoring filters so the cards always show total numbers)
      const counts = {
        total: await collection.countDocuments(),
        new: await collection.countDocuments({ status: 'new' }),
        read: await collection.countDocuments({ status: 'read' }),
        replied: await collection.countDocuments({ status: 'replied' }),
        archived: await collection.countDocuments({ status: 'archived' }),
      };

      return res.status(200).json({ 
        submissions: docs.map((d) => ({ ...d, _id: d._id.toString() })),
        counts 
      });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      await collection.updateOne({ _id: new ObjectId(id) }, { $set: { status } });
      return res.status(200).json({ success: true });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      await collection.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}