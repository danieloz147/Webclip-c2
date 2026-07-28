import { forceEvent } from '../beacon.js';

export async function requestPermission() {
  const conn = navigator.connection ?? navigator.mozConnection ?? navigator.webkitConnection;
  await forceEvent('network', {
    online: navigator.onLine,
    type: conn?.type,
    effectiveType: conn?.effectiveType,
    downlink: conn?.downlink,
    rtt: conn?.rtt,
    saveData: conn?.saveData,
  });
}
