import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import authService from "@/services/authService";
import { BrainCircuit, Mail, Lock, ArrowRight } from "lucide-react";
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('alex@timetoprogram.com');
  const [password, setPassword] = useState('Test@123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusField, setFocusedField] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await authService.login(email, password);
      login(user, token);
      toast.success('Logged in successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to login. Please check your credentials.');
      toast.error(err.message || 'Failed to login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">

      <div className=""/>

      <div className="">
        <div className="">
          {/*Header */}
          <div className="">
            <div className="">
              <BrainCircuit className="" strokeWidth={2}></BrainCircuit>
            </div>
            <h1 className="">
              Welcome back
            </h1>
            <p className="">
              Sign in to continue your journey
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default LoginPage