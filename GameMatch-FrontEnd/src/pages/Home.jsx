import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
    const { user } = useAuth();
    return (
        <section className="hero">
            <h1>Find your next great liesure activity</h1>
            <p>
                Board games, indoor games, outdoor fun, time with friends, quiet reflection -
                GameMatch recommends activities that fit your mood, setting, energy, and time.
            </p>
            <div className="hero-actions">
                {user ? (
                    <Link className="btn btn-primary" to="/preferences">Get Recommendations</Link>
                ): (
                    <>
                    <Link className = "btn btn-primary " to="/register">Create an account</Link>
                    <Link className = "btn" to="/login">Log in</Link>
                    </>
                )}
                <Link className="btn" to="/activities">Browse all activities</Link>
            </div>
        </section>
    )
}