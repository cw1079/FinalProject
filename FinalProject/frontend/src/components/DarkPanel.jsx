/**
 * DarkPanel Component.
 * A wrapper component for consistent layout sections across different pages.
 * Supports various width and alignment variants.
 */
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