'use client';

import { useEffect, useRef } from 'react';
import { useInterviewStore } from '@/app/stores/interviewStore';

export const useInterviewTimer = () => {
  const { isChallengeActive, tickTime } = useInterviewStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isChallengeActive) {
      intervalRef.current = setInterval(() => {
        tickTime();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isChallengeActive, tickTime]);
};
