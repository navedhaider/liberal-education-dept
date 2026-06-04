import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'POST') {
      const body = req.body;
      const appId = `LED-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      const { data, error } = await supabase
        .from('admissions')
        .insert({
          application_id: appId,
          first_name: body.first_name,
          last_name: body.last_name,
          dob: body.dob,
          gender: body.gender,
          nationality: body.nationality,
          email: body.email,
          phone: body.phone,
          address: body.address,
          city: body.city,
          state: body.state,
          pincode: body.pincode,
          tenth_board: body.tenth_board,
          tenth_year: body.tenth_year,
          tenth_percentage: body.tenth_percentage,
          twelfth_board: body.twelfth_board,
          twelfth_year: body.twelfth_year,
          twelfth_percentage: body.twelfth_percentage,
          twelfth_stream: body.twelfth_stream,
          graduation_college: body.graduation_college || null,
          graduation_year: body.graduation_year || null,
          graduation_percentage: body.graduation_percentage || null,
          graduation_degree: body.graduation_degree || null,
          program: body.program,
          intake_year: body.intake_year,
          mode: body.mode,
          motivation: body.motivation,
          how_heard: body.how_heard || null,
          status: 'Pending',
        })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Admissions API error:', err);
    res.status(500).json({ error: err.message });
  }
}
