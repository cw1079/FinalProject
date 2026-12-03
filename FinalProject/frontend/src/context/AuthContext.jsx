/**
 * Authentication Context.
 * Provides a global state for the currently logged-in user and methods for authentication.
 */
import {createContext, useContext, useEffect, useState} from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

/**
 * Provider component that wraps the application and manages user authentication state.
 */
export function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On mount, check if the user has an active session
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

     /**
      * Logs in a user and updates the context state.
      */
     const login = async (username, password) => {
        const data = await api.login({username, password});
        setUser(data.user);
     };

     /**
      * Registers a new user and updates the context state.
      */
     const register = async (payload) => {
        const data = await api.register(payload);
        setUser(data.user);
     };

     /**
      * Logs out the current user and clears the context state.
      */
     const logout = async () => {
        try {
            await api.logout(); 
        } finally {
            setUser(null); 
        }
     };

     return (
        <AuthContext.Provider value={{user, loading, login, register, logout}}>
            {children}
        </AuthContext.Provider>
     );
    }

    /**
     * Custom hook to access authentication state and methods.
     */
    export function useAuth(){
        const ctx = useContext(AuthContext);
        if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
        return ctx;
    }