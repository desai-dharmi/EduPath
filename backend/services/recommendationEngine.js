export const calculateRecommendations = (scores) => {
  // Extract scores for categories (fallback to 0)
  const numerical = scores.numerical || 0;
  const logical = scores.logical || 0;
  const spatial = scores.spatial || 0;
  const verbal = scores.verbal || 0;
  const problemSolving = scores.problemSolving || 0;

  // Science score → logic + math(numerical) + analytical(spatial + problemSolving)
  const scienceScore = (numerical * 0.4) + (logical * 0.3) + (spatial * 0.2) + (problemSolving * 0.1);
  
  // Commerce score → business(problemSolving) + numbers(numerical) + management(logical)
  const commerceScore = (numerical * 0.3) + (logical * 0.3) + (problemSolving * 0.3) + (verbal * 0.1);
  
  // Arts score → creativity(spatial) + communication(verbal)
  const artsScore = (verbal * 0.5) + (logical * 0.2) + (problemSolving * 0.2) + (spatial * 0.1);

  const total = scienceScore + commerceScore + artsScore;

  const sciencePercent = total > 0 ? Math.round((scienceScore / total) * 100) : 0;
  const commercePercent = total > 0 ? Math.round((commerceScore / total) * 100) : 0;
  const artsPercent = total > 0 ? Math.round((artsScore / total) * 100) : 0;

  let recommendedStream = 'Arts';
  let matchPercentage = artsPercent;

  if (sciencePercent >= commercePercent && sciencePercent >= artsPercent) {
    recommendedStream = 'Science';
    matchPercentage = sciencePercent;
  } else if (commercePercent >= sciencePercent && commercePercent >= artsPercent) {
    recommendedStream = 'Commerce';
    matchPercentage = commercePercent;
  }

  // Simplified suggested courses and career paths logic (in a real app, query `courses` table from DB)
  // For the sake of this rule-based engine, we statically assign them, but we could also dynamically fetch.
  const streamData = {
    'Science': {
      suggested_courses: ['BSc', 'BTech', 'MBBS', 'BCA'],
      career_paths: ['Research Scientist', 'Data Scientist', 'Software Engineer', 'Doctor']
    },
    'Commerce': {
      suggested_courses: ['BCom', 'BBA', 'CA Foundation', 'CS'],
      career_paths: ['Chartered Accountant', 'Financial Analyst', 'Marketing Manager', 'Investment Banker']
    },
    'Arts': {
      suggested_courses: ['BA', 'BFA', 'LLB', 'BMM'],
      career_paths: ['Journalist', 'Lawyer', 'Psychologist', 'Civil Servant']
    }
  };

  return {
    recommended_stream: recommendedStream,
    match_percentage: matchPercentage,
    stream_percentages: {
      Science: sciencePercent,
      Commerce: commercePercent,
      Arts: artsPercent
    },
    suggested_courses: streamData[recommendedStream].suggested_courses,
    career_paths: streamData[recommendedStream].career_paths
  };
};
