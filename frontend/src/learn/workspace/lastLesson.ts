// Remember where to reopen the player. Never persist answers or grant access here.
export function lastLesson(userId: number) {
  const key = 'lfwn:unfinished-lesson:' + userId;
  return {
    start(courseId: string, lessonId: string) {
      try { localStorage.setItem(key, JSON.stringify({ courseId, lessonId, at: Date.now() })); } catch { /* unavailable */ }
    },
    read() {
      try {
        const value = JSON.parse(localStorage.getItem(key) || 'null');
        if (typeof value?.courseId === 'string' && typeof value.lessonId === 'string' && typeof value.at === 'number') {
          return { courseId: value.courseId as string, lessonId: value.lessonId as string, at: value.at as number };
        }
      } catch { /* unavailable */ }
    },
    finish(lessonId: string) {
      if (this.read()?.lessonId === lessonId) {
        try { localStorage.removeItem(key); } catch { /* unavailable */ }
      }
    },
  };
}
