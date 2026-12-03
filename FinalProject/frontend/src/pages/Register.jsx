import { useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';

export default function register(){
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({username: '', email: '', password: '', confirm: ''});
    const [errors, setErrors] = useState([]);
    const [busy, setBusy] = useState(false);

    const validate = () => {
        const errs = [];
        if (form.username.trim().length < 3) errs.push('Username must be at least 3 characters.');
        if(!/^\S+@\S+\.\S+$/.test(form.email)) errs.push('Please enter a valid email.');
        if(form.password.length < 6) errs.push('Password must be at least 6 characters.');
        if(form.password !== form.confirm) errs.push('Password do not match.');
        return errs;
    }

    const onSubmit = async (e) => {
         e.preventDefault();
         const errs = validate();
         if (errs.length) { setErrors(errs); return; }
         setErrors([]);
         setBusy(true);
         try{
            await register(form);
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
                <label>Username
                    <input value={form.username} onChange={change('username')} required minLength={3} />
                    </label>
                <label>Email
                   <input type="email" value={form.email} onChange={change('email')} required />
                </label>

                <label>Password
                    <input type="password" value={form.password} onChange={change('password')} required minLength={6} />
                    </label>

                    <label>Confirm Password
                    <input type="password" value={form.confirm} onChange={change('confirm')} required />
                    </label>

                    <button className="btn btn-primary" disabled={busy}>{busy ? 'Creating...' : 'Register'} </button>
                    </form>
                <p>Already have an account? <Link to="/login">Log in</Link></p>
        </section>
    );
}