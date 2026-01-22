import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Card, 
  Container, 
  CircularProgress 
} from '@mui/material';
import 'react-bootstrap/Button';
import 'notistack'; // Toast notifications ke liye

// Styles import
import './login.scss';

// TypeScript Interface for Form Data
interface LoginFormData {
  email: string;
  password: string;
}

// Props Interface (Component ke liye abhi props ki zarurat nahi hai, liye hum default props use kar rahe hain)
interface NewLoginPageProps {}

const NewLoginPage: React.FC<NewLoginPageProps> = () => {
  const navigate = useNavigate();

  // State Variables
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<boolean>(false);

  // Input change handle karega email aur password update hoga
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Login Submit Function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validation check
    if (!formData.email || !formData.password) {
      setError("Please fill in both fields.");
      return;
    }

    // Error clear karein
    setError('');
    setLoading(true);
    setSuccess(false);

    // Simulate API Call (Backend connect hote jayega jab backend ready hoga)
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      // Success Toast show karein
      // @ts-ignore (Agar ye TypeScript error aaye to ignore kar sakte hain kyunki `showSnackbar` wala function nahi hai)
      console.log('Login Successful!', { email: formData.email });

      // Login hone par redirect (Dashboard page)
      navigate('/dashboard');
      
    }, 2000);
  };

  return (
    <Box className="login-page-container">
      <Container className="login-wrapper">
        <Card className="login-card">
          <Box className="login-header">
            <Typography variant="h4" className="login-title">
              {/* Logo ya icon yahan add kar sakte hain */}
              Welcome to <span style={{ color: '#e91e63', fontWeight: 'bold' }}> 1Exch</span>
            </Typography>
            <Typography variant="subtitle2" className="login-subtitle">
              Please enter your credentials to continue
            </Typography>
          </Box>

          {/* Error Message */}
          {error && (
            <Box className="error-message">
              <Typography variant="body2" color="#d32f2f" align="center">
                {error}
              </Typography>
            </Box>
          )}

          <Box component="form" onSubmit={handleSubmit} className="login-form">
            {/* Email Input Field */}
            <Box className="input-group">
              <TextField
                label="Email Address"
                variant="outlined"
                type="email"
                placeholder="Enter your email"
                fullWidth
                InputProps={{
                  classes: { root: 'custom-input' }
                }}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Box>

            {/* Password Input Field */}
            <Box className="input-group">
              <TextField
                label="Password"
                variant="outlined"
                type="password"
                placeholder="Enter your password"
                fullWidth
                InputProps={{
                  classes: { root: 'custom-input' }
                }}
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Box>

            {/* Login Button with Loading Spinner */}
            <Button 
              type="submit" 
              variant="contained" 
              className="login-btn" 
              disabled={loading}
              startIcon={loading ? <CircularProgress size={24} color="inherit" /> : null}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </Box>

          {/* Register Link */}
          <Box className="register-link">
            <Typography variant="body2" align="center">
              Don't have an account?{' '}
              <a href="/register" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 'bold' }}>
                Sign Up
              </a>
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default NewLoginPage;