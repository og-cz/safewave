import { Handler } from '@netlify/functions';
import {
  initDb,
  getUserByEmail,
  createUser,
  getUserById,
  updateUser,
  getFloodReports,
  createFloodReport,
  getEvacCenters,
  updateEvacCapacity,
  getAlerts
} from './db';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Content-Type': 'application/json'
};

// Initialize DB (creates tables & seeds)
let isDbInitialized = false;
async function checkDbInit() {
  if (!isDbInitialized) {
    try {
      await initDb();
      isDbInitialized = true;
    } catch (err) {
      console.error('Database initialization failed:', err);
    }
  }
}

// Simple session validator
function getUserIdFromHeaders(headersList: any): number | null {
  const auth = headersList.authorization || headersList.Authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.substring(7);
  if (!token.startsWith('session-user-')) return null;
  const userId = parseInt(token.replace('session-user-', ''), 10);
  return isNaN(userId) ? null : userId;
}

export const handler: Handler = async (event, context) => {
  // CORS support
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  await checkDbInit();

  const path = event.path.replace(/\.js$/, '').replace(/\/$/, '');
  const method = event.httpMethod;

  try {
    // ----------------------------------------------------
    // Auth routes
    // ----------------------------------------------------
    if (path.endsWith('/api/auth/signup') && method === 'POST') {
      const { email, password, fullName } = JSON.parse(event.body || '{}');

      if (!email || !password || !fullName) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'All fields (email, password, fullName) are required.' })
        };
      }

      const existingUser = await getUserByEmail(email);
      if (existingUser) {
        return {
          statusCode: 409,
          headers,
          body: JSON.stringify({ error: 'An account with this email already exists.' })
        };
      }

      // Simple password hashing (for demonstration / simplicity)
      const passwordHash = Buffer.from(password).toString('base64');
      const newUser = await createUser({
        email,
        password_hash: passwordHash,
        full_name: fullName,
        birthday: '',
        location: '',
        phone: ''
      });

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          message: 'Account created successfully!',
          token: `session-user-${newUser.id}`,
          user: {
            id: newUser.id,
            email: newUser.email,
            fullName: newUser.full_name
          }
        })
      };
    }

    if (path.endsWith('/api/auth/login') && method === 'POST') {
      const { email, password } = JSON.parse(event.body || '{}');

      if (!email || !password) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Email and password are required.' })
        };
      }

      const user = await getUserByEmail(email);
      if (!user) {
        return {
          statusCode: 401,
          headers,
          body: JSON.stringify({ error: 'Invalid email or password.' })
        };
      }

      const decodedHash = Buffer.from(user.password_hash, 'base64').toString('ascii');
      if (decodedHash !== password) {
        return {
          statusCode: 401,
          headers,
          body: JSON.stringify({ error: 'Invalid email or password.' })
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          message: 'Logged in successfully!',
          token: `session-user-${user.id}`,
          user: {
            id: user.id,
            email: user.email,
            fullName: user.full_name,
            birthday: user.birthday,
            location: user.location,
            phone: user.phone
          }
        })
      };
    }

    // ----------------------------------------------------
    // User profile routes (auth required)
    // ----------------------------------------------------
    if (path.endsWith('/api/user/profile')) {
      const userId = getUserIdFromHeaders(event.headers);
      if (!userId) {
        return {
          statusCode: 401,
          headers,
          body: JSON.stringify({ error: 'Unauthorized. Valid token required.' })
        };
      }

      const user = await getUserById(userId);
      if (!user) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ error: 'User not found.' })
        };
      }

      if (method === 'GET') {
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            id: user.id,
            email: user.email,
            fullName: user.full_name,
            birthday: user.birthday,
            location: user.location,
            phone: user.phone
          })
        };
      }

      if (method === 'POST') {
        const body = JSON.parse(event.body || '{}');
        const updateData: any = {};

        if (body.fullName !== undefined) updateData.full_name = body.fullName;
        if (body.birthday !== undefined) updateData.birthday = body.birthday;
        if (body.location !== undefined) updateData.location = body.location;
        if (body.phone !== undefined) updateData.phone = body.phone;
        if (body.password !== undefined) {
          updateData.password_hash = Buffer.from(body.password).toString('base64');
        }

        const updated = await updateUser(userId, updateData);
        if (!updated) {
          return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: 'Failed to update user profile.' })
          };
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            message: 'Profile updated successfully!',
            user: {
              id: updated.id,
              email: updated.email,
              fullName: updated.full_name,
              birthday: updated.birthday,
              location: updated.location,
              phone: updated.phone
            }
          })
        };
      }
    }

    // ----------------------------------------------------
    // Flood Reports routes
    // ----------------------------------------------------
    if (path.endsWith('/api/flood-reports')) {
      if (method === 'GET') {
        const reports = await getFloodReports();
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(reports)
        };
      }

      if (method === 'POST') {
        const { title, district, waterLevel, residenceAffected, homesAffected } = JSON.parse(event.body || '{}');

        if (!title || !district || waterLevel === undefined) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ error: 'Title, district, and waterLevel are required.' })
          };
        }

        const newReport = await createFloodReport({
          title,
          district,
          water_level: Number(waterLevel),
          residence_affected: Number(residenceAffected || 0),
          homes_affected: Number(homesAffected || 0)
        });

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify(newReport)
        };
      }
    }

    // ----------------------------------------------------
    // Evacuation Centers routes
    // ----------------------------------------------------
    if (path.endsWith('/api/evac-centers')) {
      if (method === 'GET') {
        const centers = await getEvacCenters();
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(centers)
        };
      }

      if (method === 'POST' || method === 'PUT') {
        const { id, capacityCurrent } = JSON.parse(event.body || '{}');
        if (!id || capacityCurrent === undefined) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ error: 'Center ID and capacityCurrent are required.' })
          };
        }

        const updated = await updateEvacCapacity(Number(id), Number(capacityCurrent));
        if (!updated) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Evacuation center not found.' })
          };
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(updated)
        };
      }
    }

    // ----------------------------------------------------
    // Alerts routes
    // ----------------------------------------------------
    if (path.endsWith('/api/alerts')) {
      if (method === 'GET') {
        const alerts = await getAlerts();
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(alerts)
        };
      }
    }

    // Catch all
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: `Not found: ${method} ${event.path}` })
    };

  } catch (err: any) {
    console.error('API Error:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message || 'Internal server error.' })
    };
  }
};
