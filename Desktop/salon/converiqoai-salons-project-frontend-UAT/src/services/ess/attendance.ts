import { getApiUrl } from '@/utils/config';

export async function getFenceStatus(lat: number, lng: number) {
  const res = await fetch(getApiUrl(`/api/v1/ess/attendance/fence-status?lat=${lat}&lng=${lng}`), { credentials: 'include' });
  if (!res.ok) throw new Error('Fence status failed');
  return res.json();
}

export async function clockIn(lat: number, lng: number) {
  const res = await fetch(getApiUrl(`/api/v1/ess/attendance/clock-in`), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ lat, lng, deviceId: 'web-client' }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Clock in failed');
  return data;
}

export async function clockOut(lat: number, lng: number) {
  const res = await fetch(getApiUrl(`/api/v1/ess/attendance/clock-out`), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ lat, lng, deviceId: 'web-client' }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Clock out failed');
  return data;
}

export async function getMyAttendance(limit = 20) {
  const res = await fetch(getApiUrl(`/api/v1/ess/attendance/me?limit=${limit}`), { credentials: 'include' });
  if (!res.ok) throw new Error('Fetch attendance failed');
  return res.json();
}


