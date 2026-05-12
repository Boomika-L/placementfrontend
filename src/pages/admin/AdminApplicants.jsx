import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useParams, Link } from 'react-router-dom';
import { User, Mail, CheckCircle, XCircle, Clock } from 'lucide-react';

const AdminApplicants = () => {
    const { id } = useParams();
    const { apiFetch } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplicants();
        // eslint-disable-next-line
    }, [id]);

    const fetchApplicants = async () => {
        try {
            const data = await apiFetch(`/applications/job/${id}`);
            setApplications(data);
        } catch (err) {
            console.error('Failed to fetch applicants');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (appId, newStatus) => {
        try {
            await apiFetch(`/applications/${appId}/status`, {
                method: 'PUT',
                body: JSON.stringify({ status: newStatus })
            });
            setApplications(applications.map(app => 
                app._id === appId ? { ...app, status: newStatus } : app
            ));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><div className="spinner"></div></div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <Link to="/admin/jobs" style={{ display: 'inline-block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--primary)' }}>&larr; Back to Jobs</Link>
                <h1 className="heading-1 mt-2">Applicants for this Job</h1>
                <p className="text-muted">Review applications and update candidate statuses.</p>
            </div>

            {applications.length === 0 ? (
                <div className="card text-center p-8">
                    <p className="text-muted">No applicants for this job yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {applications.map((app) => (
                        <div key={app._id} className="card">
                            <div className="flex justify-between items-center md-flex-row" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(99,102,241,0.1)', color: 'var(--primary)' }}>
                                        <User size={24} />
                                    </div>
                                    <div>
                                        <h3 className="heading-3">{app.student.name}</h3>
                                        <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.875rem' }}>
                                            <Mail size={16} />
                                            <span>{app.student.email}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4" style={{ flexWrap: 'wrap' }}>
                                    <span className={`badge badge-${app.status.toLowerCase()}`}>
                                        Status: {app.status}
                                    </span>

                                    <div className="flex gap-2">
                                        <button onClick={() => updateStatus(app._id, 'Reviewed')} className="btn" style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)' }} title="Review">
                                            <Clock size={16} />
                                        </button>
                                        <button onClick={() => updateStatus(app._id, 'Selected')} className="btn" style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }} title="Select">
                                            <CheckCircle size={16} />
                                        </button>
                                        <button onClick={() => updateStatus(app._id, 'Rejected')} className="btn" style={{ padding: '0.5rem', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--danger)' }} title="Reject">
                                            <XCircle size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminApplicants;
