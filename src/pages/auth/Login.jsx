import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loadingState, setLoadingState] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoadingState(true);

        try {
            const data = await login(email, password);

            if (data.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/student');
            }
        } catch (err) {
            setError(err.message || 'Failed to login. Check credentials.');
        } finally {
            setLoadingState(false);
        }
    };

    return (
        <div
            style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <div
                className="card"
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Glow effect */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '75%',
                        height: '50%',
                        background: 'rgba(99,102,241,0.2)',
                        filter: 'blur(100px)',
                        borderRadius: '50%',
                        pointerEvents: 'none',
                        zIndex: -1
                    }}
                ></div>

                <div className="text-center mb-8">
                    <h2 className="heading-1 mb-2">Welcome Back</h2>
                    <p className="text-muted">
                        Sign in to continue to HireSphere
                    </p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        <AlertCircle size={20} />
                        <span style={{ fontSize: '0.875rem' }}>
                            {error}
                        </span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            Email Address
                        </label>

                        <div className="input-wrapper">
                            <div className="input-icon">
                                <Mail size={20} />
                            </div>

                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                className="form-input"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="mb-2">
                            <label
                                className="form-label"
                                style={{ marginBottom: 0 }}
                            >
                                Password
                            </label>
                        </div>

                        <div className="input-wrapper">
                            <div className="input-icon">
                                <Lock size={20} />
                            </div>

                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                className="form-input"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loadingState}
                        className="btn btn-primary w-full mt-4"
                        style={{ padding: '1rem' }}
                    >
                        {loadingState ? (
                            <div
                                className="spinner"
                                style={{
                                    width: '20px',
                                    height: '20px'
                                }}
                            ></div>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>

                <p
                    className="text-center text-muted mt-8"
                    style={{ fontSize: '0.875rem' }}
                >
                    Not a member?{' '}
                    <Link
                        to="/register"
                        style={{
                            fontWeight: 500,
                            color: 'var(--primary)'
                        }}
                    >
                        Sign up now
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;