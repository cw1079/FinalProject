export default function DarkPanel({ children, variant = 'wide', className = '' }){
    const variantClass = 
    variant === 'narrow' ? 'panel-narrow' :
    variant === 'center' ? 'panel narrow center' :
    'panel';
    return(
        <section className={`${variantClass} ${className}`.trim()}>
            {children}
        </section>
    );
}