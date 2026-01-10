import { EnvNotFoundError } from "./errors.js";

export const getEnv = (envKey: string) => {
  
  const value = process.env[envKey];
  if (value === undefined || value === "" || !value) throw new EnvNotFoundError(envKey);

  return value;
};
