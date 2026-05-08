import React, { useState } from 'react';
import { Eye, EyeOff, BookOpen, Lightbulb, Sparkles, GraduationCap } from 'lucide-react';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isPassword?: boolean;
}

const FloatingInput: React.FC<FloatingInputProps> = ({ label, isPassword, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : 'text';

  return (
    <div className="relative w-full">
      <input
        type={inputType}
        className={`block px-4 ${isPassword ? 'pr-12' : ''} pb-2.5 pt-5 w-full text-base text-slate-900 bg-transparent rounded-xl border-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer transition-colors`}
        placeholder=" "
        {...props}
      />
      <label className="absolute text-base text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-3.5 z-10 origin-[0] left-4 bg-white px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:-translate-x-0.5 cursor-text transition-all pointer-events-none">
        {label}
      </label>
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors focus:outline-none z-10 cursor-pointer"
        >
          {showPassword ? <EyeOff strokeWidth={1.5} size={20} /> : <Eye strokeWidth={1.5} size={20} />}
        </button>
      )}
    </div>
  );
};

export default function App() {
  const [mode, setMode] = useState<'login' | 'signup' | 'dashboard' | 'forgot_password'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  React.useEffect(() => {
    const savedEmail = localStorage.getItem('student_portal_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  // Mock DB
  const [users, setUsers] = useState([{ email: 'student@example.com', password: 'password123' }]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      
      if (mode === 'login') {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          if (rememberMe) {
            localStorage.setItem('student_portal_email', email);
          } else {
            localStorage.removeItem('student_portal_email');
          }
          setMode('dashboard');
          setPassword('');
        } else {
          setError("Invalid email/student ID or password.");
        }
      } else if (mode === 'signup') {
        // Sign up logic
        if (!name || !email || !password || !confirmPassword) {
           setError("Please fill in all fields.");
           return;
        }
        if (password !== confirmPassword) {
           setError("Passwords do not match.");
           return;
        }
        
        if (users.find(u => u.email === email)) {
           setError("An account with this email/ID already exists.");
           return;
        }
        
        setUsers([...users, { email, password }]);
        setSuccessMsg("Account created successfully! Please log in.");
        
        setMode('login');
        setPassword('');
        setConfirmPassword('');
      } else if (mode === 'forgot_password') {
        if (!email || !password || !confirmPassword) {
           setError("Please fill in all fields.");
           return;
        }
        if (password !== confirmPassword) {
           setError("Passwords do not match.");
           return;
        }

        const userIndex = users.findIndex(u => u.email === email);
        if (userIndex !== -1) {
           const updatedUsers = [...users];
           updatedUsers[userIndex] = { ...updatedUsers[userIndex], password };
           setUsers(updatedUsers);
           setSuccessMsg("Account password updated successfully! Please log in.");
        } else {
           setError("No account found with this email/ID.");
           return;
        }
        
        setMode('login');
        setPassword('');
        setConfirmPassword('');
      }
    }, 1500);
  };

  const toggleMode = (e: React.MouseEvent) => {
    e.preventDefault();
    setMode(mode === 'login' ? 'signup' : 'login');
    setError(null);
    setSuccessMsg(null);
    setPassword('');
    setConfirmPassword('');
  };

  const goToForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    setMode('forgot_password');
    setError(null);
    setSuccessMsg("Enter your email and new password to update your account.");
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 sm:p-8 overflow-hidden bg-watermark">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300 blur-[120px] opacity-60 pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-sky-200 blur-[120px] opacity-70 pointer-events-none mix-blend-multiply" />

      {/* Main Split-Screen Card */}
      <main className="relative z-10 w-full max-w-[1100px] min-h-[650px] bg-white rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.06)] flex overflow-hidden border border-slate-100 transition-all duration-500">
        
        {/* Left Side: Visual Composition (Illustration Alternative) */}
        <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-blue-50 to-blue-100/50 items-center justify-center p-12 overflow-hidden">
          {/* Subtle grid overlay in illustration area */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Abstract floating shapes for soft glassmorphism composition */}
          <div className="absolute top-20 right-20 w-48 h-48 bg-blue-300/40 rounded-full blur-3xl mix-blend-multiply" />
          <div className="absolute bottom-20 left-20 w-56 h-56 bg-sky-300/30 rounded-full blur-3xl mix-blend-multiply" />
          
          <div className="relative z-10 w-full max-w-sm aspect-square">
            {/* Main Glass Form */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[2.5rem] shadow-[0_15px_35px_rgba(0,0,0,0.04)] rotate-3 transform transition-transform hover:rotate-0 duration-700 ease-out" />
            
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/20 rounded-[2.5rem] flex items-center justify-center shadow-inner" />

            {/* Simulated 3D Elements using layered refined icons */}
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              
              <div className="relative transform transition-all duration-500">
                <div className="absolute inset-0 bg-blue-900/5 blur-xl rounded-full" />
                <BookOpen strokeWidth={1} size={110} className="text-blue-800 relative z-10 drop-shadow-sm -translate-y-4" />
              </div>

              <div className="absolute top-1/4 right-1/4 translate-x-4 -translate-y-4 transition-all duration-500 delay-100">
                <div className="absolute inset-0 bg-yellow-200/50 blur-xl rounded-full" />
                <Lightbulb strokeWidth={1.5} size={50} className="text-amber-500 relative z-10 drop-shadow-md" />
              </div>

              <Sparkles strokeWidth={1.5} size={28} className="absolute bottom-1/4 left-1/4 text-blue-400 rotate-12 transition-all duration-500 delay-200" />
              <GraduationCap strokeWidth={1.5} size={36} className="absolute top-[15%] left-[20%] text-sky-500 -rotate-12 transition-all duration-500 delay-300" />
            </div>

            {/* Floating UI Elements matching modern aesthetic */}
            <div className="absolute -bottom-8 -right-8 w-40 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 flex items-center space-x-3 shadow-[0_10px_25px_rgba(37,99,235,0.08)] transform -rotate-2">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex flex-col space-y-1">
                <div className="h-2 w-16 bg-slate-200 rounded-full" />
                <div className="h-2 w-10 bg-slate-200 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Focus Login Form or Dashboard */}
        <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-8 sm:px-16 md:px-24 py-16 overflow-y-auto">
          {mode === 'dashboard' ? (
            <div className="w-full max-w-sm mx-auto flex flex-col items-center text-center py-10 transition-all duration-500 animate-in fade-in zoom-in-95">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 border border-green-100 shadow-sm">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl font-semibold text-slate-800 tracking-tight mb-3">
                Login Successful!
              </h2>
              <p className="text-slate-500 mb-10 text-base">
                Your login has been successfully completed. Connect to access your academic dashboard.
              </p>
              <button
                onClick={() => setMode('login')}
                className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200 focus:ring-offset-2"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="w-full max-w-sm mx-auto flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-300">
              
              {/* Branding/Logo Area */}
              <div className="w-14 h-14 bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center mb-8 shadow-[0_8px_16px_rgba(30,58,138,0.2)]">
                <GraduationCap size={30} strokeWidth={2} className="text-white -translate-y-0.5" />
              </div>

              <h1 className="text-3xl font-semibold text-slate-800 tracking-tight mb-2">
                {mode === 'login' ? 'Student Login Portal' : mode === 'signup' ? 'Student Sign Up Portal' : 'Update Password'}
              </h1>
              <p className="text-slate-500 mb-8 text-sm font-medium">
                {mode === 'login' 
                  ? 'Enter your credentials to access your academic dashboard.' 
                  : mode === 'signup'
                  ? 'Create your academic profile to get started.'
                  : 'Enter your email and new password to update your account.'}
              </p>

              {error && (
                <div className="w-full p-3 mb-6 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm text-center font-medium">
                  {error}
                </div>
              )}

              {successMsg && (
                <div className="w-full p-3 mb-6 bg-green-50 text-green-700 border border-green-200 rounded-xl text-sm text-center font-medium">
                  {successMsg}
                </div>
              )}

              {/* Form */}
              <form className="w-full space-y-6" onSubmit={handleSubmit} autoComplete="off">
                
                {mode === 'signup' && (
                  <FloatingInput
                    label="Full Name"
                    id="signup-name"
                    name="name"
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                )}

                <FloatingInput
                  label="Email"
                  id="login-credential"
                  name="credential"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                  <div className="space-y-4">
                    <FloatingInput
                      label={mode === 'forgot_password' ? "New Password" : "Password"}
                      isPassword
                      id="login-password"
                      name="password"
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />

                    {(mode === 'signup' || mode === 'forgot_password') && (
                      <FloatingInput
                        label="Confirm Password"
                        isPassword
                        id="signup-confirm-password"
                        name="confirm-password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    )}
                    
                    {mode === 'login' && (
                      <div className="flex items-center justify-between w-full pt-1">
                        <label className="flex items-center space-x-2 cursor-pointer group">
                          <div className="relative flex items-center justify-center w-5 h-5 rounded-[4px] border-2 border-slate-300 group-hover:border-blue-600 transition-colors bg-white overflow-hidden">
                            <input 
                              type="checkbox" 
                              className="peer absolute opacity-0 w-full h-full cursor-pointer" 
                              checked={rememberMe}
                              onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <div className="absolute inset-0 bg-blue-600 scale-0 peer-checked:scale-100 transition-transform duration-200 ease-out flex items-center justify-center">
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                          <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">
                            Remember Me
                          </span>
                        </label>
                        <a
                          href="#"
                          onClick={goToForgotPassword}
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors focus:outline-none focus:underline"
                        >
                          Forgot Password?
                        </a>
                      </div>
                    )}
                  </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group flex items-center justify-center space-x-2 relative w-full py-4 bg-gradient-to-br from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white rounded-xl font-medium tracking-wide transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-800 shadow-[0_8px_20px_rgb(30,58,138,0.3)] hover:shadow-[0_8px_30px_rgb(30,58,138,0.4)] mt-2 disabled:opacity-80 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin rounded-full" />
                      <span>{mode === 'login' ? 'Logging in...' : mode === 'signup' ? 'Creating account...' : 'Updating...'}</span>
                    </>
                  ) : (
                    <span>{mode === 'login' ? 'Login' : mode === 'signup' ? 'Create Account' : 'Update Password'}</span>
                  )}
                </button>

                <div className="text-center mt-6">
                  {mode === 'forgot_password' ? (
                    <p className="text-sm text-slate-500 font-medium">
                      Remembered your password?{' '}
                      <a href="#" onClick={(e) => { e.preventDefault(); setMode('login'); setError(null); setSuccessMsg(null); }} className="text-blue-700 font-semibold hover:text-blue-900 hover:underline px-1 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded">
                        Back to Login
                      </a>
                    </p>
                  ) : (
                    <p className="text-sm text-slate-500 font-medium">
                      {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
                      <a href="#" onClick={toggleMode} className="text-blue-700 font-semibold hover:text-blue-900 hover:underline px-1 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded">
                        {mode === 'login' ? 'Sign Up' : 'Login'}
                      </a>
                    </p>
                  )}
                </div>
              </form>
              
              <p className="text-center w-full mt-10 text-xs text-slate-400 font-medium pb-4">
                By {mode === 'login' ? 'logging in' : mode === 'signup' ? 'signing up' : 'updating password'}, you agree to the University's <a href="https://www.example.com/acceptable-use-policy" target="_blank" rel="noreferrer" className="text-blue-600 underline hover:text-blue-800 transition-colors">Acceptable Use Policy</a>.
              </p>
            </div>
          )}
        </div>
        
      </main>
    </div>
  );
}

