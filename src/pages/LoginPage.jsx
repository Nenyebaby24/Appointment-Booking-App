import LoginForm from '../components/auth/LoginForm';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-4">
      {/* Brand Logo / Name */}
      <div className="mb-8 text-center">
        <span className="text-5xl">🦷</span>
        <h1 className="text-3xl font-bold text-blue-900 mt-2">BrightSmile Dental</h1>
      </div>

      <div className="w-full max-w-md">
        <Card>
          <h2 className="text-xl font-semibold mb-6 text-gray-800">Welcome Back</h2>
          
          <LoginForm />
          
          <div className="mt-6 text-center text-sm text-gray-600">
            Need an appointment?{' '}
            <Link to="/signup" className="text-blue-600 font-bold hover:underline">
              Create an account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}