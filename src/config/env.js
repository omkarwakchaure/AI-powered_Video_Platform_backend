import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const configDirectory = dirname(fileURLToPath(import.meta.url));
const backendEnvPath = resolve(configDirectory, '../../.env');

dotenv.config({ path: backendEnvPath });

export const getRequiredEnv = (name) => {
  const value = process.env[name];

  if (!value) {
    const error = new Error(`${name} is not configured`);
    error.status = 500;
    throw error;
  }

  return value;
};
