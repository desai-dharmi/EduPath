import supabase from '../config/supabase.js';
import { calculateRecommendations } from '../services/recommendationEngine.js';

export const getRecommendations = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Fetch the latest quiz results
    const { data: result, error } = await supabase
      .from('quiz_results')
      .select('scores')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
       if (error.code === 'PGRST116') {
         // User hasn't taken the quiz, return generic or empty
         return res.status(200).json({ 
            success: true, 
            message: 'No quiz taken yet.', 
            recommendation: null 
         });
       }
       return next(error);
    }

    // Generate recommendation payload
    const recommendation = calculateRecommendations(result.scores);

    res.status(200).json({
      success: true,
      recommendation
    });
  } catch (error) {
    next(error);
  }
};
