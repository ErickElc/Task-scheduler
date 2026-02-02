import { isValidStatus, isValidVisibility } from '../../utils';

describe('Utils', () => {
    describe('isValidStatus', () => {
        it('should return true for valid statuses', () => {
            expect(isValidStatus('PENDING')).toBe(true);
            expect(isValidStatus('IN_PROGRESS')).toBe(true);
            expect(isValidStatus('COMPLETED')).toBe(true);
        });

        it('should return false for invalid statuses', () => {
            expect(isValidStatus('INVALID')).toBe(false);
            expect(isValidStatus('')).toBe(false);
            expect(isValidStatus('pending')).toBe(false); // Case sensitive
            expect(isValidStatus(null as any)).toBe(false);
            expect(isValidStatus(undefined as any)).toBe(false);
        });
    });

    describe('isValidVisibility', () => {
        it('should return true for valid visibility values', () => {
            expect(isValidVisibility('PUBLIC')).toBe(true);
            expect(isValidVisibility('PRIVATE')).toBe(true);
        });

        it('should return false for invalid visibility values', () => {
            expect(isValidVisibility('INVALID')).toBe(false);
            expect(isValidVisibility('')).toBe(false);
            expect(isValidVisibility('public')).toBe(false); // Case sensitive
            expect(isValidVisibility(null as any)).toBe(false);
            expect(isValidVisibility(undefined as any)).toBe(false);
        });
    });
});
