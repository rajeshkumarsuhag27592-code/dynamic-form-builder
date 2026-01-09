export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'checkbox' | 'date';
  required: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
  minLength?: number;
  maxLength?: number;
  minValue?: number;
  maxValue?: number;
}

export interface FormData {
  [key: string]: string | number | boolean | null;
}

export interface ValidationResult {
  isValid: boolean;
  errors: { [key: string]: string };
}