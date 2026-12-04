// scripts/seed-projects.js
import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load env vars
dotenv.config({ path: '.env.local' });

// We have to extract the projects array from the TS file manually
// since we can't easily import TS directly into a node script.
// (You can just paste your PROJECTS array here manually to make it easy)
const projectsToSeed = [
  // 👇 PASTE THE CONTENTS OF YOUR PROJECTS ARRAY HERE 👇
  // Example:
  // {
  //   id: "ai-study",
  //   num: "01",
  //   title: "AI Study Web Platform",
  //   category: "mern",
  //   ...
  // }
];

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error('No MONGODB_URI found in .env.local');
    process.exit(1);
  }

  const client = new MongoClient(process.env.MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db('portfolio');
    const collection = db.collection('projects');

    console.log('Connected to DB. Seeding projects...');

    for (const p of projectsToSeed) {
      // Map your existing data to match the DB schema
      const styles = {
        mern: { gradient: 'from-cyan-600/25 via-blue-600/15 to-dark-950', badge: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' },
        laravel: { gradient: 'from-amber-600/25 via-orange-600/15 to-dark-950', badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
        mobile: { gradient: 'from-rose-600/30 via-pink-600/15 to-dark-950', badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
        enterprise: { gradient: 'from-purple-600/25 via-violet-600/15 to-dark-950', badge: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
        design: { gradient: 'from-violet-600/25 via-purple-600/15 to-dark-950', badge: 'text-violet-400 bg-violet-500/10 border-violet-500/30' },
      };
      
      const style = styles[p.category] || styles.mern;

      await collection.insertOne({
        title: p.title,
        category: p.category,
        description: p.problem || p.solution || "No description provided.",
        tags: p.tags || [],
        liveUrl: p.liveUrl || null,
        repoUrl: p.repoUrl || null,
        image: p.image || null,
        gradient: style.gradient,
        badgeColor: style.badge,
        isActive: true, // All seeded projects start as active
        createdAt: new Date()
      });
      console.log(`✅ Inserted: ${p.title}`);
    }

    console.log('🎉 Seeding complete!');
  } catch (err) {
    console.error('Error seeding:', err);
  } finally {
    await client.close();
  }
}

seed();