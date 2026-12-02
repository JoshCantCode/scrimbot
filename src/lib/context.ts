import { extendContext } from 'seyfert';
import { db, schema } from '../db';

export const context = extendContext(() => ({ db, schema }));
