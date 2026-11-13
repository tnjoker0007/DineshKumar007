import { defaultPortfolioData } from '../_utils/defaultData.js';

const UPSTASH_URL = process.env.KV_REST_API_URL || 'https://ethical-kangaroo-158889.upstash.io';
const UPSTASH_TOKEN = process.env.KV_REST_API_TOKEN || 'gQAAAAAAAmypAAIgcDIxNWFkNDczZWZlMjI0ZTRhOTY5ZjU2ODlkZmEyNjliZQ';
const REDIS_KEY = 'dinesh_portfolio_global_data_v1';

const ensureServerDataDefaults = (raw) => {
  if (!raw || typeof raw !== 'object') return defaultPortfolioData;
  const rawProjects = Array.isArray(raw.projects) ? raw.projects : [];
  const defaultIds = new Set(defaultPortfolioData.projects.map(p => p.id));
  const customProjects = rawProjects.filter(p => !defaultIds.has(p.id));
  const mergedDefaults = defaultPortfolioData.projects.map(dp => {
    const userVersion = rawProjects.find(p => p.id === dp.id);
    return userVersion ? { ...dp, ...userVersion } : dp;
  });
  const mergedProjects = [...mergedDefaults, ...customProjects];

  return {
    ...defaultPortfolioData,
    ...raw,
    personalInfo: { ...defaultPortfolioData.personalInfo, ...(raw.personalInfo || {}) },
    projects: mergedProjects.length > 0 ? mergedProjects : defaultPortfolioData.projects,
    certificates: Array.isArray(raw.certificates) ? raw.certificates : defaultPortfolioData.certificates,
    skills: Array.isArray(raw.skills) ? raw.skills : defaultPortfolioData.skills,
    experience: Array.isArray(raw.experience) ? raw.experience : defaultPortfolioData.experience,
    education: Array.isArray(raw.education) ? raw.education : defaultPortfolioData.education,
    services: Array.isArray(raw.services) ? raw.services : defaultPortfolioData.services,
    testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : defaultPortfolioData.testimonials,
    inquiries: Array.isArray(raw.inquiries) ? raw.inquiries : defaultPortfolioData.inquiries
  };
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const response = await fetch(`${UPSTASH_URL}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
      });
      
      if (response.ok) {
        const body = await response.json();
        if (body && body.result) {
          const parsed = typeof body.result === 'string' ? JSON.parse(body.result) : body.result;
          return res.status(200).json({
            success: true,
            source: 'upstash_rest_cloud',
            data: ensureServerDataDefaults(parsed)
          });
        }
      }
    } catch (err) {
      console.error("Upstash GET REST error:", err);
    }

    return res.status(200).json({
      success: true,
      source: 'default_fallback',
      data: defaultPortfolioData
    });
  }

  if (req.method === 'POST') {
    const body = req.body || {};
    const authHeader = req.headers['authorization'] || '';
    const cookies = req.headers['cookie'] || '';

    const isAuthenticated = 
      body.masterKey === 'Dinesh@2026' || 
      authHeader.includes('Dinesh@2026') || 
      cookies.includes('admin_session');

    if (!isAuthenticated) {
      return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
    }

    if (body.data) {
      try {
        const dataString = typeof body.data === 'string' ? body.data : JSON.stringify(body.data);
        
        // Official Upstash REST API Command Execution Protocol
        const response = await fetch(UPSTASH_URL, {
          method: 'POST',
          headers: { 
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(["SET", REDIS_KEY, dataString])
        });

        if (response.ok) {
          const resData = await response.json();
          return res.status(200).json({
            success: true,
            message: 'Portfolio data saved permanently to Upstash Cloud Database!',
            result: resData,
            data: body.data
          });
        } else {
          const errText = await response.text();
          return res.status(500).json({ error: 'Upstash SET Error: ' + errText });
        }
      } catch (err) {
        return res.status(500).json({ error: 'Write failed: ' + err.message });
      }
    }

    return res.status(400).json({ error: 'Invalid data payload.' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
