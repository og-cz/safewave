import fs from 'fs';
import path from 'path';
import os from 'os';
import pg from 'pg';

const { Pool } = pg;

// Determine JSON DB Path (use /tmp in serverless/Netlify context as root filesystem is read-only)
const isServerless = !!process.env.NETLIFY || !!process.env.LAMBDA_TASK_ROOT || process.env.NODE_ENV === 'production';
const JSON_DB_PATH = isServerless
  ? path.join(os.tmpdir(), 'db.json')
  : path.join(process.cwd(), 'db.json');

// Types definitions
export interface User {
  id: number;
  email: string;
  password_hash: string;
  full_name: string;
  birthday: string;
  location: string;
  phone: string;
  created_at: string;
}

export interface FloodReport {
  id: number;
  title: string;
  district: string;
  water_level: number;
  residence_affected: number;
  homes_affected: number;
  created_at: string;
}

export interface EvacCenter {
  id: number;
  name: string;
  barangay: string;
  distance: string;
  capacity_max: number;
  capacity_current: number;
  is_recommended: boolean;
  status: string; // 'open' | 'full' | 'recommended'
}

export interface AlertNotification {
  id: number;
  type: 'critical' | 'warning' | 'info';
  message: string;
  created_at: string;
}

const initialNotifications: Omit<AlertNotification, 'id' | 'created_at'>[] = [
  { type: 'critical', message: 'RED ALERT! Marikina River water level exceeded +2.4m.' },
  { type: 'warning', message: 'Heavy Rain Warning: 75–150 mm rainfall expected in the next 24 hours.' },
  { type: 'info', message: 'Sto. Cristo Evacuation Center is now open and recommended.' },
  { type: 'warning', message: 'Napindan (Pasig River) monitoring station reports MODERATE risk.' }
];

// Initial Database Seeding Data
const initialFloodReports: Omit<FloodReport, 'id' | 'created_at'>[] = [
  { title: 'Riverside Park', district: 'District 1', water_level: 3.5, residence_affected: 1000, homes_affected: 300 },
  { title: 'Sto. Niño Area', district: 'District 1', water_level: 4.2, residence_affected: 1500, homes_affected: 450 },
  { title: 'Napindan Gate', district: 'District 2', water_level: 2.1, residence_affected: 200, homes_affected: 50 },
  { title: 'Guadalupe Bridge', district: 'District 2', water_level: 1.8, residence_affected: 50, homes_affected: 10 },
  { title: 'San Mateo Lower', district: 'District 1', water_level: 3.8, residence_affected: 800, homes_affected: 200 },
];

const initialEvacCenters: Omit<EvacCenter, 'id'>[] = [
  { name: 'Sto. Cristo', barangay: 'Brgy. Alicia', distance: '0.2 km', capacity_max: 500, capacity_current: 200, is_recommended: true, status: 'recommended' },
  { name: 'Malaya', barangay: 'Brgy. Saint Peter', distance: '1.2 km', capacity_max: 500, capacity_current: 400, is_recommended: false, status: 'open' },
  { name: 'Lourdes', barangay: 'Brgy. Lourdes', distance: '3.0 km', capacity_max: 500, capacity_current: 500, is_recommended: false, status: 'full' },
  { name: 'Marikina Sports Center', barangay: 'Brgy. Sta. Elena', distance: '1.5 km', capacity_max: 2000, capacity_current: 1200, is_recommended: false, status: 'open' }
];

// Connection pool for PostgreSQL
let pool: any = null;
const isPostgres = !!process.env.DATABASE_URL;

if (isPostgres) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
}

let memoryDb: any = null;

// Local JSON File Helper
function readJsonDb(): { users: User[]; flood_reports: FloodReport[]; evac_centers: EvacCenter[]; alerts: AlertNotification[] } {
  if (memoryDb) return memoryDb;

  const defaultDb = {
    users: [],
    flood_reports: initialFloodReports.map((r, i) => ({ ...r, id: i + 1, created_at: new Date().toISOString() })),
    evac_centers: initialEvacCenters.map((e, i) => ({ ...e, id: i + 1 })),
    alerts: initialNotifications.map((n, i) => ({ ...n, id: i + 1, created_at: new Date(Date.now() - i * 600000).toISOString() }))
  };

  try {
    if (!fs.existsSync(JSON_DB_PATH)) {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
      return defaultDb;
    }
    const db = JSON.parse(fs.readFileSync(JSON_DB_PATH, 'utf-8'));
    if (!db.alerts) {
      db.alerts = initialNotifications.map((n, i) => ({ ...n, id: i + 1, created_at: new Date(Date.now() - i * 600000).toISOString() }));
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
    }
    return db;
  } catch (err) {
    console.warn('File DB read/write failed, using in-memory database fallback:', err);
    memoryDb = defaultDb;
    return defaultDb;
  }
}

function writeJsonDb(data: any) {
  if (memoryDb) {
    memoryDb = data;
    return;
  }
  try {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Failed to write JSON DB to disk, using in-memory database:', err);
    memoryDb = data;
  }
}

// Database Initialization (runs tables creation in PG)
export async function initDb() {
  if (!isPostgres) {
    readJsonDb(); // ensure file is seeded
    return;
  }

  const client = await pool.connect();
  try {
    // Create Users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(255),
        birthday VARCHAR(100) DEFAULT '',
        location VARCHAR(255) DEFAULT '',
        phone VARCHAR(50) DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create Flood Reports table
    await client.query(`
      CREATE TABLE IF NOT EXISTS flood_reports (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        district VARCHAR(100) NOT NULL,
        water_level NUMERIC(4, 2) NOT NULL,
        residence_affected INTEGER DEFAULT 0,
        homes_affected INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create Evac Centers table
    await client.query(`
      CREATE TABLE IF NOT EXISTS evac_centers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        barangay VARCHAR(255) NOT NULL,
        distance VARCHAR(100) NOT NULL,
        capacity_max INTEGER NOT NULL,
        capacity_current INTEGER DEFAULT 0,
        is_recommended BOOLEAN DEFAULT FALSE,
        status VARCHAR(50) DEFAULT 'open'
      );
    `);

    // Create Alerts table
    await client.query(`
      CREATE TABLE IF NOT EXISTS alerts (
        id SERIAL PRIMARY KEY,
        type VARCHAR(50) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Seed empty tables
    const usersCount = await client.query('SELECT COUNT(*) FROM users');
    const reportsCount = await client.query('SELECT COUNT(*) FROM flood_reports');
    const evacsCount = await client.query('SELECT COUNT(*) FROM evac_centers');
    const alertsCount = await client.query('SELECT COUNT(*) FROM alerts');

    if (parseInt(reportsCount.rows[0].count) === 0) {
      for (const r of initialFloodReports) {
        await client.query(
          'INSERT INTO flood_reports (title, district, water_level, residence_affected, homes_affected) VALUES ($1, $2, $3, $4, $5)',
          [r.title, r.district, r.water_level, r.residence_affected, r.homes_affected]
        );
      }
    }

    if (parseInt(evacsCount.rows[0].count) === 0) {
      for (const e of initialEvacCenters) {
        await client.query(
          'INSERT INTO evac_centers (name, barangay, distance, capacity_max, capacity_current, is_recommended, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
          [e.name, e.barangay, e.distance, e.capacity_max, e.capacity_current, e.is_recommended, e.status]
        );
      }
    }

    if (parseInt(alertsCount.rows[0].count) === 0) {
      for (const n of initialNotifications) {
        await client.query(
          'INSERT INTO alerts (type, message) VALUES ($1, $2)',
          [n.type, n.message]
        );
      }
    }
  } finally {
    client.release();
  }
}

// Unified Database CRUD Methods
export async function getUsers(): Promise<User[]> {
  if (!isPostgres) {
    return readJsonDb().users;
  }
  const res = await pool.query('SELECT * FROM users ORDER BY id ASC');
  return res.rows;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  if (!isPostgres) {
    const db = readJsonDb();
    return db.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }
  const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return res.rows[0] || null;
}

export async function getUserById(id: number): Promise<User | null> {
  if (!isPostgres) {
    const db = readJsonDb();
    return db.users.find(u => u.id === id) || null;
  }
  const res = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  return res.rows[0] || null;
}

export async function createUser(user: Omit<User, 'id' | 'created_at'>): Promise<User> {
  if (!isPostgres) {
    const db = readJsonDb();
    const newUser: User = {
      ...user,
      id: db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1,
      created_at: new Date().toISOString()
    };
    db.users.push(newUser);
    writeJsonDb(db);
    return newUser;
  }
  const res = await pool.query(
    'INSERT INTO users (email, password_hash, full_name, birthday, location, phone) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [user.email, user.password_hash, user.full_name, user.birthday, user.location, user.phone]
  );
  return res.rows[0];
}

export async function updateUser(id: number, data: Partial<Omit<User, 'id' | 'email' | 'created_at'>>): Promise<User | null> {
  if (!isPostgres) {
    const db = readJsonDb();
    const idx = db.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    db.users[idx] = { ...db.users[idx], ...data };
    writeJsonDb(db);
    return db.users[idx];
  }

  const fields = Object.keys(data);
  if (fields.length === 0) return getUserById(id);

  const setClause = fields.map((f, i) => `${f} = $${i + 2}`).join(', ');
  const values = fields.map(f => (data as any)[f]);

  const res = await pool.query(
    `UPDATE users SET ${setClause} WHERE id = $1 RETURNING *`,
    [id, ...values]
  );
  return res.rows[0] || null;
}

export async function getFloodReports(): Promise<FloodReport[]> {
  if (!isPostgres) {
    return readJsonDb().flood_reports;
  }
  const res = await pool.query('SELECT * FROM flood_reports ORDER BY created_at DESC');
  // convert string numeric columns to JS numbers
  return res.rows.map(r => ({
    ...r,
    water_level: parseFloat(r.water_level)
  }));
}

export async function createFloodReport(report: Omit<FloodReport, 'id' | 'created_at'>): Promise<FloodReport> {
  if (!isPostgres) {
    const db = readJsonDb();
    const newReport: FloodReport = {
      ...report,
      id: db.flood_reports.length > 0 ? Math.max(...db.flood_reports.map(r => r.id)) + 1 : 1,
      created_at: new Date().toISOString()
    };
    db.flood_reports.unshift(newReport);
    writeJsonDb(db);
    return newReport;
  }
  const res = await pool.query(
    'INSERT INTO flood_reports (title, district, water_level, residence_affected, homes_affected) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [report.title, report.district, report.water_level, report.residence_affected, report.homes_affected]
  );
  return {
    ...res.rows[0],
    water_level: parseFloat(res.rows[0].water_level)
  };
}

export async function getEvacCenters(): Promise<EvacCenter[]> {
  if (!isPostgres) {
    return readJsonDb().evac_centers;
  }
  const res = await pool.query('SELECT * FROM evac_centers ORDER BY is_recommended DESC, id ASC');
  return res.rows;
}

export async function updateEvacCapacity(id: number, capacity_current: number): Promise<EvacCenter | null> {
  if (!isPostgres) {
    const db = readJsonDb();
    const idx = db.evac_centers.findIndex(e => e.id === id);
    if (idx === -1) return null;
    const center = db.evac_centers[idx];
    let status = 'open';
    if (capacity_current >= center.capacity_max) {
      status = 'full';
    } else if (center.is_recommended) {
      status = 'recommended';
    }
    db.evac_centers[idx] = { ...center, capacity_current, status };
    writeJsonDb(db);
    return db.evac_centers[idx];
  }
  
  // Fetch center to check recommended status and max capacity
  const centerRes = await pool.query('SELECT * FROM evac_centers WHERE id = $1', [id]);
  if (centerRes.rows.length === 0) return null;
  const center = centerRes.rows[0];
  
  let status = 'open';
  if (capacity_current >= center.capacity_max) {
    status = 'full';
  } else if (center.is_recommended) {
    status = 'recommended';
  }

  const res = await pool.query(
    'UPDATE evac_centers SET capacity_current = $1, status = $2 WHERE id = $3 RETURNING *',
    [capacity_current, status, id]
  );
  return res.rows[0] || null;
}

export async function getAlerts(): Promise<AlertNotification[]> {
  if (!isPostgres) {
    return readJsonDb().alerts || [];
  }
  const res = await pool.query('SELECT * FROM alerts ORDER BY created_at DESC, id DESC');
  return res.rows;
}

export async function createAlert(alert: Omit<AlertNotification, 'id' | 'created_at'>): Promise<AlertNotification> {
  if (!isPostgres) {
    const db = readJsonDb();
    const newAlert: AlertNotification = {
      ...alert,
      id: db.alerts && db.alerts.length > 0 ? Math.max(...db.alerts.map(a => a.id)) + 1 : 1,
      created_at: new Date().toISOString()
    };
    if (!db.alerts) db.alerts = [];
    db.alerts.unshift(newAlert);
    writeJsonDb(db);
    return newAlert;
  }
  const res = await pool.query(
    'INSERT INTO alerts (type, message) VALUES ($1, $2) RETURNING *',
    [alert.type, alert.message]
  );
  return res.rows[0];
}
