import { describe, expect, it } from 'vitest';
import { CARD_UPDATABLE_FIELDS, isCardUpdatableField } from './card-fields';

describe('isCardUpdatableField', () => {
  it('allows known card columns', () => {
    expect(isCardUpdatableField('purchase_price')).toBe(true);
    expect(CARD_UPDATABLE_FIELDS).toContain('status');
  });

  it('rejects owner and unknown columns', () => {
    expect(isCardUpdatableField('owner_id')).toBe(false);
    expect(isCardUpdatableField('id')).toBe(false);
    expect(isCardUpdatableField('drop table cards')).toBe(false);
  });
});
