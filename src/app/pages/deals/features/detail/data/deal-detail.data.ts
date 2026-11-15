import { TxSliderMark } from '@tectra-ng/ui/slider';

export const DEAL_PROBABILITY_STEP = 5;

export const DEAL_PROBABILITY_MARKS: TxSliderMark[] = [
  { value: 0 },
  { value: 25 },
  { value: 50 },
  { value: 75 },
  { value: 100 },
];

export const DEAL_PRIORITY_STARS = 5;

export const DEAL_KNOB_SIZE = 168;

export const DEAL_QUANTITY_MAX = 10_000;

export const BYTES_IN_MEGABYTE = 1024 * 1024;

export const DEAL_FILE_MAX_SIZE = 10 * BYTES_IN_MEGABYTE;

export const DEAL_FILE_ACCEPT = 'image/*,.pdf,.csv,.xlsx,.docx';

export const DEAL_DETAIL_SKELETON_ROWS: readonly number[] = [1, 2, 3];

export const DEAL_REOPEN_STAGE_INDEX = 1;
