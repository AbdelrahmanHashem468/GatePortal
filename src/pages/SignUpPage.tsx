import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { validateSignUpForm } from '../utils/validation';
import { ValidationError } from '../types/auth';

export const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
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
    const validationErrors = validateSignUpForm(formData.email, formData.firstName, formData.lastName, formData.password);
    setErrors(validationErrors);
    
    if (validationErrors.length > 0) {
      return;
    }

    try {
      setSubmitError('');
      await signup(formData.email, formData.firstName, formData.lastName, formData.password);
      navigate('/app');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create account. Please try again.';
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
      <Card title="Create Account">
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
            id="firstName"
            name="firstName"
            type="text"
            label="First Name"
            value={formData.firstName}
            onChange={handleInputChange}
            error={getFieldError('firstName')}
            placeholder="Enter your first name"
            required
          />
          
          <Input
            id="lastName"
            name="lastName"
            type="text"
            label="Last Name"
            value={formData.lastName}
            onChange={handleInputChange}
            error={getFieldError('lastName')}
            placeholder="Enter your last name"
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
            placeholder="Create a secure password"
            required
          />
          
          <div className="password-requirements">
            <p className="requirements-title">Password must contain:</p>
            <ul className="requirements-list">
              <li className={formData.password.length >= 8 ? 'requirement-met' : ''}>
                At least 8 characters
              </li>
              <li className={/[a-zA-Z]/.test(formData.password) ? 'requirement-met' : ''}>
                At least one letter
              </li>
              <li className={/\d/.test(formData.password) ? 'requirement-met' : ''}>
                At least one number
              </li>
              <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'requirement-met' : ''}>
                At least one special character
              </li>
            </ul>
          </div>
          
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
            Create Account
          </Button>
          
          <p className="auth-link">
            Already have an account? <Link to="/signin">Sign in</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};