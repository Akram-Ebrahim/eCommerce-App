import { Form } from 'react-bootstrap';
import type { Path, FieldValues, UseFormRegister } from 'react-hook-form';

type InputProps<TfieldValue extends FieldValues> = {
  name: Path<TfieldValue>;
  label: string;
  type?: string;
  register: UseFormRegister<TfieldValue>;
  error?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  formText?: string;
  success?: string;
  disabled?: boolean;
}

const Input = <TfieldValue extends FieldValues>({
  label, name, type="text", register, error, onBlur, formText, success, disabled}: InputProps<TfieldValue>
) => {
  const onBlurHandler = (e: React.FocusEvent<HTMLInputElement>) => {
    if (onBlur) {
      onBlur(e)
      register(name).onBlur(e)
    } else {
      register(name).onBlur(e)
    }
  }
  return (
    <Form.Group className='mb-3'>
      <Form.Label>{label}</Form.Label>
      <Form.Control 
        type={type} 
        {...register(name)} 
        onBlur={onBlurHandler}
        isInvalid={!!error}
        isValid={!!success}
        disabled={disabled}
      />
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      <Form.Control.Feedback type="valid">{success}</Form.Control.Feedback>
      {formText && <Form.Text muted>{formText}</Form.Text>}
    </Form.Group>
  );
};
export default Input;
