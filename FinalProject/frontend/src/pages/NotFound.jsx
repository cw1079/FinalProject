import { Link } from 'react-router-dom';

export default function NotFound(){
    return (
     <section className="panel narrow center">
        <h1>401</h1>
        <p>The page doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
     </section>
    );
}