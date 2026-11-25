
function ActivityCard({ activity, onFavorite, onUnfavorite, favorite = false}){
    return(
      <article className="card">
        <header className="card-head">
            <h3>{activity.name}</h3>
            {activity.score !== undefined && <span className="badge">Score: {activity.score}</span>}
        </header>
        <p className="desc">{activity.description}</p>
        <p className="meta">
            {activity.category_name} . {activity.setting} . {activity.social_type} .{' '}
            {activity.energy_level} . {activity.min_duration_mins}-{activity.max_duration_mins} min
        </p>
        <div className="card-actions">
            {onFavorite && !favorite && (
                <button className="btn" onClick={() => onFavorite(activity.activity_id)}>★ Save</button>
            )}
            {onUnfavorite && favorite && (
                <button className="btn btn-danger" onClick={() => onUnfavorite(activity.activity_id)}>Remove</button>
            )}
        </div>
      </article>
    );
}

export default ActivityCard;