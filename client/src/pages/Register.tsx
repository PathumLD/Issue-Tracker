import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, loading, error, clearError } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        try {
            await register(email, password, name);
            navigate('/dashboard');
        } catch (err) {
            // Error handling
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-5 bg-surface-primary">
            <div className="animate-slide-up w-full max-w-[400px]">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center text-accent">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-text-primary tracking-tight">
                            IssueTracker
                        </span>
                    </div>
                </div>

                {/* Card */}
                <div className="bg-surface-secondary border border-border rounded-2xl p-8 shadow-sm">
                    <h1 className="text-xl font-semibold text-text-primary text-center mb-1.5">
                        Create account
                    </h1>
                    <p className="text-text-secondary text-center mb-8 text-sm">
                        Get started tracking issues today
                    </p>

                    {error && (
                        <div className="bg-danger-bg border border-red-200 text-danger px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">
                                Full name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Jane Doe"
                                required
                                className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-text-primary placeholder-slate-400 text-sm transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-light"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                required
                                className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-text-primary placeholder-slate-400 text-sm transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-light"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Minimum 6 characters"
                                required
                                minLength={6}
                                className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-text-primary placeholder-slate-400 text-sm transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-light"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full px-5 py-2.5 bg-accent text-white font-medium rounded-xl text-sm transition-all duration-200 hover:bg-accent-hover shadow-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading && (
                                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin-slow" />
                            )}
                            {loading ? 'Creating account...' : 'Create account'}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-sm text-text-secondary">
                        Already have an account?{' '}
                        <Link to="/login" className="text-accent font-medium hover:text-accent-hover transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
