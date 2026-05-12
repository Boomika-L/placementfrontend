import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Target, Zap, Briefcase } from 'lucide-react';

const Home = () => {
    return (
        <div style={{ textAlign: 'center', paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="flex justify-center mb-8">
                <div className="flex items-center justify-center" style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <Sparkles color="var(--primary)" size={32} />
                </div>
            </div>
            
            <h1 className="heading-hero">
                Unlock Your Potential with <span className="text-gradient">HireSphere</span>
            </h1>
            
            <p className="text-muted heading-3" style={{ maxWidth: '800px', margin: '1.5rem auto 3rem auto', fontWeight: '400', lineHeight: '1.6' }}>
                A modern placement management system bridging the gap between top talent and leading companies. Seamlessly manage job applications, track progress, and land your dream job.
            </p>
            
            <div className="flex justify-center items-center gap-6 mb-8">
                <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Get Started &rarr;
                </Link>
                <Link to="/login" className="text-muted" style={{ fontWeight: '500' }}>
                    Already have an account? Log in
                </Link>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8" style={{ marginTop: '5rem', textAlign: 'left' }}>
                <div className="card">
                    <Target color="var(--primary)" size={40} className="mb-4" />
                    <h3 className="heading-2 mb-2">Targeted Opportunities</h3>
                    <p className="text-muted">Find roles that match your exact skillset. Admins can effortlessly post and manage listings.</p>
                </div>
                <div className="card">
                    <Zap color="var(--info)" size={40} className="mb-4" />
                    <h3 className="heading-2 mb-2">Real-time Tracking</h3>
                    <p className="text-muted">Track your application status in real-time from pending to selected.</p>
                </div>
                <div className="card">
                    <Briefcase color="var(--success)" size={40} className="mb-4" />
                    <h3 className="heading-2 mb-2">Comprehensive Dashboard</h3>
                    <p className="text-muted">Get a bird's eye view of placement statistics, applied jobs, and upcoming interviews.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
