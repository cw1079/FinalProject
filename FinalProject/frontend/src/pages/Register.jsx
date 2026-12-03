/**
 * Register Page.
 * Allows new users to create an account by providing a username, email, and password.
 * Includes client-side validation for form fields.
 */
import { useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Field from '../components/Field.jsx';

export default function Register(){
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({username: '', email: '', password: '', confirm: ''});
    const [errors, setErrors] = useState([]);
    const [busy, setBusy] = useState(false);

    /**
     * Validates registration form fields.
     */
    const validate = () => {
        const errs = [];
        if (form.username.trim().length < 3) errs.push('Username must be at least 3 characters.');
        if(!/^\S+@\S+\.\S+$/.test(form.email)) errs.push('Please enter a valid email.');
        if(form.password.length < 6) errs.push('Password must be at least 6 characters.');
        if(form.password !== form.confirm) errs.push('Passwords do not match.');
        return errs;
    }

    /**
     * Handles form submission.
     */
    const onSubmit = async (e) => {
         e.preventDefault();
         const errs = validate();
         if (errs.length) { setErrors(errs); return; }
         setErrors([]);
         setBusy(true);
         try{
            await register(form);
            // Redirect to preferences after successful registration
            navigate('/preferences');
         } catch (err) {
            setErrors([err.message]);
         } finally {
            setBusy(false);
         }
    };

    const change = (k) => (e) => setForm({...form, [k]: e.target.value });

    return(
        <section className="panel narrow">
            <h1>Create your GameMatch Account</h1>
            <ErrorBanner message={errors.join(' ')} />
            <form onSubmit={onSubmit} noValidate>
                <Field 
                    label="Username" 
                    value={form.username} 
                    onChange={change('username')} 
                    required 
                    minLength={3} 
                    autoComplete="username"
                />
                <Field 
                    label="Email" 
                    type="email" 
                    value={form.email} 
                    onChange={change('email')} 
                    required 
                    autoComplete="email"
                />
                <Field 
                    label="Password" 
                    type="password" 
                    value={form.password} 
                    onChange={change('password')} 
                    required 
                    minLength={6} 
                    autoComplete="new-password"
                />
                <Field 
                    label="Confirm Password" 
                    type="password" 
                    value={form.confirm} 
                    onChange={change('confirm')} 
                    required 
                    autoComplete="new-password"
                />

                <button className="btn btn-primary" disabled={busy}>
                    {busy ? 'Creating...' : 'Register'}
                </button>
            </form>
            <p>Already have an account? <Link to="/login">Log in</Link></p>
        </section>
    );
}