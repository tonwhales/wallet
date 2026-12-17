import { getMissedBlocksRange } from './onBlockMissed';

jest.mock('../clients', () => ({}));
jest.mock('./onAccountTouched', () => ({}));

describe('onBlockMissed', () => {
    it('should find correct range', () => {
        expect(getMissedBlocksRange(1, 5)).toEqual([2, 3, 4]);
    });
});
