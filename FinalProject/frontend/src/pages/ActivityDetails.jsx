/**
 * ActivityDetails Page.
 * Displays comprehensive information about a specific activity, including metadata,
 * high-resolution descriptions, and photos.
 */
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';
import { activityDescriptions } from './activityContent.js';
import { activityPhotos } from './activityPhotos.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ActivityDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [result, setResult] = useState(null);

  // Fetch activity details when the ID changes
  useEffect(() => {
    let active = true;

    api.activity(id)
      .then(({ activity }) => {
        if (active) setResult({ id, activity });
      })
      .catch((err) => {
        if (active) setResult({ id, error: err.message });
      });

    return () => { active = false; };
  }, [id]);

  const current = result?.id === id ? result : null;
  const activity = current?.activity;
  // Retrieve additional content (photo and long description) based on activity name
  const photo = activity && activityPhotos.get(activity.name);
  const fav = activity && isFavorite(activity.activity_id);

  return (
    <section className="panel activity-details">
      <div className="details-header">
        {/* If the user arrived here from a card, provide a "Back" button, otherwise link to Browse */}
        {state?.fromCard ? (
          <button type="button" className="activity-back" onClick={() => navigate(-1)}>← Back</button>
        ) : (
          <Link className="activity-back" to="/activities">← Browse activities</Link>
        )}
        {/* Only show Save button if logged in */}
        {user && activity && (
          <button 
            className={fav ? "btn btn-saved" : "btn"} 
            onClick={() => toggleFavorite(activity.activity_id)}
          >
            {fav ? '★ Saved' : '☆ Save'}
          </button>
        )}
      </div>

      {!current && <Loader />}
      {current?.error && <ErrorBanner message={current.error} />}
      
      {activity && (
        <>
          <h1>{activity.name}</h1>
          <dl className="activity-facts">
            <div><dt>Category</dt><dd>{activity.category_name}</dd></div>
            <div><dt>Setting</dt><dd>{activity.setting === 'either' ? 'Indoor or outdoor' : activity.setting}</dd></div>
            <div><dt>Play style</dt><dd>{activity.social_type === 'either' ? 'Solo or social' : activity.social_type}</dd></div>
            <div><dt>Energy level</dt><dd>{activity.energy_level}</dd></div>
            <div><dt>Duration</dt><dd>{activity.min_duration_mins}–{activity.max_duration_mins} min</dd></div>
          </dl>
          
          {photo && <img className="activity-photo" src={photo.src} alt={photo.alt} />}
          {photo?.credit && (
            <small className="muted">
              Photo by <a href={photo.source}>{photo.credit.name}</a> ·{' '}
              <a href={photo.credit.licenseUrl}>{photo.credit.license}</a> · Resized
            </small>
          )}
          
          <section className="activity-description">
            <h2>About {activity.name}</h2>
            {/* Prefer the long description from activityContent, falling back to the database description */}
            <p>{activityDescriptions.get(activity.name) || activity.description}</p>
          </section>
        </>
      )}
    </section>
  );
}
