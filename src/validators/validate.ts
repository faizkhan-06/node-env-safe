import type { EnvPrimitive } from "../types/index.js";
import { EnvNotFoundError, EnvParseError, EnvTypeError } from "../utils/errors.js";
import { getEnv } from "../utils/helper.js";


export const validateNumber = (envKey: string) => {
  const value = getEnv(envKey);
  const num = Number(value);

  if (Number.isNaN(num)) throw new EnvTypeError(envKey, "number", value);

  return num;
};

export const validateBoolean = (envKey: string) => {
  const value = getEnv(envKey);

  if (value !== "true" && value !== "false") throw new EnvTypeError(envKey, "boolean", value);

  return value === "true";
};

export const validateString = (envKey: string) => {

  const value = getEnv(envKey);

  return value;
};

export const validateArray = <T extends EnvPrimitive> (envKey: string, type: T) => {

  const value = getEnv(envKey);
  let parsedValue;

  try {
    parsedValue = JSON.parse(value);  
  } catch (error) {
    throw new EnvParseError(envKey, (error as Error).message);
  }

  if(!Array.isArray(parsedValue)) throw new EnvParseError(envKey, `array of ${type}`);

  const invalidValue = parsedValue.find((val) => typeof val !== type);

  if(invalidValue) throw new EnvTypeError(envKey, type, invalidValue);

  return parsedValue;
};
