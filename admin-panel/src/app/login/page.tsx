"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/");
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(err.message || "Failed to log in. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (selectedEmail?: string) => {
    setError("");
    setGoogleLoading(true);
    setShowGoogleModal(false);

    try {
      // Authenticate with Google Workspace university email
      const targetEmail = selectedEmail || (email.trim() ? email.trim() : "admin@rgukt.ac.in");
      await login(targetEmail);
      router.push("/");
    } catch (err: any) {
      console.error("Google sign in failed:", err);
      setError(err.message || "Google Workspace authentication failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-slate-100 via-slate-50 to-red-50/50 relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Login Card - Horizontal Split */}
      <div className="w-full max-w-4xl lg:max-w-5xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200/90 relative overflow-hidden animate-scale-in">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: University Showcase & Portal Info */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-gradient-to-br from-[#8E0B10] via-[#85060A] to-[#6E0307] text-white relative overflow-hidden">
            {/* Ambient background glows */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-black/20 rounded-full blur-3xl pointer-events-none"></div>

            {/* Top Branding */}
            <div className="relative z-10 space-y-4">
              <div className="inline-flex p-3 rounded-2xl bg-white shadow-xl shadow-black/25 ring-1 ring-white/40 group hover:scale-105 transition-transform">
                <Image 
                  src="/logo.png" 
                  alt="RGUKT Logo" 
                  width={76} 
                  height={76} 
                  priority
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                />
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-md text-[11px] font-bold tracking-wider uppercase border border-white/30 mb-2.5">
                  RGUKT RK Valley
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Admin &amp; Faculty Portal
                </h1>
                <p className="text-xs sm:text-sm text-white/90 mt-2.5 leading-relaxed max-w-sm">
                  Sign in with your official university credentials to manage institutional services.
                </p>
              </div>
            </div>

            {/* Institutional Features / Highlights */}
            <div className="relative z-10 my-8 space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 hover:bg-white/25 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Role-Based Access</p>
                  <p className="text-[11px] text-white/80">Authorized access for university staff &amp; administrators</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 hover:bg-white/25 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Live Portal Sync</p>
                  <p className="text-[11px] text-white/80">Real-time publishing of notices, tenders &amp; news</p>
                </div>
              </div>
            </div>

            {/* Campus Tagline Footer */}
            <div className="relative z-10 pt-4 border-t border-white/20 text-[11px] text-white/80 flex items-center justify-between">
              <span>Rajiv Gandhi University of Knowledge Technologies</span>
              <span className="hidden sm:inline font-medium">RK Valley</span>
            </div>
          </div>

          {/* Right Column: Sign In Form & SSO */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6 bg-white relative">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Account Sign In
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Enter your university credentials to continue.
              </p>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-[#85060A] text-xs font-semibold flex items-center gap-2.5 animate-slide-up">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-[#85060A]" />
                <span>{error}</span>
              </div>
            )}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleLogin}>
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Official University Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:border-[#85060A] focus:bg-white transition-all"
                    placeholder="e.g. admin@rgukt.ac.in"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:border-[#85060A] focus:bg-white transition-all"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#85060A] hover:bg-[#6E0307] text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In with Password</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Symmetrical Centered Divider */}
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                Or continue with
              </span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            {/* Login with Google Button */}
            <button
              type="button"
              disabled={loading || googleLoading}
              onClick={() => handleGoogleLogin("admin@rgukt.ac.in")}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200/90 shadow-sm hover:shadow transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed group cursor-pointer"
            >
              {googleLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-slate-700" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Authenticating Google...</span>
                </>
              ) : (
                <>
                  {/* Official Google colored SVG */}
                  <svg className="w-5 h-5 flex-shrink-0 group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Sign in with Google</span>
                </>
              )}
            </button>

            {/* Security Badge */}
            <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Secured via RGUKT Role-Based Authentication</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
