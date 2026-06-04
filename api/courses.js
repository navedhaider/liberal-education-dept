import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { category, level, search, limit } = req.query;
      let query = supabase.from('courses').select('*').order('category').order('title');
      if (category) query = query.eq('category', category);
      if (level) query = query.eq('level', level);
      if (search) query = query.ilike('title', `%${search}%`);
      if (limit) query = query.limit(parseInt(limit));
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Courses API error:', err);
    res.status(500).json({ error: err.message });
  }
}
