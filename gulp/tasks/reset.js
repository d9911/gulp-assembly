import { deleteAsync } from 'del';
import { path } from '../config/path.js';

export const reset = () => deleteAsync(path.out);
