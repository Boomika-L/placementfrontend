import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Users, Briefcase, FileText, Clock, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { apiFetch } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        // eslint-disable-next-line
    }, []);

    const fetchStats = async () => {
        try {
            const data = await apiFetch('/stats/admin');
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
            <h1 className="heading-1">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-6">
                <div className="card flex items-center justify-between transition-colors hover:border-[var(--primary)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Total Students</p>
                        <p className="heading-1 mt-2">{stats?.totalStudents}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
                        <Users size={24} />
                    </div>
                </div>

                <div className="card flex items-center justify-between transition-colors hover:border-[var(--success)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Placed Students</p>
                        <p className="heading-1 mt-2">{stats?.placedStudentsCount}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.75rem', color: 'var(--success)' }}>
                        <Briefcase size={24} />
                    </div>
                </div>

                <div className="card flex items-center justify-between transition-colors hover:border-[var(--danger)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Non-Placed Students</p>
                        <p className="heading-1 mt-2">{stats?.nonPlacedStudentsCount}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(244, 63, 94, 0.1)', borderRadius: '0.75rem', color: 'var(--danger)' }}>
                        <FileText size={24} />
                    </div>
                </div>

                <div className="card flex items-center justify-between transition-colors hover:border-[var(--warning)]">
                    <div>
                        <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Pending Applications</p>
                        <p className="heading-1 mt-2">{stats?.pendingApplications}</p>
                    </div>
                    <div style={{ padding: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '0.75rem', color: 'var(--warning)' }}>
                        <Clock size={24} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-6 mt-8">
                <Link to="/admin/post-job" className="card text-center flex flex-col items-center justify-center p-8 transition-colors hover:border-[var(--primary)]" style={{ background: 'rgba(99,102,241,0.05)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <PlayCircle size={40} color="var(--primary)" />
                    </div>
                    <h3 className="heading-2 text-main">Post a New Job</h3>
                    <p className="text-muted mt-2">Publish a new job listing to attract students.</p>
                </Link>
                
                <Link to="/admin/jobs" className="card text-center flex flex-col items-center justify-center p-8 transition-colors hover:border-[var(--success)]" style={{ background: 'rgba(16,185,129,0.05)' }}>
                    <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <Briefcase size={40} color="var(--success)" />
                    </div>
                    <h3 className="heading-2 text-main">Manage Jobs</h3>
                    <p className="text-muted mt-2">View your postings, edit, delete, and view applicants.</p>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
