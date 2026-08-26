import { inputError } from './errors.mjs';
export const text = (value, name) => { if (typeof value !== 'string' || !value.trim()) throw inputError(`${name} is required`); return value.trim(); };
export const testMethod = (value) => { value = text(value, 'test method'); if (!['sample_test', 'reperformance', 'control_walkthrough'].includes(value)) throw inputError('test method is invalid'); return value; };
export const actor = (headers) => ({ id: headers['x-actor-id'], role: headers['x-actor-role'] });
