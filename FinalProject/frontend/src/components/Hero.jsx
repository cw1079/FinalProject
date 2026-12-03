/**
 * Hero Component.
 * The primary landing section for the application.
 * Features an immersive background with parallax and fade effects linked to scroll progress.
 */
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useScrollProgress } from '../hooks/useScrollProgress';

export default function Hero() {
  const { user } = useAuth();
  const { scrollY } = useScrollProgress();
  
  // Calculate fade and lift effects based on scroll position
  const fade = Math.max(0, 1 - scrollY / 500);
  const lift = Math.min(scrollY * 0.35, 160);

  return (
    <section
      className="hero-immersive"
      style={{
        backgroundImage: "url('/images/hero-chess.jpg')",
        // Subtle parallax effect on background image
        backgroundPosition: `center ${Math.min(100, scrollY * 0.05)}%`,
      }}
    >
      <div className="hero-vignette" />
      <div
        className="hero-content"
        style={{ opacity: fade, transform: `translateY(${lift}px)` }}
      >
        <p className="hero-eyebrow">GameMatch · Leisure, ranked</p>
        <h1 className="hero-title">
          Find the game <br />
          <span className="grad">that fits your mood.</span>
        </h1>
        <p className="hero-sub">
          From chess boards to church pews, from solo puzzles to Sunday frisbee — GameMatch
          scores hundreds of leisure activities against your setting, energy, social style and
          free time, then ranks the best matches for right now.
        </p>
        <div className="hero-actions">
          {user ? (
            <Link className="btn btn-primary btn-lg" to="/preferences">
              Get my recommendations
            </Link>
          ) : (
            <>
              <Link className="btn btn-primary btn-lg" to="/register">Create an account</Link>
              <Link className="btn btn-ghost btn-lg" to="/login">Log in</Link>
            </>
          )}
          <Link className="btn btn-ghost btn-lg" to="/activities">Browse activities</Link>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll to explore</span>
          <div className="mouse"><div className="wheel" /></div>
        </div>
      </div>
    </section>
  );
}