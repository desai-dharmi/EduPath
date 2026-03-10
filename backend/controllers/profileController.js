import supabase from '../config/supabase.js';

export const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id; // From requireAuth middleware

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      // If profile doesn't exist, Supabase might return a PGRST116 (0 rows returned)
      if (error.code === 'PGRST116') {
        return res.status(404).json({ success: false, error: 'Profile not found' });
      }
      return next(error);
    }

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { full_name, grade, preferred_language, location, academic_interests } = req.body;

    // Update fields that are provided
    const updateData = {};
    if (full_name !== undefined) updateData.full_name = full_name;
    if (grade !== undefined) updateData.grade = grade;
    if (preferred_language !== undefined) updateData.preferred_language = preferred_language;
    if (location !== undefined) updateData.location = location;
    if (academic_interests !== undefined) updateData.academic_interests = academic_interests;
    updateData.updated_at = new Date().toISOString();

    const { data: profile, error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error) return next(error);

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    next(error);
  }
};
