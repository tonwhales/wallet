import { compareVersions } from "./compareVersions";

describe('compareVersions', () => {
    it('should return 1 if a is greater than b', () => {
        const a = '2.11.0';
        const b = '2.10.0';

        const result = compareVersions(a, b);
        expect(result).toBe(1);
    });

    it('should return -1 if a is less than b', () => {
        const a = '2.10.0';
        const b = '2.11.0';

        const result = compareVersions(a, b);
        expect(result).toBe(-1);
    });

    it('should return 0 if a is equal to b', () => {
        const a = '2.10.0';
        const b = '2.10.0';

        const result = compareVersions(a, b);
        expect(result).toBe(0);
    });

    it('should throw an error if a is not a number', () => {
        const a = '2.10.abcd';
        const b = '2.10.0';

        expect(() => compareVersions(a, b)).toThrow();
    });

    it('should throw an error if b is not a number', () => {
        const a = '2.10.0';
        const b = '2.10.abcd';

        expect(() => compareVersions(a, b)).toThrow();
    });

    it('compares versions of a different length', () => {
        expect(compareVersions('2.5', '2.5.0')).toBe(0);
        expect(compareVersions('2.5.46.1', '2.5.46')).toBe(1);
        expect(compareVersions('2.9.9', '2.10')).toBe(-1);
    });

    // '2.5.46-rc.1' used to read as 2.5.46.1, which is above the release it precedes
    it.each(['2.5.46-rc1', '2.5.46-rc.1', '2.5.46-beta.2.3', '2.5.46+1921', '2.5.46+build.7', '2.5.46 (1921)'])(
        'reads %s as its numeric release version', (version) => {
            expect(compareVersions(version, '2.5.46')).toBe(0);
            expect(compareVersions('2.5.46', version)).toBe(0);
            expect(compareVersions('2.5.45', version)).toBe(-1);
        }
    );

    it('throws on empty and prefixed versions', () => {
        expect(() => compareVersions('', '2.5.46')).toThrow();
        expect(() => compareVersions('v2.5.46', '2.5.46')).toThrow();
        expect(() => compareVersions('2..46', '2.5.46')).toThrow();
    });
});
