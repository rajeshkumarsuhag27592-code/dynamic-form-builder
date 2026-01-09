import { FieldConfig } from '../../types';

export const validateField = (field: FieldConfig, value: any): string | null => {
    if (field.required && !value) {
        return `${field.label} is required.`;
    }

    if (field.type === 'text' || field.type === 'number') {
        if (field.minLength && typeof value === 'string' && value.length < field.minLength) {
            return `${field.label} must be at least ${field.minLength} characters long.`;
        }
        if (field.maxLength && typeof value === 'string' && value.length > field.maxLength) {
            return `${field.label} must be at most ${field.maxLength} characters long.`;
        }
        if (field.min && typeof value === 'number' && value < field.min) {
            return `${field.label} must be at least ${field.min}.`;
        }
        if (field.max && typeof value === 'number' && value > field.max) {
            return `${field.label} must be at most ${field.max}.`;
        }
    }

    if (field.type === 'select' && field.options && !field.options.includes(value)) {
        return `${field.label} must be one of the allowed options.`;
    }

    return null;
};

export const validateForm = (fields: FieldConfig[], formData: Record<string, any>): Record<string, string | null> => {
    const errors: Record<string, string | null> = {};

    fields.forEach(field => {
        const error = validateField(field, formData[field.name]);
        if (error) {
            errors[field.name] = error;
        } else {
            errors[field.name] = null;
        }
    });

    return errors;
};