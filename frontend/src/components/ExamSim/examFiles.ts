import { createContext, useCallback, useContext } from 'react';
import { useAuth } from '../../contexts/AuthContext';

/**
 * How exam pages fetch protected files (documents, pictures, recordings).
 *
 * In the Exam Simulator the request carries the sign-in token. A host that
 * signs its learners in another way (the website learner's space, with its
 * session cookie) gives its own fetch through ExamFilesContext; the exam pages
 * themselves stay the same.
 */
export type ExamFileFetch = (path: string, init?: { signal?: AbortSignal }) => Promise<Response>;

export const ExamFilesContext = createContext<ExamFileFetch | null>(null);

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export function useExamFiles(): ExamFileFetch {
  const hosted = useContext(ExamFilesContext);
  const { token } = useAuth();
  const own = useCallback<ExamFileFetch>(
    (path, init) => fetch(`${API}${path}`, { headers: token ? { Authorization: `Bearer ${token}` } : {}, signal: init?.signal }),
    [token],
  );
  return hosted ?? own;
}
