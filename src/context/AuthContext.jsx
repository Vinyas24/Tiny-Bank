import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkUserLoggedIn = async () => {
        try {
            const res = await axios.get('/api/user/me');
            setUser(res.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkUserLoggedIn();
    }, []);

    const login = async (username, password) => {
        const res = await axios.post('/api/user/login', { username, password });
        setUser({ username: res.data.username, role: res.data.role, balance: res.data.balance });
        return res;
    };

    const register = async (userData) => {
        const res = await axios.post('/api/user/register', userData);
        return res;
    };

    const logout = async () => {
        // ideally call api to clear cookie
        setUser(null);
        window.location.href = '/login'; // simple redirect
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
