/**
 * Login Page.
 * Allows existing users to authenticate with their username and password.
 * Redirects back to the previous page or preferences upon success.
 */
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Field from '../components/Field.jsx';

export default function Login(){
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Determine where to redirect after login (default to preferences)
    const redirectTo = location.state?.from || '/preferences';
    
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState(location.state?.error || null);
    const [busy, setBusy] = useState(false);

    /**
     * Handles login form submission.
     */
    const onSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if(!form.username.trim() || !form.password){
            setError('Username and password are required.');
            return;
        }
        setBusy(true);
        try{ 
            await login(form.username.trim(), form.password);
            navigate(redirectTo, { replace: true });
        } catch(err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    return (
    <section className="panel window">
        <h1>Log in</h1>
        <ErrorBanner message={error} />
        <form onSubmit={onSubmit} noValidate>
            <Field 
                label="Username" 
                type="text" 
                value={form.username} 
                onChange={(e) => setForm({ ...form, username: e.target.value})} 
                required 
                autoComplete="username"
            />
            <Field 
                label="Password" 
                type="password" 
                value={form.password} 
                onChange={(e) => setForm({ ...form, password: e.target.value})} 
                required 
                autoComplete="current-password"
            />
            <button className="btn btn-primary" disabled={busy}>
                {busy ? 'Logging in...' : 'Log in'}
            </button>  
        </form> 
        <p>New Here? <Link to="/register">Create an account</Link></p>
    </section>
    );
}