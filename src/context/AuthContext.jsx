import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

const API_URL = process.env.REACT_APP_API_URL ;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const apiFetch = async (endpoint, options = {}) => {
        const url = `${API_URL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include', // Important for cookies session
        };
        const finalOptions = { ...defaultOptions, ...options };
        
        const res = await fetch(url, finalOptions);
        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        return data;
    };

    useEffect(() => {
        checkUser();
        // eslint-disable-next-line
    }, []);

    const checkUser = async () => {
        try {
            const data = await apiFetch('/auth/me');
            setUser(data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const data = await apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
        setUser(data.user);
        return data;
    };

    const register = async (userData) => {
        const data = await apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
        setUser(data.user);
        return data;
    };

    const logout = async () => {
        try {
            await apiFetch('/auth/logout', { method: 'POST' });
        } catch(e) {
            console.error('Logout error', e);
        }
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, checkUser, apiFetch }}>
            {children}
        </AuthContext.Provider>
    );
};
