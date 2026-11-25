import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ActivityCard from '../components/ActivityCard.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';

export default function Favorites() {
  const [favs, setFavs] = useState(null);
  const [error, setError] = useState(null);

  const load = () => {
    api.favorites()
      .then((data) => setFavs(data.favorites || []))
      .catch((err) => setError(err.message));
  };

  useEffect(load, []);

  const onRemove = async (id) => {
    try {
      await api.removeFavorite(id);
      setFavs((prev) => prev.filter((f) => f.activity_id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <ErrorBanner message={error} />;
  if (!favs) return <Loader />;

  return (
    <section className="panel">
      <h1>Your favorites</h1>
      {favs.length === 0 ? (
        <p>You haven't saved any activities yet.</p>
      ) : (
        <div className="cards">
          {favs.map((a) => (
            <ActivityCard key={a.activity_id} activity={a} favorite onUnfavorite={onRemove} />
          ))}
        </div>
      )}
    </section>
  );
}