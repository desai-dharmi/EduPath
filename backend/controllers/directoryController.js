import supabase from '../config/supabase.js';

export const getColleges = async (req, res, next) => {
  try {
    const { stream, language } = req.query;

    let query = supabase.from('colleges').select('*');

    // Advanced filtering can be implemented here based on how courses_offered is stored.
    // Assuming we do basic filtering.
    if (language && language !== 'all') {
      query = query.ilike('medium_of_instruction', `%${language}%`);
    }

    const { data: colleges, error } = await query;

    if (error) return next(error);

    // Manual stream array filter if stream filter applied
    let filteredColleges = colleges;
    if (stream && stream !== 'all') {
      const streamLower = stream.toLowerCase();
      filteredColleges = colleges.filter(c => 
        c.courses_offered && c.courses_offered.some(course => course.toLowerCase().includes(streamLower))
      );
    }

    res.status(200).json({ success: true, colleges: filteredColleges, total: filteredColleges.length });
  } catch (error) {
    next(error);
  }
};

export const getCollegeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { data: college, error } = await supabase
      .from('colleges')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ success: false, error: 'College not found' });
      }
      return next(error);
    }

    res.status(200).json({ success: true, college });
  } catch (error) {
    next(error);
  }
};

export const getScholarships = async (req, res, next) => {
  try {
    const { data: scholarships, error } = await supabase
      .from('scholarships')
      .select('*')
      .order('deadline', { ascending: true });

    if (error) return next(error);

    res.status(200).json({ success: true, scholarships });
  } catch (error) {
    next(error);
  }
};

export const getTimelineEvents = async (req, res, next) => {
  try {
    const { data: events, error } = await supabase
      .from('timeline_events')
      .select('*')
      .order('start_date', { ascending: true });

    if (error) return next(error);

    res.status(200).json({ success: true, events });
  } catch (error) {
    next(error);
  }
};
