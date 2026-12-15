import { setupWorker} from 'msw/browser';
import { handlers } from '../../mocks/data/handlers';

const worker = setupWorker(...handlers);

export { worker };