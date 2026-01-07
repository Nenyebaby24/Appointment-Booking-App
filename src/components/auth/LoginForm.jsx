import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Troubleshooting tip: 
    // console.log("Attempting login with:", email); 

    const { error } = await supabase.auth.signInWithPassword({ 
      email: email.trim(), // trim() removes accidental spaces
      password 
    });
    
    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      navigate('/booking');
    }
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-4">
      <Input 
        label="Email"
        type="email" 
        placeholder="doctor@example.com"
        value={email} // <--- ADD THIS
        onChange={(e) => setEmail(e.target.value)} 
        required
      />
      <Input 
        label="Password"
        type="password" 
        placeholder="••••••••" 
        value={password} // <--- ADD THIS
        onChange={(e) => setPassword(e.target.value)} 
        required
      />
      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
}