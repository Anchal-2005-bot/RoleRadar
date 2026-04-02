import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StarField } from './components/stars/StarField';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AnalyzerPage from './pages/AnalyzerPage';
import ResultsPage from './pages/ResultsPage';
import Navbar from './components/layout/Navbar';
import { useAuthStore } from './store/useAuthStore';
import { useEffect } from 'react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuthStore();
  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  return <>{children}</>;
};

function App() {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    // Stub until firebase is configured
    setTimeout(() => {
      // Auto-mocking a logged in state for development until user provides firebase keys
      setUser({ uid: 'mock-123', email: 'test@roleradar.co', displayName: 'Cosmic Explorer' } as any);
      // setUser(null); // uncomment to test auth
      setLoading(false);
    }, 500);
  }, []);

  return (
    <Router>
      <StarField />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            
            <Route path="/dashboard" element={
              <ProtectedRoute><DashboardPage /></ProtectedRoute>
            } />
            
            <Route path="/analyze" element={
              <ProtectedRoute><AnalyzerPage /></ProtectedRoute>
            } />
            
            <Route path="/results/:id" element={
              <ProtectedRoute><ResultsPage /></ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
