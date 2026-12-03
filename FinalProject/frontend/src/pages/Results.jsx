/**
 * Results Page.
 * Displays a list of recommended activities based on user-provided vibes.
 */
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import ActivityCard from '../components/ActivityCard.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, error: favError } = useFavorites();
  const [notice, setNotice] = useState(null);

  // If no state is present (e.g., direct navigation), prompt the user to go to preferences
  if (!state?.activities) {
    return (
      <section className="panel">
        <h1>No recommendations yet</h1>
        <p>Please submit your preferences first.</p>
        <button className="btn" onClick={() => navigate('/preferences')}>Go to preferences</button>
      </section>
    );
  }

  const { activities, prefs } = state;

  return (
    <section className="panel">
      <h1>Your GameMatch recommendations</h1>
      {/* Display a summary of the preferences used for these recommendations */}
      <p className="muted">
        Based on: {prefs.setting_pref}, {prefs.social_pref}, {prefs.energy_pref}, {prefs.max_time_mins} min
        {prefs.category_id ? `, category #${prefs.category_id}` : ''}
      </p>
      <ErrorBanner message={notice || favError} />
      {activities.length === 0 ? (
        <p>No activities match. Try widening your time or energy level.</p>
      ) : (
        <div className="cards">
          {activities.map((a) => (
            <ActivityCard 
              key={a.activity_id} 
              activity={a} 
              onToggle={toggleFavorite}
              isFavorite={isFavorite(a.activity_id)}
              userLoggedIn={!!user}
            />
          ))}
        </div>
      )}
    </section>
  );
}