import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Index from './pages/Index';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Timeline from './pages/Timeline';
import CareerPaths from './pages/CareerPaths';
import Colleges from './pages/Colleges';
import Scholarships from './pages/Scholarships';
import AptitudeQuiz from './pages/AptitudeQuiz';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/career-paths" element={<CareerPaths />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/aptitude-quiz" element={<AptitudeQuiz />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;