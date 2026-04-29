import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import useAuthStore from '@/stores/auth';

export const AXIOS_INSTANCE = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
});

export const mainInstance = <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig,
): Promise<T> => {
  const source = axios.CancelToken.source();
  const token = useAuthStore.getState().token;

  const promise = AXIOS_INSTANCE({
    ...config,
    ...options,
    cancelToken: source.token,
    headers: {
      ...config.headers,
      ...options?.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }).then(({ data }) => data);

  // @ts-expect-error: Adding cancel method to promise for axios compatibility
  promise.cancel = () => {
    source.cancel('Query was cancelled');
  };

  return promise;
};

export type ErrorType<Error> = AxiosError<Error>;

export type BodyType<Body> = Body;
