import { setupServer } from 'msw/node';
import { apiHandlers } from '@/mocks/handlers/apiHandlers';
import { logHandlers } from '@/mocks/handlers/logHandlers';
import { statsHandlers } from '@/mocks/handlers/statsHandlers';

export const server = setupServer(
  ...apiHandlers,
  ...logHandlers,
  ...statsHandlers,
);
