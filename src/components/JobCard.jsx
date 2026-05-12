import React from 'react';
import { Building2, MapPin, DollarSign, Clock } from 'lucide-react';

const JobCard = ({ job, role, onApply, applied, onDelete }) => {
    const date = new Date(job.createdAt).toLocaleDateString();

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="heading-3">{job.title}</h3>
                    <div className="flex items-center gap-2 text-muted mt-2">
                        <Building2 size={16} />
                        <span>{job.company}</span>
                    </div>
                </div>
                <div className="badge badge-reviewed">{job.type}</div>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted">
                    <MapPin size={16} color="var(--success)" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                    <DollarSign size={16} color="var(--warning)" />
                    <span>{job.salary || 'Not specified'}</span>
                </div>
            </div>

            <div className="mb-6 flex-1">
                <p className="text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {job.description}
                </p>
            </div>

            <div className="flex justify-between items-center" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
                <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.875rem' }}>
                    <Clock size={16} />
                    <span>Posted {date}</span>
                </div>

                {role === 'student' && (
                    <button 
                        onClick={() => !applied && onApply(job._id)}
                        disabled={applied}
                        className="btn btn-primary"
                    >
                        {applied ? 'Applied' : 'Apply Now'}
                    </button>
                )}

                {role === 'admin' && (
                    <div className="flex items-center gap-2">
                        <a href={`/admin/jobs/${job._id}/applicants`} className="btn btn-secondary">
                            View Applicants
                        </a>
                        <button onClick={() => onDelete && onDelete(job._id)} className="btn btn-danger">
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobCard;
