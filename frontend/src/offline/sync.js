import api from '../services/api.js';
import { getUnsyncedRecords, markSynced } from './db.js';

/**
 * syncToServer — called when the browser comes back online
 * Iterates over all unsynced local records and POST to /sync
 * Marks records as synced on success
 *
 * @returns {{ synced: number, failed: number }}
 */
export const syncToServer = async () => {
  const records = await getUnsyncedRecords();

  let synced = 0;
  let failed = 0;

  for (const record of records) {
    try {
      const payload = {
        age:          record.age,
        height:       record.height,
        weight:       record.weight,
        symptoms:     record.symptoms,
        consentGiven: record.consentGiven,
        lastUpdated:  record.lastUpdated,
      };

      const response = await api.post('/sync', payload);

      if (response.data.success) {
        await markSynced(record.userId);
        synced++;
      }
    } catch (err) {
      console.warn(`[Sync] Failed for userId ${record.userId}:`, err.message);
      failed++;
    }
  }

  console.log(`[Sync] Complete — synced: ${synced}, failed: ${failed}`);
  return { synced, failed };
};
