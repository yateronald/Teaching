import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { acquireSocket, releaseSocket } from '../utils/realtime';

/**
 * Support and Feedback of the learning space, for the administrators' menu:
 *   support   messages of learners that no administrator has read yet (the red number)
 *   feedback  feedback entries nobody has read yet
 *
 * Like the demo requests: read when the console opens, changed the moment a
 * learner writes (a live event), and read again on a slow poll and whenever the
 * administrator moves between pages, since reading lowers them.
 *
 * The open Support page listens to the same live event through the window
 * (HELP_EVENT) to refresh its lists.
 */

export interface SupportArrival {
    /** ticket: a new ticket; message: a reply of a learner; the others: something an administrator did. */
    kind: 'ticket' | 'message' | 'status' | 'reply' | 'archive' | 'unread';
    id?: number;
    ref?: string;
    subject?: string;
    from?: string;
    unread?: number;
    waiting?: number;
}

export const HELP_EVENT = 'lfwn:admin-support';
const COUNTS_EVENT = 'lfwn:admin-help-counts';
const POLL_MS = 120_000;

/**
 * The Support and Feedback pages say what the numbers are now (reading a
 * conversation lowers the number without any live event), so the menu follows at once.
 */
export function publishHelpCounts(counts: { support?: number; feedback?: number }) {
    window.dispatchEvent(new CustomEvent(COUNTS_EVENT, { detail: counts }));
}

export function useHelpAlerts(enabled: boolean, onArrive?: (arrival: SupportArrival) => void) {
    const { apiCall, token } = useAuth();
    const { pathname } = useLocation();
    const [support, setSupport] = useState(0);
    const [feedback, setFeedback] = useState(0);
    const arrive = useRef(onArrive);
    arrive.current = onArrive;

    const refresh = useCallback(async () => {
        if (!enabled) return;
        // Not installed yet (the migration has not run): simply no number.
        const read = async (path: string) => {
            try {
                const res = await apiCall(path);
                return res.ok ? await res.json() : null;
            } catch { return null; }
        };
        const [s, f] = await Promise.all([read('/admin/learn-support/alerts'), read('/admin/learn-feedback/alerts')]);
        if (s) setSupport(Math.max(0, Number(s.unread) || 0));
        if (f) setFeedback(Math.max(0, Number(f.waiting) || 0));
    }, [apiCall, enabled]);

    useEffect(() => { refresh(); }, [refresh, pathname]);

    useEffect(() => {
        if (!enabled) return;
        const timer = window.setInterval(refresh, POLL_MS);
        return () => window.clearInterval(timer);
    }, [enabled, refresh]);

    useEffect(() => {
        if (!enabled) return;
        const onCounts = (e: Event) => {
            const d = (e as CustomEvent<{ support?: number; feedback?: number }>).detail || {};
            if (typeof d.support === 'number') setSupport(Math.max(0, d.support));
            if (typeof d.feedback === 'number') setFeedback(Math.max(0, d.feedback));
        };
        window.addEventListener(COUNTS_EVENT, onCounts);
        return () => window.removeEventListener(COUNTS_EVENT, onCounts);
    }, [enabled]);

    useEffect(() => {
        if (!enabled || !token) return;
        const socket = acquireSocket();
        const onSupport = (payload: SupportArrival) => {
            if (typeof payload?.unread === 'number') setSupport(Math.max(0, payload.unread));
            window.dispatchEvent(new CustomEvent<SupportArrival>(HELP_EVENT, { detail: payload }));
            if (payload?.kind === 'ticket' || payload?.kind === 'message') arrive.current?.(payload);
        };
        const onFeedback = (payload: { waiting?: number }) => {
            if (typeof payload?.waiting === 'number') setFeedback(Math.max(0, payload.waiting));
        };
        socket.on('support:update', onSupport);
        socket.on('feedback:update', onFeedback);
        return () => {
            socket.off('support:update', onSupport);
            socket.off('feedback:update', onFeedback);
            releaseSocket();
        };
    }, [enabled, token]);

    return { support, feedback, refresh };
}

export default useHelpAlerts;
