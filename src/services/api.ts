import { ENV } from '../config/env';

export interface TrialRequestPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  teamSize: string;
  plan: string;
}

export interface ApiRequestResult {
  id: string;
  status: string;
  createdAt: string;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${ENV.apiBaseUrl}/api/v1/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('The request service is unavailable. Please try again shortly.');
  }

  const result = (await response.json().catch(() => ({}))) as {
    error?: string;
    data?: T;
  };
  if (!response.ok || !result.data) {
    throw new Error(result.error || 'Unable to submit your request. Please try again.');
  }
  return result.data;
}

export const submitDemoRequest = (payload: unknown) =>
  post<ApiRequestResult>('demo-requests', payload);

export const submitTrialRequest = (payload: TrialRequestPayload) =>
  post<ApiRequestResult>('trial-requests', payload);
