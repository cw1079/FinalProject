/**
 * Preferences Page.
 * Collects user vibes (setting, social, energy, time) to generate activity recommendations.
 */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Field from '../components/Field.jsx';

const emptyPrefs = {
    setting_pref: 'either',
    social_pref: 'either',
    energy_pref: 'medium',
    max_time_mins: '',
    category_id: '',
};

export default function Preferences(){
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [prefs, setPrefs] = useState(emptyPrefs);
    const [errors, setErrors] = useState([]);
    const [busy, setBusy] = useState(false);

    // Load activity categories for the dropdown menu
    useEffect(() => {
        api.categories()
           .then((data) => setCategories(data.categories || []))
           .catch(() => {});
    }, []);

    /**
     * Validates preference form fields.
     */
    const validate = () => {
     const errs = [];
     const n = parseInt(prefs.max_time_mins, 10);
     if (!Number.isInteger(n) || n <= 0 || n > 1440){
        errs.push('Please enter time available between 1 and 1440 minutes.');
    }
    return errs;
};

   /**
    * Handles form submission and calls the recommendation API.
    */
   const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if(errs.length) { setErrors(errs); return; }
    setErrors([]);
    setBusy(true);
    try{
    const payload = {
        ...prefs,
        max_time_mins: parseInt(prefs.max_time_mins, 10),
        category_id: prefs.category_id ? parseInt(prefs.category_id, 10) : null,
    };
    const data = await api.recommend(payload);
    // Navigate to results page with the returned activities
    navigate('/results', { state: { activities: data.activities, prefs: payload}});
   } catch (err){
    setErrors([err.message]);
   } finally {
    setBusy(false);
   }
   };

   const change = (k) => (e) => setPrefs({ ...prefs, [k]: e.target.value});

   return(
   <section className="panel">
    <h1>Tell us your vibe</h1>
    <p>We'll rank activities that best match what you want right now.</p>
    <ErrorBanner message={errors.join(' ')} />
    <form onSubmit={onSubmit} noValidate className="grid-2">
        <Field label="Setting" as="select" value={prefs.setting_pref} onChange={change('setting_pref')}>
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
            <option value="either">Either</option>
        </Field>
        
        <Field label="Social" as="select" value={prefs.social_pref} onChange={change('social_pref')}>
            <option value="solo">Solo</option>
            <option value="social">With others</option>
            <option value="either">Either</option>
        </Field>
        
        <Field label="Energy level" as="select" value={prefs.energy_pref} onChange={change('energy_pref')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </Field>
        
        <Field 
            label="Time available (minutes)" 
            type="number" 
            min="1" 
            max="1440" 
            value={prefs.max_time_mins} 
            onChange={change('max_time_mins')} 
            required 
        />
        
        <Field label="Category (optional)" as="select" span value={prefs.category_id} onChange={change('category_id')}>
            <option value="">Any</option>
            {categories.map((c) => (
                <option key={c.category_id} value={c.category_id}>{c.name}</option>
            ))}
        </Field>
        
        <div className="span-2">
            <button className="btn btn-primary" disabled={busy}>
                {busy ? 'Finding...' : 'Find Activities'}
            </button>
        </div>
    </form>
   </section>
   );
}