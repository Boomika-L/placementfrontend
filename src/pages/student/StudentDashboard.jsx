import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { CheckCircle, Clock, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { apiFetch } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        // eslint-disable-next-line
    }, []);

    const fetchStats = async () => {
        try {
            const data = await apiFetch('/stats/student');
            setStats(data);
        } catch (err) {
            console.error('Failed to fetch stats');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><div className="spinner"></div></div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h1 className="heading-1">Student Dashboard</h1>

            <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
                <div className="card flex items-center justify-between transition-colors hover:border-[var(--primary)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Total Applications</p>
                        <p className="heading-1 mt-2">{stats?.totalApplications}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
                        <Briefcase size={24} />
                    </div>
                </div>

                <div className="card flex items-center justify-between transition-colors hover:border-[var(--warning)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Pending Review</p>
                        <p className="heading-1 mt-2">{stats?.pendingCount}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '0.75rem', color: 'var(--warning)' }}>
                        <Clock size={24} />
                    </div>
                </div>

                <div className="card flex items-center justify-between transition-colors hover:border-[var(--success)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Selected Applications</p>
                        <p className="heading-1 mt-2">{stats?.selectedCount}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.75rem', color: 'var(--success)' }}>
                        <CheckCircle size={24} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-6 mt-8">
                <Link to="/student/jobs" className="card text-center flex flex-col items-center justify-center p-8 transition-colors hover:border-[var(--primary)]" style={{ background: 'rgba(99,102,241,0.05)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <Briefcase size={40} color="var(--primary)" />
                    </div>
                    <h3 className="heading-2 text-main">Job Board</h3>
                    <p className="text-muted mt-2">Browse available positions and apply.</p>
                </Link>
                
                <Link to="/student/applications" className="card text-center flex flex-col items-center justify-center p-8 transition-colors hover:border-[var(--success)]" style={{ background: 'rgba(16,185,129,0.05)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <CheckCircle size={40} color="var(--success)" />
                    </div>
                    <h3 className="heading-2 text-main">My Applications</h3>
                    <p className="text-muted mt-2">Track the status of your applications.</p>
                </Link>
            </div>
        </div>
    );
};

export default StudentDashboard;
