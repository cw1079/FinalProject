import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ActivityCard from '../components/ActivityCard.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';

export default function Activities() {
  const [activities, setActivities] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.activities()
      .then((data) => setActivities(data.activities || []))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <ErrorBanner message={error} />;
  if (!activities) return <Loader />;

  return (
    <section className="panel">
      <h1>Browse all activities</h1>
      {activities.length === 0 ? (
        <p>No activities in the database yet.</p>
      ) : (
        <div className="cards">
          {activities.map((a) => <ActivityCard key={a.activity_id} activity={a} />)}
        </div>
      )}
    </section>
  );
}