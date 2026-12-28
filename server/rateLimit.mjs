import { isIP } from 'node:net';

const windows = new Map();

export function isRateLimited(req, trustProxy) {
const now = Date.now();
  for (const [address, timestamps] of windows) {
    const validTimestamps = timestamps.filter((time) => now - time < 60_000);
    if (validTimestamps.length) windows.set(address, validTimestamps);
    else windows.delete(address);
  }
  const proxyAddress = trustProxy && typeof req.headers['x-real-ip'] === 'string'
    ? req.headers['x-real-ip'].trim()
    : '';
  const key = proxyAddress && isIP(proxyAddress) ? proxyAddress : (req.socket.remoteAddress || 'unknown');
  const recent = (windows.get(key) || []).filter((time) => now - time < 60_000);
  if (recent.length >= 10) return true;
  recent.push(now);
  windows.set(key, recent);
  return false;
}

export function resetRateLimits() {
  windows.clear();
}
