import type { EnvPrimitive } from "../types/index.js";
import { validateArray, validateBoolean, validateNumber, validateString } from "../validators/validate.js"


export const env = {
  string: (envKey: string) => {
    return validateString(envKey);
  },
  number: (envKey: string) => {
    return validateNumber(envKey);
  },
  boolean: (envKey: string) => {
    return validateBoolean(envKey);
  },
  array: (envKey: string, type: EnvPrimitive) =>{
    return validateArray(envKey, type);
  }
}