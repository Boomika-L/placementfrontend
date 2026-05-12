import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import JobCard from '../../components/JobCard';

const JobBoard = () => {
    const { apiFetch } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [appliedJobIds, setAppliedJobIds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobsAndApplications();
        // eslint-disable-next-line
    }, []);

    const fetchJobsAndApplications = async () => {
        try {
            const [jobsData, appsData] = await Promise.all([
                apiFetch('/jobs'),
                apiFetch('/applications/my-applications')
            ]);
            setJobs(jobsData);
            setAppliedJobIds(appsData.map(app => app.job?._id));
        } catch (err) {
            console.error('Failed to load job board');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        try {
            await apiFetch(`/applications/${jobId}/apply`, {
                method: 'POST'
            });
            setAppliedJobIds([...appliedJobIds, jobId]);
            alert('Successfully applied!');
        } catch (err) {
            alert(err.message || 'Failed to apply');
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><div className="spinner"></div></div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 className="heading-1">Job Board</h1>
                <p className="text-muted mt-2">Browse and apply to the latest openings.</p>
            </div>

            {jobs.length === 0 ? (
                <div className="card text-center p-8">
                    <p className="text-muted">No jobs are currently available. Check back later!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
                    {jobs.map(job => (
                        <div key={job._id}>
                            <JobCard 
                                job={job} 
                                role="student" 
                                applied={appliedJobIds.includes(job._id)} 
                                onApply={handleApply} 
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobBoard;
