/**
 * Field Component.
 * A generic form field wrapper that handles labels, hints, and various input types (input, select, textarea).
 * Ensures a consistent look and feel across all forms in the application.
 */
export default function Field({
    label,
    type = 'text',
    as = 'input',
    value,
    onChange,
    hint,
    required = false,
    span = false,
    children,
    ...rest
}) {
    // Determine the underlying HTML element based on the 'as' prop
    const Control = as === 'select' ? 'select' : as === 'textarea' ? 'textarea': 'input';
    
    return(
     <label className={span ? 'span-2' : ''}>
        {label}
        <Control 
            type={as === 'input' ? type : undefined}
            value={value}
            onChange={onChange}
            required={required}
            {...rest}
        >
            {as === 'select' ? children : null}
        </Control>
        {hint ? <span className="field-hint">{hint}</span> : null}
     </label>
    )
}