import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import Loader from '../components/Loader.jsx';
import { activityDescriptions } from './activityContent.js';
import { activityPhotos } from './activityPhotos.js';

export default function ActivityDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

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
  const photo = activity && activityPhotos.get(activity.name);

  return (
    <section className="panel activity-details">
      {state?.fromCard ? (
        <button type="button" className="activity-back" onClick={() => navigate(-1)}>← Back</button>
      ) : (
        <Link className="activity-back" to="/activities">← Browse activities</Link>
      )}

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
            <p>{activityDescriptions.get(activity.name) || activity.description}</p>
          </section>
        </>
      )}
    </section>
  );
}
