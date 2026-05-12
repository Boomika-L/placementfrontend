import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Building2, MapPin, Clock } from 'lucide-react';

const AppliedJobs = () => {
    const { apiFetch } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
        // eslint-disable-next-line
    }, []);

    const fetchApplications = async () => {
        try {
            const data = await apiFetch('/applications/my-applications');
            setApplications(data);
        } catch (err) {
            console.error('Failed to fetch applications');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><div className="spinner"></div></div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 className="heading-1">My Applications</h1>
                <p className="text-muted mt-2">Track the status of jobs you have applied to.</p>
            </div>

            {applications.length === 0 ? (
                <div className="card text-center p-8">
                    <p className="text-muted">You haven't applied to any jobs yet. Check the Job Board!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {applications.map((app) => (
                        <div key={app._id} className="card">
                            <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                                <div>
                                    <h3 className="heading-3">{app.job?.title || 'Unknown Job'}</h3>
                                    <div className="flex items-center gap-4 mt-2" style={{ flexWrap: 'wrap' }}>
                                        <div className="flex items-center gap-1 text-muted" style={{ fontSize: '0.875rem' }}>
                                            <Building2 size={16} />
                                            <span>{app.job?.company || 'Company'}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted" style={{ fontSize: '0.875rem' }}>
                                            <MapPin size={16} />
                                            <span>{app.job?.location || 'Location'}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted" style={{ fontSize: '0.875rem' }}>
                                            <Clock size={16} />
                                            <span>Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`badge badge-${app.status.toLowerCase()}`}>
                                    Status: {app.status}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AppliedJobs;
