import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, getRoleDashboardPath } from '@/contexts/AuthContext';
import AuthLayout from '@/components/layout/AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Lock, User, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();
  const [usernameOrId, setUsernameOrId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});

  React.useEffect(() => {
    if (isAuthenticated && user) {
      navigate(getRoleDashboardPath(user.role));
    }
  }, [isAuthenticated, user, navigate]);

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};
    
    if (!usernameOrId.trim()) {
      newErrors.username = 'Username or National ID is required';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    const result = await login(usernameOrId.trim(), password);

    if (result.success) {
      toast.success('Login successful! Redirecting...');
    } else {
      toast.error(result.error || 'Login failed');
    }

    setLoading(false);
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to access your dashboard">
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="usernameOrId" className="text-sm font-medium">
                Username or National ID
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="usernameOrId"
                  value={usernameOrId}
                  onChange={(e) => {
                    setUsernameOrId(e.target.value);
                    if (errors.username) setErrors({ ...errors, username: undefined });
                  }}
                  placeholder="Enter username or national ID"
                  className={`pl-10 h-11 ${errors.username ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                />
              </div>
              {errors.username && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.username}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  placeholder="Enter password"
                  className={`pl-10 pr-10 h-11 ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end">
              <Link to="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Sign In
                </span>
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
            <p className="text-sm font-semibold mb-3 text-foreground">Demo Credentials:</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div className="space-y-1">
                <p><span className="font-medium text-foreground">Admin:</span> admin / admin123</p>
                <p><span className="font-medium text-foreground">Doctor:</span> doctor1 / doctor123</p>
                <p><span className="font-medium text-foreground">Nurse:</span> nurse1 / nurse123</p>
                <p><span className="font-medium text-foreground">Receptionist:</span> receptionist1 / reception123</p>
              </div>
              <div className="space-y-1">
                <p><span className="font-medium text-foreground">Pharmacist:</span> pharmacist1 / pharma123</p>
                <p><span className="font-medium text-foreground">Accountant:</span> accountant1 / account123</p>
                <p><span className="font-medium text-foreground">Technician:</span> technician1 / tech123</p>
                <p><span className="font-medium text-foreground">Patient:</span> patient1 / patient123</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default LoginPage;
