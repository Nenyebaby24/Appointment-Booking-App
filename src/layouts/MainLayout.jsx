import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import Button from '../components/ui/Button';

export default function MainLayout({ children }) {
  const { user } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg font-bold">🦷</div>
          <h1 className="text-xl font-bold text-gray-800">BrightSmile Dental</h1>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <>
              <span className="text-sm text-gray-600 hidden md:block">
                Welcome, <strong>{user.email}</strong>
              </span>
              <Button className="bg-blue-600 text-white pointer-cursor" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto py-8 px-4">
        {children}
      </main>

      {/* Simple Footer */}
      <footer className="text-center py-10 text-gray-400 text-sm">
        © 2026 BrightSmile Dental Clinic. All rights reserved.
      </footer>
    </div>
  );
}