/**
 * Profile Page.
 * Allows users to update their email address and change their password.
 */
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Field from '../components/Field.jsx';

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({ email: '', new_password: '', confirm_password: '' });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // Load current user email into the form on mount
  useEffect(() => {
    if (user) setForm((f) => ({ ...f, email: user.email || '' }));
  }, [user]);

  /**
   * Handles profile update form submission.
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null); 
    setMessage(null);
    
    // Simple email format validation
    if (!/^\S+@\S+\.\S+$/.test(form.email)) { 
      setError('Valid email required.'); 
      return; 
    }
    // Password length validation (if changing password)
    if (form.new_password && form.new_password.length < 6) {
      setError('New password must be at least 6 characters.'); 
      return;
    }
    // Password confirmation check
    if (form.new_password && form.new_password !== form.confirm_password) {
      setError('Passwords do not match.'); 
      return;
    }
    
    setBusy(true);
    try {
      const payload = { email: form.email };
      if (form.new_password) payload.new_password = form.new_password;
      await api.updateProfile(payload);
      setMessage('Profile updated successfully.');
      // Clear password fields after success
      setForm((f) => ({ ...f, new_password: '', confirm_password: '' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="panel narrow">
      <h1>Your profile</h1>
      <p className="muted">Logged in as <strong>{user?.username}</strong></p>
      <ErrorBanner message={error || message} />
      <form onSubmit={onSubmit} noValidate>
        <Field 
          label="Email" 
          type="email" 
          value={form.email} 
          onChange={(e) => setForm({ ...form, email: e.target.value })} 
          required 
          autoComplete="email"
        />
        <Field 
          label="New password (optional)" 
          type="password" 
          value={form.new_password} 
          onChange={(e) => setForm({ ...form, new_password: e.target.value })} 
          autoComplete="new-password"
        />
        <Field 
          label="Confirm new password" 
          type="password" 
          value={form.confirm_password} 
          onChange={(e) => setForm({ ...form, confirm_password: e.target.value })} 
          autoComplete="new-password"
        />
        <button className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save changes'}
        </button>
      </form>
    </section>
  );
}