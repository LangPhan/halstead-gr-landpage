import { promises as fs } from 'node:fs';
import path from 'node:path';
import { SEED_CMS_DATA } from './cms-seed';
import type { CmsData } from './cms-types';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'cms-store.json');

let memoryStore: CmsData | null = null;

function cloneSeed(): CmsData {
  return JSON.parse(JSON.stringify(SEED_CMS_DATA)) as CmsData;
}

export async function readCmsData(): Promise<CmsData> {
  if (memoryStore) {
    return memoryStore;
  }

  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as CmsData;
    if (parsed && parsed.company && Array.isArray(parsed.subsidiaries) && Array.isArray(parsed.timeline)) {
      memoryStore = parsed;
      return memoryStore;
    }
  } catch {
    // Store file does not exist yet or cannot be read; initialize from deterministic seed.
  }

  const seeded = cloneSeed();
  memoryStore = seeded;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(seeded, null, 2), 'utf8');
  } catch {
    // Fallback gracefully to in-memory store if filesystem is read-only.
  }
  return seeded;
}

export async function writeCmsData(nextData: CmsData): Promise<CmsData> {
  const stamped: CmsData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  memoryStore = stamped;

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(stamped, null, 2), 'utf8');
  } catch {
    // Keep updated in-memory store if disk persistence is unavailable.
  }

  return stamped;
}

export async function resetCmsData(): Promise<CmsData> {
  const seeded = cloneSeed();
  return writeCmsData(seeded);
}
