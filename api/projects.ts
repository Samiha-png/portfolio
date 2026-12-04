import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db';
import { requireAdmin } from './_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const db = await getDb();
    const collection = db.collection('projects');

    // GET: Public route (only returns active projects unless admin asks for all)
    if (req.method === 'GET') {
      const isAdmin = req.query.admin === 'true';
      const filter = isAdmin ? {} : { isActive: { $ne: false } }; 
      
      const projects = await collection.find(filter).sort({ createdAt: -1 }).toArray();
      return res.status(200).json({ projects: projects.map(p => ({ ...p, _id: p._id.toString() })) });
    }

    // POST: Add new project OR Sync hardcoded projects
    if (req.method === 'POST') {
      const admin = requireAdmin(req);
      if (!admin) return res.status(401).json({ error: 'Unauthorized' });

      const { action } = req.query;

      if (action === 'sync') {
        const { projects } = req.body;
        if (!projects || !Array.isArray(projects)) return res.status(400).json({ error: 'Invalid projects array' });

        const formattedProjects = projects.map((p: any) => {
          const styles: Record<string, { gradient: string, badge: string }> = {
            mern: { gradient: 'from-cyan-600/25 via-blue-600/15 to-dark-950', badge: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' },
            laravel: { gradient: 'from-amber-600/25 via-orange-600/15 to-dark-950', badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
            mobile: { gradient: 'from-rose-600/30 via-pink-600/15 to-dark-950', badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
            enterprise: { gradient: 'from-purple-600/25 via-violet-600/15 to-dark-950', badge: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
            design: { gradient: 'from-violet-600/25 via-purple-600/15 to-dark-950', badge: 'text-violet-400 bg-violet-500/10 border-violet-500/30' },
          };
          const style = styles[p.category] || styles.mern;

          return {
            title: p.title,
            category: p.category,
            description: p.solution || p.problem || 'No description provided.',
            tags: p.tags || [],
            liveUrl: p.liveUrl || null,
            repoUrl: p.repoUrl || null,
            gradient: style.gradient,
            badgeColor: style.badge,
            isActive: true,
            createdAt: new Date()
          };
        });

        await collection.insertMany(formattedProjects);
        return res.status(201).json({ success: true, count: formattedProjects.length });
      }

      // Normal Add
      const { title, category, description, tags, liveUrl, repoUrl } = req.body;
      
      const badgeColors: Record<string, string> = {
        mern: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
        laravel: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        mobile: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
        enterprise: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
        design: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
      };
      
      const gradients: Record<string, string> = {
        mern: 'from-cyan-600/25 via-blue-600/15 to-dark-950',
        laravel: 'from-amber-600/25 via-orange-600/15 to-dark-950',
        mobile: 'from-rose-600/30 via-pink-600/15 to-dark-950',
        enterprise: 'from-purple-600/25 via-violet-600/15 to-dark-950',
        design: 'from-violet-600/25 via-purple-600/15 to-dark-950',
      };

      const result = await collection.insertOne({
        title, category, description, 
        tags: Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim()),
        liveUrl: liveUrl || null, 
        repoUrl: repoUrl || null, 
        badgeColor: badgeColors[category] || badgeColors.mern,
        gradient: gradients[category] || gradients.mern,
        isActive: true,
        createdAt: new Date()
      });
      return res.status(201).json({ success: true, id: result.insertedId.toString() });
    }

    // PUT: Edit an existing project
    if (req.method === 'PUT') {
      const admin = requireAdmin(req);
      if (!admin) return res.status(401).json({ error: 'Unauthorized' });

      const { id, title, category, description, tags, liveUrl, repoUrl } = req.body;
      if (!id) return res.status(400).json({ error: 'Project ID required' });

      const gradients: Record<string, string> = {
        mern: 'from-cyan-600/25 via-blue-600/15 to-dark-950',
        laravel: 'from-amber-600/25 via-orange-600/15 to-dark-950',
        mobile: 'from-rose-600/30 via-pink-600/15 to-dark-950',
        enterprise: 'from-purple-600/25 via-violet-600/15 to-dark-950',
        design: 'from-violet-600/25 via-purple-600/15 to-dark-950',
      };
      const badgeColors: Record<string, string> = {
        mern: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
        laravel: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        mobile: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
        enterprise: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
        design: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
      };

      await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: {
          title, category, description,
          tags: Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim()),
          liveUrl: liveUrl || null, 
          repoUrl: repoUrl || null, 
          gradient: gradients[category] || gradients.mern,
          badgeColor: badgeColors[category] || badgeColors.mern,
        }}
      );
      return res.status(200).json({ success: true });
    }

    // PATCH: Toggle active status
    if (req.method === 'PATCH') {
      const admin = requireAdmin(req);
      if (!admin) return res.status(401).json({ error: 'Unauthorized' });

      const { id, isActive } = req.body || {};
      await collection.updateOne({ _id: new ObjectId(id) }, { $set: { isActive } });
      return res.status(200).json({ success: true });
    }

    // DELETE: Delete a project
    if (req.method === 'DELETE') {
      const admin = requireAdmin(req);
      if (!admin) return res.status(401).json({ error: 'Unauthorized' });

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