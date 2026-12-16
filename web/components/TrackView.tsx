'use client';
import { useEffect } from 'react';
import { track, type EventName } from '@/lib/analytics';

/** Sends one view event when a page mounts (service_view, case_study_view). */
export default function TrackView({ event, params }: { event: EventName; params: Record<string, string> }) {
  useEffect(() => { track(event, params); }, [event, params]);
  return null;
}
