/**
 * Download Tracker Utility
 * Tracks and synchronizes total APK download clicks in real-time.
 */

export interface DownloadStats {
  totalDownloads: number;
  todayDownloads: number;
  lastDownloadTime: string | null;
}

const STORAGE_KEY = 'magic_calc_downloads_live_v2';
const BASE_COUNT = 0; // Starts from 0

// Initialize or read local cached stats
function getStoredData(): { total: number; todayCount: number; todayDate: string; lastTime: string | null } {
  try {
    const todayStr = new Date().toISOString().split('T')[0];
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.todayDate !== todayStr) {
        parsed.todayCount = 0;
        parsed.todayDate = todayStr;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (e) {
    console.warn('Storage read error:', e);
  }

  const initial = {
    total: BASE_COUNT,
    todayCount: 0,
    todayDate: new Date().toISOString().split('T')[0],
    lastTime: 'No downloads yet',
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  } catch (e) {}
  return initial;
}

// Fetch remote counter from free public counter API with graceful fallback
export async function fetchLiveDownloadStats(): Promise<DownloadStats> {
  const local = getStoredData();
  
  try {
    const res = await fetch('https://api.counterapi.dev/v1/magic_calculator_apk_v3/downloads', {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
    });
    if (res.ok) {
      const data = await res.json();
      if (typeof data.count === 'number') {
        local.total = BASE_COUNT + data.count;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(local));
      }
    }
  } catch (err) {
    // Graceful offline fallback to local data
  }

  return {
    totalDownloads: local.total,
    todayDownloads: local.todayCount,
    lastDownloadTime: local.lastTime,
  };
}

// Track a new download event
export async function trackDownload(source: string = 'unknown'): Promise<DownloadStats> {
  const local = getStoredData();
  local.total += 1;
  local.todayCount += 1;
  local.lastTime = 'Just now';

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(local));
  } catch (e) {}

  // Dispatch custom window event so all UI components update instantly
  window.dispatchEvent(
    new CustomEvent('magic_download_updated', {
      detail: {
        totalDownloads: local.total,
        todayDownloads: local.todayCount,
        lastDownloadTime: local.lastTime,
        source,
      },
    })
  );

  // Background increment to remote counter API
  try {
    fetch('https://api.counterapi.dev/v1/magic_calculator_apk_v3/downloads/up', {
      method: 'GET',
    }).catch(() => {});
  } catch (err) {}

  return {
    totalDownloads: local.total,
    todayDownloads: local.todayCount,
    lastDownloadTime: local.lastTime,
  };
}

// Subscribe to real-time update events
export function subscribeToDownloads(callback: (stats: DownloadStats) => void) {
  const handler = (e: Event) => {
    const customEvent = e as CustomEvent<DownloadStats>;
    if (customEvent.detail) {
      callback(customEvent.detail);
    }
  };

  window.addEventListener('magic_download_updated', handler);
  return () => {
    window.removeEventListener('magic_download_updated', handler);
  };
}
