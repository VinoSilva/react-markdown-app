import {
  DEV_ENVIRONMENT,
  PROD_ENVIRONMENT,
  STAGING_ENVIRONMENT,
} from "@constants/env";

export const getEnvironment = () => {
  return import.meta.env.VITE_ENV;
};

export const isDevEnvironment = () => {
  return getEnvironment() === DEV_ENVIRONMENT;
};

export const isStagingEnvironment = () => {
  return getEnvironment() === STAGING_ENVIRONMENT;
};

export const isProdEnvironment = () => {
  return getEnvironment() === PROD_ENVIRONMENT;
};
