import useAuthStore from '@/stores/auth';

export const fetchInstance = async <T>(
  url: string,
  options: RequestInit,
): Promise<T> => {
  const token = useAuthStore.getState().token;
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';

  const response = await fetch(`${baseUrl}${url}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: token } : {}),
    },
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};
