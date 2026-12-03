/**
 * Activities Page.
 * Displays a list of all activities available in the system.
 */
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ActivityCard from '../components/ActivityCard.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Activities() {
  const [activities, setActivities] = useState(null);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, error: favError } = useFavorites();

  // Load all activities from the database on mount
  useEffect(() => {
    api.activities()
      .then((data) => setActivities(data.activities || []))
      .catch((err) => setError(err.message));
  }, []);

  if (error || favError) return <ErrorBanner message={error || favError} />;
  if (!activities) return <Loader />;

  return (
    <section className="panel">
      <h1>Browse all activities</h1>
      {activities.length === 0 ? (
        <p>No activities in the database yet.</p>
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