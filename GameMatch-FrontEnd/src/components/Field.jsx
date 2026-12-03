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
    const Control = as === 'select' ? 'select' : as === 'textarea' ? 'textarea': 'input';
    return(
     <label className={span ? 'span-2' : ''}>
        {label}
        <Control type={as === 'input' ? type : undefined}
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