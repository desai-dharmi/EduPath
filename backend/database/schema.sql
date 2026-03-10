-- Database Schema for EduPath (PostgreSQL via Supabase)

-- 1. Profiles Table (extends Supabase Auth users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  grade VARCHAR(50), -- e.g. "10th pass", "12th pass", "Current year"
  preferred_language VARCHAR(50),
  location TEXT,
  academic_interests TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Streams Table
CREATE TABLE public.streams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE, -- e.g., Science, Commerce, Arts
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Courses Table
CREATE TABLE public.courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  stream_id UUID REFERENCES public.streams(id) ON DELETE CASCADE,
  course_name VARCHAR(150) NOT NULL,
  description TEXT,
  career_outcomes TEXT[],
  salary_range VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Quiz Questions Table
CREATE TABLE public.quiz_questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category VARCHAR(50) NOT NULL, -- e.g., numerical, logical, spatial, verbal, problemSolving
  question_text TEXT NOT NULL,
  options JSONB NOT NULL, -- e.g., [{"id": "a", "text": "Option A"}, ...]
  correct_option_id VARCHAR(10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Quiz Responses Table
CREATE TABLE public.quiz_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id UUID REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  selected_option_id VARCHAR(10),
  is_correct BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Quiz Results Table (Stores the aggregated results)
CREATE TABLE public.quiz_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  scores JSONB NOT NULL, -- e.g., {"numerical": 80, "logical": 90}
  recommended_stream_id UUID REFERENCES public.streams(id),
  match_percentages JSONB, -- e.g., {"Science": 82, "Commerce": 65}
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Colleges Table
CREATE TABLE public.colleges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location TEXT,
  latitude DECIMAL,
  longitude DECIMAL,
  distance_label VARCHAR(100),
  medium_of_instruction VARCHAR(100),
  courses_offered TEXT[],
  cutoff_info TEXT,
  established_year INTEGER,
  rating DECIMAL(3,2),
  fees VARCHAR(100),
  facilities JSONB, -- e.g., {"hostel": true, "lab": true, "library": true, "wifi": true}
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Scholarships Table
CREATE TABLE public.scholarships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  eligibility TEXT[],
  deadline TIMESTAMP WITH TIME ZONE,
  amount VARCHAR(100),
  application_link TEXT,
  category VARCHAR(100),
  provider VARCHAR(255),
  status VARCHAR(50), -- e.g., 'open', 'closing-soon', 'closed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Timeline Events Table
CREATE TABLE public.timeline_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100), -- admission, exam, scholarship, counseling
  priority_level VARCHAR(50), -- low, medium, high
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Bookmarks Table
CREATE TABLE public.bookmarks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type VARCHAR(50) NOT NULL, -- 'college', 'course', 'scholarship'
  item_id UUID NOT NULL, -- ID of the bookmarked item (polymorphic)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, item_type, item_id)
);

-- 11. Study Resources Table
CREATE TABLE public.study_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50), -- 'e-book', 'practice-test', 'career-guide'
  url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
