import './Input.css';

const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  helpText,
  ...props
}) => {
  const inputId = id || `input-${label?.replace(/\s+/g, '-').toLowerCase()}`;
  const errorId = `${inputId}-error`;
  const helpId = `${inputId}-help`;

  // Only reference IDs that are actually rendered in the DOM
  const describedBy =
    [error ? errorId : null, helpText ? helpId : null]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && (
            <span className="required-asterisk" aria-hidden="true"> *</span>
          )}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`input-field ${error ? 'input-error' : ''}`}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={describedBy}
        {...props}
      />
      {helpText && (
        <span id={helpId} className="input-help">{helpText}</span>
      )}
      {error && (
        <span id={errorId} className="input-error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;