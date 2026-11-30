import { useInView } from 'react-intersection-observer';

export default function Reveal({children, delay=0, as: Tag = 'div', className = ''}){
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px',
    });
    return (
        <Tag 
        ref={ref}
        className={`reveal' ${inView ? 'reveal-in' : ''} ${className}`}
        style={{ transitionDelay: `${delay}ms `}}
        >
         {children}
        </Tag>
    );
}