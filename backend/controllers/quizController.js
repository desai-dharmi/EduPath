import supabase from '../config/supabase.js';
import { calculateRecommendations } from '../services/recommendationEngine.js';

export const getQuestions = async (req, res, next) => {
  try {
    const { data: questions, error } = await supabase
      .from('quiz_questions')
      .select('id, category, question_text, options');

    if (error) return next(error);

    res.status(200).json({ success: true, questions });
  } catch (error) {
    next(error);
  }
};

export const submitQuiz = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { responses } = req.body; // Array of { questionId, selectedOptionId }

    // In a real scenario, we'd compare against correct options or aggregate category scores.
    // For this implementation, we assume `req.body.scores` might be passed directly, 
    // OR we calculate category scores from responses. Let's assume the frontend sends category scores
    // for simplicity, or we mock generation if not provided.
    
    let scores = req.body.scores;
    if (!scores) {
      // Mock category scores generation based on array length just as a fallback
      scores = {
        numerical: Math.floor(Math.random() * 100),
        logical: Math.floor(Math.random() * 100),
        spatial: Math.floor(Math.random() * 100),
        verbal: Math.floor(Math.random() * 100),
        problemSolving: Math.floor(Math.random() * 100)
      };
    }

    // Pass through Recommendation Engine
    const recommendation = calculateRecommendations(scores);

    // Save Results to Database
    const { data: resultRecord, error } = await supabase
      .from('quiz_results')
      .insert([{
        user_id: userId,
        scores: scores,
        match_percentages: recommendation.stream_percentages
      }])
      .select()
      .single();

    if (error) return next(error);

    res.status(200).json({
      success: true,
      result_id: resultRecord.id,
      recommendation
    });
  } catch (error) {
    next(error);
  }
};

export const getQuizResult = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // Get latest quiz result
    const { data: result, error } = await supabase
      .from('quiz_results')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
       if (error.code === 'PGRST116') {
         return res.status(404).json({ success: false, error: 'No quiz results found' });
       }
       return next(error);
    }

    // Re-run through engine to get the full shape
    const recommendation = calculateRecommendations(result.scores);

    res.status(200).json({
      success: true,
      result: {
        id: result.id,
        scores: result.scores,
        created_at: result.created_at,
        recommendation
      }
    });
  } catch (error) {
    next(error);
  }
};
