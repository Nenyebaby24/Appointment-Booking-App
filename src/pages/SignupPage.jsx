import SignupForm from '../components/auth/SignupForm';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <Card title="New Patient Registration">
          <SignupForm />
          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue-600 font-bold">Login</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}