import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import authService from "@/services/authService";
import { BrainCircuit, Mail, Lock, ArrowRight } from "lucide-react";
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusField, setFocusedField] = useState(null);

  const navigate = useNavigate();


  return (
    <div>RegisterPage</div>
  )
}

export default RegisterPage