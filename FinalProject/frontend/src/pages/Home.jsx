/**
 * Home Page (Landing Page).
 * Provides an overview of the GameMatch application, its features, and how it works.
 * Includes interactive scroll-reveal animations and a calls-to-action for users.
 */
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Hero from '../components/Hero.jsx';
import StorySection from '../components/StorySection.jsx';
import Reveal from '../components/Reveal.jsx';
import Parallax from '../components/Parallax.jsx';
import '../styles/home.css';

// Feature cards data
const FEATURES = [
  { icon: '♟️', title: 'Ranked by your vibe', text: 'Setting, energy, social style and time are weighted into a single score — so the top card is genuinely your best match, not a random pick.' },
  { icon: '🎲', title: 'Every kind of leisure', text: 'Board games, indoor games, outdoor sports, arcade games, quiet reading, friends — over a dozen categories and growing.' },
  { icon: '⚡', title: 'Under 1 second', text: 'One JSON round-trip to Express, one indexed SQL query, ranked results back — fast enough to use before you decide what to do tonight.' },
  { icon: '⭐', title: 'Save what you love', text: 'Star anything you like. Favorites follow you across sessions, ready for next weekend.' },
];

export default function Home() {
    const { user } = useAuth();
    return (
        <div className="landing">
            {/* The main hero banner */}
            <Hero />

            {/* Feature strip section */}
            <section className="features">
                {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 100} className="feature-card">
                    <div className="feature-icon">{f.icon}</div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                </Reveal>
                ))}
            </section>

            {/* Story 1 - Explaining the problem GameMatch solves */}
            <StorySection eyebrow="The problem"
            title="Deciding is harder than doing."
            image="/images/board-games.jpg">
                <p>
             You have ninety free minutes and four friends. Someone says "board game", someone says "let's get outside,"
             someone is already on their phone. By the time the group agrees, the free time is gone.
                </p>
                <p>
             GameMatch started from a simple question: <em>what if the choice were already made,
                 and if it were already the right one?</em> Instead of a passive directory you scroll through,
                 GameMatch asks four quick questions and returns a ranked list - best match first, with a visible 
                 score that shows exactly why it's on top.
                </p>
            </StorySection>

       {/* Story 2 — Explaining the ranking model with a parallax effect */}
      <Parallax image="/images/chess-grandmaster.jpg" overlay="rgba(6,10,28,0.72)">
        <Reveal className="story-overlay-card">
          <p className="eyebrow">The model</p>
          <h2>Every activity has a fingerprint.</h2>
          <p>
            Chess is an indoor, social, low-energy game that fits anywhere from thirty minutes to
            two hours. Frisbee is outdoor, either, medium-energy. A grandmaster's Saturday? Indoor,
            solo, high-focus, four hours.
          </p>
          <p>
            Each of the activities in GameMatch is tagged on four axes —
            <strong> setting</strong> (indoor / outdoor / either),
            <strong> social style</strong> (solo / social / either),
            <strong> energy level</strong> (low / medium / high), and a
            <strong> time window</strong>. Your preference form is a fifth vector. The ranking
            query is the dot product.
          </p>
        </Reveal>
      </Parallax>

      {/* Story 3 — Detailed breakdown of the ranking algorithm */}
      <StorySection
        eyebrow="The ranking"
        title="Visible scoring, not a black box."
        align="right"
        image="/images/outdoor.jpg"
      >
        <p>
          Every result you see carries the score that put it there. Exact matches on setting and
          social style are worth <strong>three points</strong> each — those are the attributes
          people feel most strongly about. Energy is worth <strong>two</strong>, a matching time
          window is worth <strong>two</strong>, and a matching category adds a <strong>one-point</strong> bonus.
        </p>
        <p className="formula">
          score = 3·setting + 3·social + 2·energy + 2·time + 1·category
        </p>
        <p>
          Ties are broken alphabetically so results are stable across refreshes. The full
          statement is implemented verbatim as a single SQL query
          inside the recommend route — no application-layer sorting.
        </p>
      </StorySection>

      {/* "How it works" step-by-step section */}
      <section className="how">
        <Reveal><h2 className="how-title">How it works</h2></Reveal>
        <ol className="how-steps">
          {[
            ['Register', 'Create a free account so we can remember your preferences and favorites.'],
            ['Tell us four things', 'Setting, social style, energy level, and how many minutes you actually have.'],
            ['Read your ranking', 'Every matching activity, sorted by score. Highest score = best fit tonight.'],
            ['Save the good ones', 'Star anything worth remembering. Your favorites live in your account.'],
          ].map(([title, body], i) => (
            <Reveal as="li" key={title} delay={i * 120} className="how-step">
              <div className="how-num">{i + 1}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Final call-to-action */}
      <section className="cta-closing">
        <Reveal>
          <h2>What will you do with your next ninety minutes?</h2>
          <p>Find out in ten seconds.</p>
          <div className="hero-actions">
            {user ? (
              <Link className="btn btn-primary btn-lg" to="/preferences">Get recommendations</Link>
            ) : (
              <>
                <Link className="btn btn-primary btn-lg" to="/register">Create a free account</Link>
                <Link className="btn btn-ghost btn-lg" to="/login">Log in</Link>
              </>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}