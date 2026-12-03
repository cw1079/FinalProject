import {useScrollProgress} from '../hooks/useScrollProgress';

export default function Parallax({ image, children, className = '', speed=0.25, 
    overlay = 'rgba(8,10,20,0.65)'}) {
        const { scrollY } = useScrollProgress();
        return(
            <section className={`parallax ${className}`}
            style={{
                backgroundImage: image ? `url(${image})`: undefined,
                backgroundPosition: `center calc(50% + ${scrollY * speed}px)` 
            }}
            >
            <div className="parallax-overlay" style={{ background: overlay }}/>
            <div className="parallax-content">{children}</div>
            </section>
        );
    }