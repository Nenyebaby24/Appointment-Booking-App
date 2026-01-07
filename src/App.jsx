import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BookingPage from './pages/BookingPage';

/**
 * ProtectedRoute:
 * A helper component that checks if a user is logged in.
 * If not, it sends them back to the login page.
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/booking" /> : <LoginPage />} 
        />
        <Route 
          path="/signup" 
          element={user ? <Navigate to="/booking" /> : <SignupPage />} 
        />

        {/* Protected Application Routes */}
        <Route 
          path="/booking" 
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          } 
        />

        {/* Redirect logic for the root path (/) */}
        <Route 
          path="/" 
          element={<Navigate to={user ? "/booking" : "/login"} />} 
        />

        {/* Catch-all: 404 Not Found */}
        <Route 
          path="*" 
          element={<div className="p-20 text-center">404 - Page Not Found</div>} 
        />
      </Routes>
    </Router>
  );
}

export default App;