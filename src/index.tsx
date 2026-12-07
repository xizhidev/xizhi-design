import { forwardRef, useId, type ComponentPropsWithoutRef } from 'react';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary';
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', className, type = 'button', ...props }, ref,
) {
  return <button {...props} ref={ref} type={type} data-variant={variant} className={['xd-button', className].filter(Boolean).join(' ')} />;
});

export type InputProps = ComponentPropsWithoutRef<'input'> & {
  label: string;
  hint?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, id, className, 'aria-describedby': describedBy, ...props }, ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <div className="xd-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        {...props}
        ref={ref}
        id={inputId}
        className={['xd-input', className].filter(Boolean).join(' ')}
        aria-describedby={[describedBy, hintId].filter(Boolean).join(' ') || undefined}
      />
      {hint && <div id={hintId} className="xd-hint">{hint}</div>}
    </div>
  );
});
