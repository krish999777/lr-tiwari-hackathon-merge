import { openDB } from 'idb';

const DB_NAME    = 'medai-offline';
const DB_VERSION = 1;
const STORE_PATIENTS = 'patients';

/**
 * Open (or create) the IndexedDB database
 */
const getDB = () =>
  openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Patient records store — keyed by userId
      if (!db.objectStoreNames.contains(STORE_PATIENTS)) {
        db.createObjectStore(STORE_PATIENTS, { keyPath: 'userId' });
      }
    },
  });

/**
 * Save (create or overwrite) a patient record locally
 * @param {Object} data - must include `userId`
 */
export const savePatientRecord = async (data) => {
  const db = await getDB();
  await db.put(STORE_PATIENTS, { ...data, _syncedAt: null });
};

/**
 * Retrieve a patient record from local IndexedDB
 * @param {string} userId
 */
export const getPatientRecord = async (userId) => {
  const db = await getDB();
  return db.get(STORE_PATIENTS, userId);
};

/**
 * Mark a local record as synced (called after successful /sync)
 * @param {string} userId
 */
export const markSynced = async (userId) => {
  const db = await getDB();
  const record = await db.get(STORE_PATIENTS, userId);
  if (record) {
    await db.put(STORE_PATIENTS, { ...record, _syncedAt: new Date().toISOString() });
  }
};

/**
 * Get all unsynced patient records
 */
export const getUnsyncedRecords = async () => {
  const db = await getDB();
  const all = await db.getAll(STORE_PATIENTS);
  return all.filter((r) => !r._syncedAt);
};
