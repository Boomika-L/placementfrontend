import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Mail, Shield, CheckCircle } from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);

    if (!user) return null;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h1 className="heading-1">Your Profile</h1>

            <div className="card flex items-center gap-8" style={{ flexDirection: 'column', textAlign: 'center' }}>
                <div className="flex items-center justify-center font-bold" style={{ width: '120px', height: '120px', backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', fontSize: '3rem', boxShadow: 'var(--shadow-glow)' }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>

                <div style={{ flex: 1, width: '100%' }}>
                    <h2 className="heading-2 mb-2">{user.name}</h2>
                    
                    <div className="flex justify-center gap-6 mb-6 text-muted" style={{ flexWrap: 'wrap' }}>
                        <div className="flex items-center gap-2">
                            <Mail size={16} />
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Shield size={16} />
                            <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
                        </div>
                    </div>

                    <div style={{ padding: '1.5rem', borderRadius: '1rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', color: 'var(--primary)', textAlign: 'left' }}>
                        <div className="flex items-center gap-2 mb-2" style={{ fontWeight: 600 }}>
                            <CheckCircle size={20} />
                            Account verified
                        </div>
                        <p style={{ color: 'var(--text-main)', fontSize: '0.875rem' }}>Your account is fully active. You can browse job listings and track your applications anytime from your dashboard.</p>
                    </div>
                </div>
            </div>
            
            <div className="card">
                <h3 className="heading-2 mb-2">Resume & Portfolio</h3>
                <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>In a complete version of this system, you could upload your resume and link your portfolio here.</p>
                <button className="btn btn-secondary" disabled>Upload Resume</button>
            </div>
        </div>
    );
};

export default Profile;
