import { FieldConfig } from '../../types';

export const validateText = (value: string, config: FieldConfig) => {
    if (config.required && !value) {
        return 'This field is required.';
    }
    if (config.minLength && value.length < config.minLength) {
        return `Minimum length is ${config.minLength}.`;
    }
    if (config.maxLength && value.length > config.maxLength) {
        return `Maximum length is ${config.maxLength}.`;
    }
    return '';
};

export const validateNumber = (value: number | string, config: FieldConfig) => {
    const numValue = Number(value);
    if (config.required && (value === null || value === undefined || value === '')) {
        return 'This field is required.';
    }
    if (config.min && numValue < config.min) {
        return `Minimum value is ${config.min}.`;
    }
    if (config.max && numValue > config.max) {
        return `Maximum value is ${config.max}.`;
    }
    return '';
};

export const validateSelect = (value: string, config: FieldConfig) => {
    if (config.required && !value) {
        return 'This field is required.';
    }
    if (config.allowedOptions && !config.allowedOptions.includes(value)) {
        return 'Selected option is not valid.';
    }
    return '';
};

export const validateCheckbox = (checked: boolean, config: FieldConfig) => {
    if (config.required && !checked) {
        return 'This field is required.';
    }
    return '';
};

export const validateDate = (value: string, config: FieldConfig) => {
    if (config.required && !value) {
        return 'This field is required.';
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
        return 'Invalid date format.';
    }
    return '';
};