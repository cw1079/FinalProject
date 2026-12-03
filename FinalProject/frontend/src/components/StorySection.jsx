import Reveal from './Reveal';

export default function StorySection({
    eyebrow, title, image, align = 'left', children, 
}){
   return (
    <section className={`story ${align === 'right' ? 'story-right': ''}`}>
        <div className="story-inner">
        <Reveal className="story-text" delay={80}>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {children}
        </Reveal>
        <Reveal className="story-media" delay={200}>
            {image ? (
                <img src={image} alt="/" loading="lazy" />
            ) : (
                <div className="story-media-fallback" />
            )}
        </Reveal>
        </div>
    </section>
   );
}