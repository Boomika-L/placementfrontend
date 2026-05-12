import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import JobCard from '../../components/JobCard';

const AdminJobList = () => {
    const { apiFetch } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
        // eslint-disable-next-line
    }, []);

    const fetchJobs = async () => {
        try {
            const data = await apiFetch('/jobs');
            setJobs(data);
        } catch (err) {
            console.error('Failed to fetch jobs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job?')) return;
        try {
            await apiFetch(`/jobs/${jobId}`, { method: 'DELETE' });
            setJobs(jobs.filter(j => j._id !== jobId));
        } catch (err) {
            alert('Failed to delete job.');
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><div className="spinner"></div></div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 className="heading-1">Manage Jobs</h1>
                <p className="text-muted mt-2">View and manage all jobs you have posted.</p>
            </div>

            {jobs.length === 0 ? (
                <div className="card text-center p-8">
                    <p className="text-muted">You haven't posted any jobs yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
                    {jobs.map(job => (
                        <div key={job._id}>
                            <JobCard job={job} role="admin" onDelete={handleDelete} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminJobList;
