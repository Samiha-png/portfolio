import fs from 'node:fs';
import path from 'node:path';
import { MongoClient, Db } from 'mongodb';

// 🔥 MANUALLY LOAD ENV FILE FOR VERCEL DEV
if (!process.env.MONGODB_URI) {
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

const uri = process.env.MONGODB_URI as string;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is not set');
}

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export async function getDb(): Promise<Db> {
  const connectedClient = await clientPromise;
  return connectedClient.db('portfolio');
}

export const COLLECTIONS = {
  CONTACTS: 'contacts',
  LEADS: 'leads',
} as const;