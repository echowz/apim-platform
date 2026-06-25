import { setupWorker } from 'msw/browser';
import { apiHandlers } from './handlers/apiHandlers';
import { logHandlers } from './handlers/logHandlers';
import { statsHandlers } from './handlers/statsHandlers';

export const worker = setupWorker(
  ...apiHandlers,
  ...logHandlers,
  ...statsHandlers
);
