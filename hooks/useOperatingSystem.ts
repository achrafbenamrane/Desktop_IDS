'use client';

import { useState, useEffect } from 'react';

export type OperatingSystem = 'Windows' | 'Linux' | 'macOS' | 'Unknown';

export function useOperatingSystem(): OperatingSystem {
  const [os, setOs] = useState<OperatingSystem>('Unknown');

  useEffect(() => {
    const detectOS = (): OperatingSystem => {
      const userAgent = window.navigator.userAgent.toLowerCase();
      const platform = window.navigator.platform.toLowerCase();

      if (userAgent.includes('win') || platform.includes('win')) {
        return 'Windows';
      } else if (userAgent.includes('linux') || platform.includes('linux')) {
        return 'Linux';
      } else if (userAgent.includes('mac') || platform.includes('mac')) {
        return 'macOS';
      }
      return 'Unknown';
    };

    setOs(detectOS());
  }, []);

  return os;
}
