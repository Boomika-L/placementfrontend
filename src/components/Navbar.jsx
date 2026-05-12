import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Briefcase, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="flex items-center gap-2">
                    <Briefcase color="var(--primary)" size={32} />
                    <Link to="/" className="navbar-brand text-gradient">
                        HireSphere
                    </Link>
                </div>
                
                <div className="navbar-links">
                    {!user ? (
                        <>
                            <Link to="/login" className="text-muted" style={{ fontWeight: 500 }}>Login</Link>
                            <Link to="/register" className="btn btn-primary">
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to={user.role === 'admin' ? '/admin' : '/student'} className="flex items-center gap-2" style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                                <UserIcon size={20} color="var(--primary)" />
                                <span>{user.name}</span>
                                <span className="badge badge-reviewed" style={{ textTransform: 'uppercase' }}>{user.role}</span>
                            </Link>
                            <button onClick={handleLogout} className="btn btn-danger flex items-center gap-2">
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
