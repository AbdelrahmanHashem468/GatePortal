import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { validateSignInForm } from '../utils/validation';
import { ValidationError } from '../types/auth';

export const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [submitError, setSubmitError] = useState<string>('');

  const getFieldError = (fieldName: string): string | undefined => {
    return errors.find(error => error.field === fieldName)?.message;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateSignInForm(formData.email, formData.password);
    setErrors(validationErrors);
    
    if (validationErrors.length > 0) {
      return;
    }

    try {
      setSubmitError('');
      await login(formData.email, formData.password);
      navigate('/app');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Invalid email or password. Please try again.';
      setSubmitError(errorMessage);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field error when user starts typing
    if (errors.find(error => error.field === name)) {
      setErrors(prev => prev.filter(error => error.field !== name));
    }
  };

  return (
    <div className="auth-container">
      <Card title="Sign In">
        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={handleInputChange}
            error={getFieldError('email')}
            placeholder="Enter your email"
            required
          />
          
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            value={formData.password}
            onChange={handleInputChange}
            error={getFieldError('password')}
            placeholder="Enter your password"
            required
          />
          
          {submitError && (
            <div className="error-message">
              {submitError}
            </div>
          )}
          
          <Button 
            type="submit" 
            loading={loading}
            disabled={loading}
            size="lg"
          >
            Sign In
          </Button>
          
          <p className="auth-link">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};