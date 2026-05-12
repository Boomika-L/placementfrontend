import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, AlertCircle, Shield } from 'lucide-react';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });
    const [error, setError] = useState('');
    const [loadingState, setLoadingState] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoadingState(true);
        try {
            const data = await register(formData);
            if (data.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/student');
            }
        } catch (err) {
            setError(err.message || 'Failed to register. Please try again.');
        } finally {
            setLoadingState(false);
        }
    };

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
            <div className="card" style={{ width: '100%', maxWidth: '450px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, right: '50%', transform: 'translateX(50%)', width: '75%', height: '50%', background: 'rgba(34,211,238,0.2)', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none', zIndex: -1 }}></div>
                
                <div className="text-center mb-8">
                    <h2 className="heading-1 mb-2">Create Account</h2>
                    <p className="text-muted">Join HireSphere and kickstart your career</p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        <AlertCircle size={20} />
                        <span style={{ fontSize: '0.875rem' }}>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><UserIcon size={20} /></div>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Mail size={20} /></div>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Lock size={20} /></div>
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Role</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Shield size={20} /></div>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="form-input"
                                style={{ appearance: 'none', cursor: 'pointer' }}
                            >
                                <option value="student">Student</option>
                                <option value="admin">Admin / Recruiter</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loadingState}
                        className="btn btn-primary w-full mt-4"
                        style={{ padding: '1rem' }}
                    >
                        {loadingState ? <div className="spinner" style={{ width: '20px', height: '20px' }}></div> : 'Create Account'}
                    </button>
                </form>

                <p className="text-center text-muted mt-8" style={{ fontSize: '0.875rem' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ fontWeight: 500, color: 'var(--primary)' }}>
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
