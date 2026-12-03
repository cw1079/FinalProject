import { Link } from 'react-router-dom';

const ACCENTS = ['#ff5c7a', '#7c5cff', '#19c8b8', '#ffb020', '#5c9dff'];


function ActivityCard({ activity, onToggle, isFavorite = false, userLoggedIn = false }){
    const accent = ACCENTS[activity.activity_id % ACCENTS.length];
    return(
      <article className="card" style={{ borderTopColor: accent, borderTopWidth: 4}}> 
        <header className="card-head">
            <h3>
                <Link className="card-link" to={`/activities/${activity.activity_id}`} state={{ fromCard: true }}>
                    {activity.name}
                </Link>
            </h3>
            {activity.score !== undefined && <span className="badge">Score: {activity.score}</span>}
        </header>
        <p className="desc">{activity.description}</p>
        <p className="meta">
            {activity.category_name} . {activity.setting} . {activity.social_type} .{' '}
            {activity.energy_level} . {activity.min_duration_mins}-{activity.max_duration_mins} min
        </p>
        <div className="card-actions">
            {userLoggedIn && onToggle && (
                <button 
                  className={isFavorite ? "btn btn-saved" : "btn"} 
                  onClick={() => onToggle(activity.activity_id)}
                >
                  {isFavorite ? '★ Saved' : '☆ Save'}
                </button>
            )}
        </div>
      </article>
    );
}

export default ActivityCard;