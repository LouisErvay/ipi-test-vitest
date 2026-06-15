import { expect, it } from 'vitest';
import { tdd_atelier_01 } from './tp.js';

it('return 0 for empty string', () => {
    expect(tdd_atelier_01('')).toBe(0);
});

it('return 1 for "1"', () => {
    expect(tdd_atelier_01('1')).toBe(1);
});

it('return 12 for "12"', () => {
    expect(tdd_atelier_01('12')).toBe(12);
});

it('return 12 for "3,9', () => {
    expect(tdd_atelier_01('3,9')).toBe(12);
});

it('return 22 for "3,9,10', () => {
    expect(tdd_atelier_01('3,9,10')).toBe(22);
});

it('return 10 for "1,1,1,1,1,1,1,1,1,1', () => {
    expect(tdd_atelier_01('1,1,1,1,1,1,1,1,1,1')).toBe(10);
});

it('understand "\\n" as delimiter, so return 6 for "1\\n2,3"', () => {
    expect(tdd_atelier_01('1\n2,3')).toBe(6);
});

it('take variable delimiter as "//[delimiter]\\n[numbers...]"', () => {
    expect(tdd_atelier_01('//[;]\n[1;2]')).toBe(3);
});

it('can take multiple characters delimiters, so return 6 for "//***\\n1***2***3"', () => {
    expect(tdd_atelier_01('//[***]\n[1***2***3]')).toBe(6);
});

it('throw an error for negative numbers', () => {
    expect(() => tdd_atelier_01('1,-2,3')).toThrow('Negative numbers not allowed');
});

it('show multiple negative numbers in the error message', () => {
    expect(() => tdd_atelier_01('1,-2,-3')).toThrow('Negative numbers not allowed: -2,-3');
});

it('ignore numbers greater than 1000', () => {
    expect(tdd_atelier_01('1001,2')).toBe(2);
});

it('can have multiple delimiters, so return 6 for "//[;][***]\\n1;2***3"', () => {
    expect(tdd_atelier_01('//[;][***]\n[1;2***3]')).toBe(6);
});

it('return 6 for "//[**][%%]\\n1**2%%3"', () => {
    expect(tdd_atelier_01('//[**][%%]\n[1**2%%3]')).toBe(6);
});