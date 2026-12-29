export const CARD_UPDATABLE_FIELDS = [
  'name',
  'player',
  'year',
  'manufacturer',
  'grade',
  'purchase_price',
  'status',
  'current_value',
  'source',
  'sport',
  'grading_cost',
  'taxes',
  'shipping',
  'all_in_cost',
  'sale_price',
  'selling_fees',
  'is_sold',
  'profit',
  'sales_date',
  'date_shipped_to_grade',
  'date_received_from_grade',
  'grading_submission_date',
  'grading_returned_date',
  'days_to_grade',
  'days_held',
  'roi',
  'image_url',
  'thumbnail_url',
] as const;

export type CardUpdatableField = (typeof CARD_UPDATABLE_FIELDS)[number];

export function isCardUpdatableField(field: string): field is CardUpdatableField {
  return (CARD_UPDATABLE_FIELDS as readonly string[]).includes(field);
}
