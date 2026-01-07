import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      alert('Check your email for the confirmation link!');
      navigate('/login');
    }
  };

  return (
    <form onSubmit={handleSignup} className="flex flex-col gap-4">
      <Input 
        label="Email Address" 
        type="email" 
        onChange={(e) => setEmail(e.target.value)} 
        required 
      />
      <Input 
        label="Create Password" 
        type="password" 
        onChange={(e) => setPassword(e.target.value)} 
        required 
      />
      <Button type="submit" variant="primary">
        {loading ? 'Creating Account...' : 'Register as Patient'}
      </Button>
    </form>
  );
}