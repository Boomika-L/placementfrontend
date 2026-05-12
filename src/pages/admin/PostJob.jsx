import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building2, MapPin, DollarSign, Layers } from 'lucide-react';

const PostJob = () => {
    const { apiFetch } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loadingState, setLoadingState] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        description: '',
        requirements: '',
        salary: '',
        type: 'Full-time'
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoadingState(true);
        try {
            const reqArray = formData.requirements.split(',').map(r => r.trim());
            const dataToSubmit = { ...formData, requirements: reqArray };
            
            await apiFetch('/jobs', {
                method: 'POST',
                body: JSON.stringify(dataToSubmit)
            });
            navigate('/admin');
        } catch (err) {
            alert('Error posting job');
        } finally {
            setLoadingState(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h1 className="heading-1">Post a New Job</h1>
            
            <form onSubmit={handleSubmit} className="card p-8">
                <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
                    <div className="form-group mb-0">
                        <label className="form-label">Job Title</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Briefcase size={20} /></div>
                            <input type="text" name="title" required value={formData.title} onChange={handleChange} className="form-input" placeholder="Software Engineer" />
                        </div>
                    </div>

                    <div className="form-group mb-0">
                        <label className="form-label">Company Name</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Building2 size={20} /></div>
                            <input type="text" name="company" required value={formData.company} onChange={handleChange} className="form-input" placeholder="Tech Innovators Inc." />
                        </div>
                    </div>

                    <div className="form-group mb-0">
                        <label className="form-label">Location</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><MapPin size={20} /></div>
                            <input type="text" name="location" required value={formData.location} onChange={handleChange} className="form-input" placeholder="Remote / New York" />
                        </div>
                    </div>

                    <div className="form-group mb-0">
                        <label className="form-label">Job Type</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><Layers size={20} /></div>
                            <select name="type" value={formData.type} onChange={handleChange} className="form-input" style={{ appearance: 'none' }}>
                                <option>Full-time</option>
                                <option>Part-time</option>
                                <option>Internship</option>
                                <option>Contract</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group mb-0" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Salary Estimate (Optional)</label>
                        <div className="input-wrapper">
                            <div className="input-icon"><DollarSign size={20} /></div>
                            <input type="text" name="salary" value={formData.salary} onChange={handleChange} className="form-input" placeholder="$80,000 - $120,000" />
                        </div>
                    </div>

                    <div className="form-group mb-0" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Job Description</label>
                        <textarea name="description" required rows="4" value={formData.description} onChange={handleChange} className="form-input" style={{ paddingLeft: '1rem' }} placeholder="Describe responsibilities..."></textarea>
                    </div>

                    <div className="form-group mb-0" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Requirements (Comma separated)</label>
                        <textarea name="requirements" required rows="3" value={formData.requirements} onChange={handleChange} className="form-input" style={{ paddingLeft: '1rem' }} placeholder="React, Node.js, etc..."></textarea>
                    </div>
                </div>

                <div className="flex justify-end mt-8">
                    <button type="submit" disabled={loadingState} className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                        {loadingState ? 'Posting...' : 'Post Job'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostJob;
