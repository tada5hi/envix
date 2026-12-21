import { Envix } from './module';
import type { IEnvix } from './types';

/**
 * The default instance, reading the runtime environment.
 * The exported free functions are its bound methods.
 */
export const envix : IEnvix = new Envix();
