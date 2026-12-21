import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { acquireSocket, releaseSocket } from '../utils/realtime';

/**
 * Meeting requests of website learners waiting for an administrator (the number on
 * "Live meetings" in the administrators' menu). Read when the console opens, changed
 * the moment a learner asks or cancels (a live event, `meeting-requests:update`), and
 * read again on a slow poll and whenever the administrator moves between pages.
 * The Live meetings page says what the number is after it schedules or declines one.
 */

export const MEETING_REQUESTS_EVENT = 'lfwn:admin-meeting-requests';
const POLL_MS = 120_000;

export function publishMeetingRequestCount(pending: number) {
    window.dispatchEvent(new CustomEvent(MEETING_REQUESTS_EVENT, { detail: { pending } }));
}

export function useMeetingRequestAlerts(enabled: boolean, onArrive?: (pending: number) => void) {
    const { apiCall, token } = useAuth();
    const { pathname } = useLocation();
    const [pending, setPending] = useState(0);
    const last = useRef<number | null>(null);
    const arrive = useRef(onArrive);
    arrive.current = onArrive;

    const apply = useCallback((n: number, live: boolean) => {
        const next = Math.max(0, Math.floor(n) || 0);
        // A new request while the console is open: said once, by the caller.
        if (live && last.current !== null && next > last.current) arrive.current?.(next);
        last.current = next;
        setPending(next);
    }, []);

    const refresh = useCallback(async () => {
        if (!enabled) return;
        try {
            const res = await apiCall('/meetings/requests/summary');
            if (!res.ok) return;
            const data = await res.json();
            apply(Number(data?.pending) || 0, false);
        } catch { /* keep the last number */ }
    }, [apiCall, enabled, apply]);

    useEffect(() => { refresh(); }, [refresh, pathname]);

    useEffect(() => {
        if (!enabled) return;
        const timer = window.setInterval(refresh, POLL_MS);
        const onCount = (e: Event) => {
            const d = (e as CustomEvent<{ pending?: number }>).detail || {};
            if (typeof d.pending === 'number') apply(d.pending, false);
        };
        window.addEventListener(MEETING_REQUESTS_EVENT, onCount);
        return () => { window.clearInterval(timer); window.removeEventListener(MEETING_REQUESTS_EVENT, onCount); };
    }, [enabled, refresh, apply]);

    useEffect(() => {
        if (!enabled || !token) return;
        const socket = acquireSocket();
        const onUpdate = (payload: { pending?: number }) => {
            if (typeof payload?.pending !== 'number') return;
            apply(payload.pending, true);
            // The open Live meetings page reads its list again.
            window.dispatchEvent(new CustomEvent(`${MEETING_REQUESTS_EVENT}:live`, { detail: payload }));
        };
        socket.on('meeting-requests:update', onUpdate);
        return () => { socket.off('meeting-requests:update', onUpdate); releaseSocket(); };
    }, [enabled, token, apply]);

    return { pending, refresh };
}

export default useMeetingRequestAlerts;
