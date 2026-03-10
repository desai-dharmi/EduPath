import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import { apiService, AptitudeScores } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';

interface Question {
  id: number;
  category: 'interest' | 'numerical' | 'logical' | 'spatial' | 'verbal' | 'problemSolving';
  question: string;
  options: { label: string; value: string; correct?: boolean }[];
  explanation?: string;
  level?: 'easy' | 'medium' | 'hard';
}

// INTEREST ASSESSMENT QUESTIONS (10 questions)
const interestQuestions: Question[] = [
  {
    id: 1, category: 'interest',
    question: 'Which activities do you enjoy the most?',
    options: [
      { label: 'Solving math problems and calculations', value: 'science' },
      { label: 'Reading books and writing stories', value: 'arts' },
      { label: 'Managing money and business ideas', value: 'commerce' },
      { label: 'Building things and fixing gadgets', value: 'science' }
    ]
  },
  {
    id: 2, category: 'interest',
    question: 'What type of books/movies do you prefer?',
    options: [
      { label: 'Science fiction and technology', value: 'science' },
      { label: 'Romance and drama stories', value: 'arts' },
      { label: 'Business and success stories', value: 'commerce' },
      { label: 'Mystery and puzzle solving', value: 'science' }
    ]
  },
  {
    id: 3, category: 'interest',
    question: 'Your ideal weekend activity would be:',
    options: [
      { label: 'Science experiments or coding', value: 'science' },
      { label: 'Writing poetry or painting', value: 'arts' },
      { label: 'Managing a budget or selling online', value: 'commerce' },
      { label: 'Solving puzzles or brain teasers', value: 'science' }
    ]
  },
  {
    id: 4, category: 'interest',
    question: 'Which school subjects do you enjoy most?',
    options: [
      { label: 'Mathematics and Physics', value: 'science' },
      { label: 'English Literature and History', value: 'arts' },
      { label: 'Economics and Accountancy', value: 'commerce' },
      { label: 'Computer Science and Chemistry', value: 'science' }
    ]
  },
  {
    id: 5, category: 'interest',
    question: 'What career sounds most appealing to you?',
    options: [
      { label: 'Engineer or Scientist', value: 'science' },
      { label: 'Writer or Psychologist', value: 'arts' },
      { label: 'Business Manager or Accountant', value: 'commerce' },
      { label: 'Doctor or Researcher', value: 'science' }
    ]
  },
  {
    id: 6, category: 'interest',
    question: 'How do you approach problems?',
    options: [
      { label: 'Analyze with logic and data', value: 'science' },
      { label: 'Consider emotions and perspectives', value: 'arts' },
      { label: 'Look for practical solutions', value: 'commerce' },
      { label: 'Experiment with different approaches', value: 'science' }
    ]
  },
  {
    id: 7, category: 'interest',
    question: 'Your favorite type of project would be:',
    options: [
      { label: 'Building a robot or app', value: 'science' },
      { label: 'Writing a story or creating art', value: 'arts' },
      { label: 'Starting a small business', value: 'commerce' },
      { label: 'Conducting a research study', value: 'science' }
    ]
  },
  {
    id: 8, category: 'interest',
    question: 'Which skills do you want to develop?',
    options: [
      { label: 'Technical and analytical skills', value: 'science' },
      { label: 'Creative and communication skills', value: 'arts' },
      { label: 'Business and financial skills', value: 'commerce' },
      { label: 'Medical and research skills', value: 'science' }
    ]
  },
  {
    id: 9, category: 'interest',
    question: 'What environment do you prefer working in?',
    options: [
      { label: 'Laboratory or tech company', value: 'science' },
      { label: 'Creative studio or classroom', value: 'arts' },
      { label: 'Corporate office or bank', value: 'commerce' },
      { label: 'Hospital or research center', value: 'science' }
    ]
  },
  {
    id: 10, category: 'interest',
    question: 'Your role in group projects is usually:',
    options: [
      { label: 'Technical expert or problem solver', value: 'science' },
      { label: 'Creative director or communicator', value: 'arts' },
      { label: 'Organizer or financial manager', value: 'commerce' },
      { label: 'Researcher or analyst', value: 'science' }
    ]
  }
];

// APTITUDE QUESTIONS BY LEVEL (30 questions - 6 per category, 2 easy, 2 medium, 2 hard)
const aptitudeQuestions: Question[] = [
  // NUMERICAL REASONING (6 questions)
  {
    id: 11, category: 'numerical', level: 'easy',
    question: 'A car travels 120 km in 2 hours. What is its average speed?',
    options: [
      { label: '50 km/h', value: 'a' },
      { label: '60 km/h', value: 'b', correct: true },
      { label: '70 km/h', value: 'c' },
      { label: '80 km/h', value: 'd' }
    ]
  },
  {
    id: 12, category: 'numerical', level: 'easy',
    question: 'If 30% of a number is 45, what is 70% of the same number?',
    options: [
      { label: '90', value: 'a' },
      { label: '105', value: 'b', correct: true },
      { label: '120', value: 'c' },
      { label: '135', value: 'd' }
    ]
  },
  {
    id: 13, category: 'numerical', level: 'medium',
    question: 'A sum of ₹5000 amounts to ₹6000 in 2 years at simple interest. What is the rate of interest per year?',
    options: [
      { label: '8%', value: 'a' },
      { label: '10%', value: 'b', correct: true },
      { label: '12%', value: 'c' },
      { label: '15%', value: 'd' }
    ]
  },
  {
    id: 14, category: 'numerical', level: 'medium',
    question: 'If 2x + 3y = 12 and 3x + 2y = 13, what is x + y?',
    options: [
      { label: '4', value: 'a' },
      { label: '5', value: 'b', correct: true },
      { label: '6', value: 'c' },
      { label: '7', value: 'd' }
    ]
  },
  {
    id: 15, category: 'numerical', level: 'hard',
    question: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
    options: [
      { label: '0°', value: 'a' },
      { label: '7.5°', value: 'b', correct: true },
      { label: '15°', value: 'c' },
      { label: '22.5°', value: 'd' }
    ]
  },
  {
    id: 16, category: 'numerical', level: 'hard',
    question: 'If the price of sugar increases by 20%, by what percentage should consumption be reduced to keep expenditure same?',
    options: [
      { label: '16.67%', value: 'a', correct: true },
      { label: '20%', value: 'b' },
      { label: '25%', value: 'c' },
      { label: '30%', value: 'd' }
    ]
  },

  // LOGICAL THINKING (6 questions)
  {
    id: 17, category: 'logical', level: 'easy',
    question: 'All cats are animals. Some animals are dogs. Which statement is true?',
    options: [
      { label: 'All cats are dogs', value: 'a' },
      { label: 'Some cats are dogs', value: 'b' },
      { label: 'Some animals are cats', value: 'c', correct: true },
      { label: 'None of the above', value: 'd' }
    ]
  },
  {
    id: 18, category: 'logical', level: 'easy',
    question: 'Find the odd one out:',
    options: [
      { label: 'Circle', value: 'a' },
      { label: 'Square', value: 'b' },
      { label: 'Triangle', value: 'c' },
      { label: 'Sphere', value: 'd', correct: true }
    ]
  },
  {
    id: 19, category: 'logical', level: 'medium',
    question: 'If A is B\'s father and C is A\'s sister, how is C related to B?',
    options: [
      { label: 'Mother', value: 'a' },
      { label: 'Sister', value: 'b' },
      { label: 'Aunt', value: 'c', correct: true },
      { label: 'Grandmother', value: 'd' }
    ]
  },
  {
    id: 20, category: 'logical', level: 'medium',
    question: 'Complete the series: A, C, E, G, ?',
    options: [
      { label: 'H', value: 'a' },
      { label: 'I', value: 'b', correct: true },
      { label: 'J', value: 'c' },
      { label: 'K', value: 'd' }
    ]
  },
  {
    id: 21, category: 'logical', level: 'hard',
    question: 'If TEACHER is coded as 2025138518, how is STUDENT coded?',
    options: [
      { label: '192021451420', value: 'a', correct: true },
      { label: '192120451420', value: 'b' },
      { label: '192021441420', value: 'c' },
      { label: '192120441420', value: 'd' }
    ]
  },
  {
    id: 22, category: 'logical', level: 'hard',
    question: 'A is taller than B, C is shorter than A. Who is tallest?',
    options: [
      { label: 'A', value: 'a', correct: true },
      { label: 'B', value: 'b' },
      { label: 'C', value: 'c' },
      { label: 'Cannot determine', value: 'd' }
    ]
  },

  // PATTERN RECOGNITION (6 questions)
  {
    id: 23, category: 'spatial', level: 'easy',
    question: 'Complete the pattern: ○ △ ◇ ○ △ ?',
    options: [
      { label: '○', value: 'a' },
      { label: '△', value: 'b' },
      { label: '◇', value: 'c', correct: true },
      { label: '◼', value: 'd' }
    ]
  },
  {
    id: 24, category: 'spatial', level: 'easy',
    question: 'Which shape completes the pattern? □ △ ○ □ ? ○',
    options: [
      { label: '△', value: 'a', correct: true },
      { label: '○', value: 'b' },
      { label: '□', value: 'c' },
      { label: '◇', value: 'd' }
    ]
  },
  {
    id: 25, category: 'spatial', level: 'medium',
    question: 'Complete: ♠ ♥ ♦ ♠ ? ♦',
    options: [
      { label: '♠', value: 'a' },
      { label: '♥', value: 'b', correct: true },
      { label: '♦', value: 'c' },
      { label: '♣', value: 'd' }
    ]
  },
  {
    id: 26, category: 'spatial', level: 'medium',
    question: 'Complete: → ↑ ← ? →',
    options: [
      { label: '↑', value: 'a' },
      { label: '↓', value: 'b', correct: true },
      { label: '←', value: 'c' },
      { label: '→', value: 'd' }
    ]
  },
  {
    id: 27, category: 'spatial', level: 'hard',
    question: 'A cube is painted on all six sides and cut into 27 equal cubes. How many cubes have exactly 2 faces painted?',
    options: [
      { label: '8', value: 'a' },
      { label: '12', value: 'b', correct: true },
      { label: '16', value: 'c' },
      { label: '20', value: 'd' }
    ]
  },
  {
    id: 28, category: 'spatial', level: 'hard',
    question: 'How many triangles are in this figure? (Imagine a triangle with lines from vertices to center)',
    options: [
      { label: '4', value: 'a' },
      { label: '6', value: 'b' },
      { label: '8', value: 'c' },
      { label: '12', value: 'd', correct: true }
    ]
  },

  // LANGUAGE SKILLS (6 questions)
  {
    id: 29, category: 'verbal', level: 'easy',
    question: 'Pick the synonym of "Diligent":',
    options: [
      { label: 'Lazy', value: 'a' },
      { label: 'Hardworking', value: 'b', correct: true },
      { label: 'Careless', value: 'c' },
      { label: 'Slow', value: 'd' }
    ]
  },
  {
    id: 30, category: 'verbal', level: 'easy',
    question: 'Choose the correct spelling:',
    options: [
      { label: 'Accomodation', value: 'a' },
      { label: 'Accommodation', value: 'b', correct: true },
      { label: 'Acommodation', value: 'c' },
      { label: 'Acomodation', value: 'd' }
    ]
  },
  {
    id: 31, category: 'verbal', level: 'medium',
    question: 'Pick the antonym of "Benevolent":',
    options: [
      { label: 'Kind', value: 'a' },
      { label: 'Generous', value: 'b' },
      { label: 'Malevolent', value: 'c', correct: true },
      { label: 'Friendly', value: 'd' }
    ]
  },
  {
    id: 32, category: 'verbal', level: 'medium',
    question: 'Which word doesn\'t belong?',
    options: [
      { label: 'Novel', value: 'a' },
      { label: 'Poem', value: 'b' },
      { label: 'Painting', value: 'c', correct: true },
      { label: 'Essay', value: 'd' }
    ]
  },
  {
    id: 33, category: 'verbal', level: 'hard',
    question: 'Technology has reshaped education by enabling digital classrooms and online learning. Students now access resources anytime, anywhere. What is the main idea?',
    options: [
      { label: 'Technology improves exams', value: 'a' },
      { label: 'Digital tools make learning flexible', value: 'b', correct: true },
      { label: 'Students dislike classrooms', value: 'c' },
      { label: 'Education has not changed', value: 'd' }
    ]
  },
  {
    id: 34, category: 'verbal', level: 'hard',
    question: 'Which word means "fear of heights"?',
    options: [
      { label: 'Arachnophobia', value: 'a' },
      { label: 'Claustrophobia', value: 'b' },
      { label: 'Acrophobia', value: 'c', correct: true },
      { label: 'Agoraphobia', value: 'd' }
    ]
  },

  // PROBLEM SOLVING (6 questions)
  {
    id: 35, category: 'problemSolving', level: 'easy',
    question: 'A farmer has cows and hens. There are 20 heads and 48 legs in total. How many cows are there?',
    options: [
      { label: '4 cows', value: 'a' },
      { label: '6 cows', value: 'b' },
      { label: '8 cows', value: 'c', correct: true },
      { label: '12 cows', value: 'd' }
    ]
  },
  {
    id: 36, category: 'problemSolving', level: 'easy',
    question: 'You have 8 identical balls. One is heavier. What is the minimum weighings needed to find the heavy one using a balance scale?',
    options: [
      { label: '1', value: 'a' },
      { label: '2', value: 'b', correct: true },
      { label: '3', value: 'c' },
      { label: '4', value: 'd' }
    ]
  },
  {
    id: 37, category: 'problemSolving', level: 'medium',
    question: 'You have a 5L jug and a 3L jug. How do you measure exactly 4L of water?',
    options: [
      { label: 'Fill 5L, pour into 3L, empty 3L, pour remaining 2L from 5L into 3L, fill 5L again, pour into 3L until full (1L), leaving 4L in 5L jug', value: 'a', correct: true },
      { label: 'Fill both jugs and pour out 4L', value: 'b' },
      { label: 'Use a different container', value: 'c' },
      { label: 'Cannot be done', value: 'd' }
    ]
  },
  {
    id: 38, category: 'problemSolving', level: 'medium',
    question: 'A man must take a wolf, goat, and cabbage across a river. The boat can only carry him and one other. The wolf cannot be left with the goat, and the goat cannot be left with the cabbage. What is the minimum trips?',
    options: [
      { label: '5', value: 'a' },
      { label: '6', value: 'b' },
      { label: '7', value: 'c', correct: true },
      { label: '8', value: 'd' }
    ]
  },
  {
    id: 39, category: 'problemSolving', level: 'hard',
    question: 'You have 12 identical balls. One is defective (different weight). What is the minimum weighings to find the defective one using a balance scale?',
    options: [
      { label: '2', value: 'a' },
      { label: '3', value: 'b', correct: true },
      { label: '4', value: 'c' },
      { label: '5', value: 'd' }
    ]
  },
  {
    id: 40, category: 'problemSolving', level: 'hard',
    question: 'You have two ropes that each burn for 60 minutes unevenly. How do you measure 45 minutes?',
    options: [
      { label: 'Light first rope at both ends and second at one end. When first burns out (30 min), light other end of second. When it burns out, 45 min total.', value: 'a', correct: true },
      { label: 'Burn one rope completely', value: 'b' },
      { label: 'Use a timer', value: 'c' },
      { label: 'Cannot be measured', value: 'd' }
    ]
  }
];

const AptitudeQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [apiResults, setApiResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Initialize quiz with structured questions
  useEffect(() => {
    const initializeQuiz = () => {
      const savedQuiz = sessionStorage.getItem('aptitudeQuizData');
      
      if (savedQuiz) {
        const quizData = JSON.parse(savedQuiz);
        setQuestions(quizData.questions);
        setAnswers(quizData.answers);
        setCurrentQuestion(quizData.currentQuestion);
        return;
      }
      
      // Create structured quiz: 10 interest questions + 30 aptitude questions
      const selectedQuestions: Question[] = [
        ...interestQuestions,
        ...aptitudeQuestions
      ];
      
      setQuestions(selectedQuestions);
      
      sessionStorage.setItem('aptitudeQuizData', JSON.stringify({
        questions: selectedQuestions,
        answers: {},
        currentQuestion: 0
      }));
    };
    
    initializeQuiz();
  }, []);

  // Save quiz state to session storage whenever it changes
  useEffect(() => {
    if (questions.length > 0) {
      sessionStorage.setItem('aptitudeQuizData', JSON.stringify({
        questions,
        answers,
        currentQuestion
      }));
    }
  }, [questions, answers, currentQuestion]);

  // Timer effect - different time limits for different question types
  useEffect(() => {
    const currentQ = questions[currentQuestion];
    if (currentQ) {
      if (currentQ.category === 'interest') {
        setTimeLeft(15); // 30 seconds for interest questions
      } else {
        setTimeLeft(30); // 45 seconds for aptitude questions
      }
    }
  }, [currentQuestion, questions]);

  useEffect(() => {
    if (showResults) {
      sessionStorage.removeItem('aptitudeQuizData');
      loadResults();
    }
  }, [showResults]);

  useEffect(() => {
    if (showResults || timeLeft <= 0) {
      if (timeLeft <= 0) {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(prev => prev + 1);
        } else {
          setShowResults(true);
        }
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [showResults, timeLeft, currentQuestion, questions.length]);

  const formatTime = (seconds: number) => {
    return `0:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;
  const question = questions[currentQuestion];

  const handleChoiceAnswer = (value: string) => {
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);
  };

  const calculateCategoryScores = () => {
    const categoryScores = {
      numerical: { correct: 0, total: 0, percentage: 0 },
      logical: { correct: 0, total: 0, percentage: 0 },
      spatial: { correct: 0, total: 0, percentage: 0 },
      verbal: { correct: 0, total: 0, percentage: 0 },
      problemSolving: { correct: 0, total: 0, percentage: 0 }
    };

    questions.forEach(q => {
      if (q.category !== 'interest') { // Only count aptitude questions
        const userAnswer = answers[q.id];
        const correctOption = q.options.find(opt => opt.correct);
        
        categoryScores[q.category].total++;
        if (userAnswer && correctOption && userAnswer === correctOption.value) {
          categoryScores[q.category].correct++;
        }
      }
    });

    Object.keys(categoryScores).forEach(category => {
      const cat = categoryScores[category as keyof typeof categoryScores];
      cat.percentage = cat.total > 0 ? Math.round((cat.correct / cat.total) * 100) : 0;
    });

    return categoryScores;
  };

  const analyzeInterestPattern = () => {
    const interestAnswers = questions
      .filter(q => q.category === 'interest')
      .map(q => answers[q.id])
      .filter(Boolean);

    const streamCounts = {
      science: interestAnswers.filter(a => a === 'science').length,
      commerce: interestAnswers.filter(a => a === 'commerce').length,
      arts: interestAnswers.filter(a => a === 'arts').length
    };

    return streamCounts;
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const generateResults = () => {
    const scores = calculateCategoryScores();
    const interestPattern = analyzeInterestPattern();
    
    const streamScores = {
      science: 0,
      commerce: 0,
      arts: 0
    };

    // Base scores from interest assessment (40% weight)
    streamScores.science += (interestPattern.science / 10) * 40;
    streamScores.commerce += (interestPattern.commerce / 10) * 40;
    streamScores.arts += (interestPattern.arts / 10) * 40;

    // Add aptitude scores (60% weight)
    streamScores.science += (scores.numerical.percentage || 0) * 0.15;
    streamScores.science += (scores.logical.percentage || 0) * 0.15;
    streamScores.science += (scores.spatial.percentage || 0) * 0.15;
    streamScores.science += (scores.problemSolving.percentage || 0) * 0.15;

    streamScores.commerce += (scores.numerical.percentage || 0) * 0.20;
    streamScores.commerce += (scores.logical.percentage || 0) * 0.20;
    streamScores.commerce += (scores.problemSolving.percentage || 0) * 0.20;

    streamScores.arts += (scores.verbal.percentage || 0) * 0.30;
    streamScores.arts += (scores.logical.percentage || 0) * 0.15;
    streamScores.arts += (scores.problemSolving.percentage || 0) * 0.15;

    const recommendations = [
      {
        stream: "Science Stream",
        match: Math.round(streamScores.science),
        description: "Perfect for analytical minds who love discovery and problem-solving",
        careers: ["Engineer", "Doctor", "Research Scientist", "Data Analyst", "Architect"],
        color: "text-primary",
        strengths: []
      },
      {
        stream: "Commerce Stream", 
        match: Math.round(streamScores.commerce),
        description: "Ideal for business-oriented minds with strong analytical skills",
        careers: ["Business Manager", "Chartered Accountant", "Investment Banker", "Entrepreneur", "Financial Analyst"],
        color: "text-secondary",
        strengths: []
      },
      {
        stream: "Arts Stream",
        match: Math.round(streamScores.arts),
        description: "Great for creative minds with strong communication and analytical abilities",
        careers: ["Journalist", "Psychologist", "Lawyer", "Teacher", "Civil Servant", "Writer"],
        color: "text-accent",
        strengths: []
      }
    ];

    const topCategories = Object.entries(scores)
      .sort(([,a], [,b]) => (b.percentage || 0) - (a.percentage || 0))
      .slice(0, 2);

    recommendations.forEach(rec => {
      rec.strengths = topCategories.map(([category, score]) => {
        const categoryNames = {
          numerical: 'Numerical Reasoning',
          logical: 'Logical Thinking', 
          spatial: 'Pattern Recognition',
          verbal: 'Language Skills',
          problemSolving: 'Problem Solving'
        };
        return `${categoryNames[category as keyof typeof categoryNames]}: ${score.percentage}%`;
      });
    });

    return recommendations.sort((a, b) => b.match - a.match);
  };

  const sendResultsToAPI = async (scores: any) => {
    try {
      const aptitudeScores: AptitudeScores = {
        numerical: scores.numerical.percentage,
        logical: scores.logical.percentage,
        spatial: scores.spatial.percentage,
        verbal: scores.verbal.percentage,
        problemSolving: scores.problemSolving.percentage
      };

      const data = await apiService.analyzeAptitude(aptitudeScores);
      
      if (data.success) {
        return data;
      } else {
        throw new Error(data.error || 'Failed to analyze aptitude');
      }
    } catch (error) {
      console.error('Error sending results to API:', error);
      return { recommendations: generateResults() };
    }
  };

  const loadResults = async () => {
    setIsLoading(true);
    try {
      const scores = calculateCategoryScores();
      const results = await sendResultsToAPI(scores);
      
      setApiResults({
        ...results,
        recommendations: Array.isArray(results.recommendations) 
          ? results.recommendations 
          : generateResults()
      });
    } catch (error) {
      console.error('Error loading results:', error);
      setApiResults({ recommendations: generateResults() });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (!showResults) {
        sessionStorage.removeItem('aptitudeQuizData');
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [showResults]);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation user={user} />
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">Loading quiz questions...</div>
        </div>
      </div>
    );
  }

  if (showResults) {
    if (isLoading) {
      return (
        <div className="min-h-screen bg-background">
          <Navigation user={user} />
          <div className="container mx-auto px-6 py-8">
            <div className="text-center">Loading your results...</div>
          </div>
        </div>
      );
    }

    const results = apiResults?.recommendations || generateResults();
    
    return (
      <div className="min-h-screen bg-background">
        <Navigation user={user} />
        
        <main className="container mx-auto px-6 py-8">
          <Card className="max-w-4xl mx-auto card-elevated animate-bounce-in">
            <CardHeader className="text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-primary-foreground" />
              </div>
              <CardTitle className="text-3xl font-bold text-foreground">
                Your Personalized Results
              </CardTitle>
              <p className="text-muted-foreground">
                Based on your interests and aptitude, here are our recommendations
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {Array.isArray(results) && results.map((result, index) => (
                <div key={index} className={`p-6 rounded-xl border-2 ${
                  index === 0 ? 'border-primary bg-primary/5' : 'border-border bg-card'
                } transition-all hover:shadow-lg`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className={`text-xl font-bold ${result.color} mb-2`}>
                        {result.stream}
                        {index === 0 && (
                          <Badge className="ml-3 bg-gradient-primary text-primary-foreground">
                            Best Match
                          </Badge>
                        )}
                      </h3>
                      <p className="text-muted-foreground">{result.description}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${result.color}`}>{result.match}%</div>
                      <div className="text-sm text-muted-foreground">Match</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <Progress value={result.match} className="h-3" />
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Potential Career Paths:</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.careers.map((career, careerIndex) => (
                        <Badge key={careerIndex} variant="secondary" className="text-xs">
                          {career}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-center space-x-4 pt-6">
                <Button 
                  onClick={() => navigate('/career-paths')}
                  className="btn-hero"
                >
                  Explore Career Paths
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/colleges')}
                  className="focus-ring"
                >
                  Find Colleges
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        <Card className="max-w-2xl mx-auto card-elevated animate-fade-in">
          <CardHeader className="text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <Badge variant="secondary" className="text-sm">
                {question.category === 'interest' ? 'Interest Assessment' : 'Aptitude Test'}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Question {currentQuestion + 1} of {questions.length}
              </Badge>
              <Badge 
                variant={timeLeft < 10 ? "destructive" : "outline"} 
                className="text-sm flex items-center gap-1"
              >
                <Clock className="h-3 w-3" />
                {formatTime(timeLeft)}
              </Badge>
            </div>
            <CardTitle className="text-2xl font-bold text-foreground mb-4">
              {question.category === 'interest' 
                ? "Let's understand your interests" 
                : "Aptitude Assessment"}
            </CardTitle>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Progress</span>
                <span className="font-medium text-primary">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>
          </CardHeader>

          <CardContent className="space-y-8">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground mb-8">
                {question.question}
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {question.options.map((option, index) => (
                  <label
                    key={option.value}
                    className={`p-4 rounded-xl border-2 transition-all hover:scale-105 focus-ring text-left cursor-pointer ${
                      answers[question.id] === option.value
                        ? 'border-primary bg-primary/10 shadow-glow'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option.value}
                        checked={answers[question.id] === option.value}
                        onChange={() => handleChoiceAnswer(option.value)}
                        className="mr-3 h-4 w-4 text-primary focus:ring-primary border-gray-300"
                      />
                      <div className="font-medium">{option.label}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-6">
              <Button
                onClick={handleBack}
                variant="outline"
                disabled={currentQuestion === 0}
                className="focus-ring"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              <Button
                onClick={handleNext}
                disabled={!answers[question.id]}
                className="btn-hero"
              >
                {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AptitudeQuiz;