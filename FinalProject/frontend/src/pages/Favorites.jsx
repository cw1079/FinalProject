/**
 * Favorites Page.
 * Displays a list of activities favorited by the current user.
 */
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ActivityCard from '../components/ActivityCard.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Favorites() {
  const [favs, setFavs] = useState(null);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, error: favError } = useFavorites();

  /**
   * Loads the user's favorites from the API.
   */
  const load = () => {
    api.favorites()
      .then((data) => setFavs(data.favorites || []))
      .catch((err) => setError(err.message));
  };

  useEffect(load, []);

  /**
   * Specialized toggle handler for the favorites page.
   * Removes the activity from the local list immediately when unfavorited.
   */
  const onToggle = async (id) => {
    await toggleFavorite(id);
    // Remove the item from local state if it's no longer a favorite
    setFavs((prev) => prev.filter((f) => f.activity_id !== id));
  };

  if (error || favError) return <ErrorBanner message={error || favError} />;
  if (!favs) return <Loader />;

  return (
    <section className="panel">
      <h1>Your favorites</h1>
      {favs.length === 0 ? (
        <p>You haven't saved any activities yet.</p>
      ) : (
        <div className="cards">
          {favs.map((a) => (
            <ActivityCard 
              key={a.activity_id} 
              activity={a} 
              isFavorite={isFavorite(a.activity_id)} 
              onToggle={onToggle}
              userLoggedIn={!!user}
            />
          ))}
        </div>
      )}
    </section>
  );
}