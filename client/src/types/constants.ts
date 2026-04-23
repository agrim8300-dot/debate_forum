const envBaseUrl = process.env.REACT_APP_BASE_URL;
export const BASE_URL = (envBaseUrl ?? `http://localhost:8000/api/v1`).replace(
  /\/$/,
  ""
);

// toast types
export const ERROR = "ERROR";
export const SUCCESS = "SUCCESS";
export const INFO = "INFO";
export const WARNING = "WARNING";
export const DEFAULT = "DEFAULT";

// sort options
export const SortOptions = ["Popular", "New"];
