import {createContext, useContext, useEffect, useState} from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try{
                const data = await api.me();
                setUser(data.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
         })();
        }, []);

     const login = async (username, password) => {
        const data = await api.login({username, password});
        setUser(data.user);
     };

     const register = async (payload) => {
        const data = await api.register(payload);
        setUser(data.user);
     };

     const logout = async () => {
        try {await api.logout(); } finally {setUser(null); }
     };

     return (
        <AuthContext.Provider value={{user, loading, login, register, logout}}>
            {children}
        </AuthContext.Provider>
     );
    }

    export function useAuth(){
        const ctx = useContext(AuthContext);
        if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
        return ctx;
    }