export type ProblemSeverity = 'info' | 'warning' | 'error';

export interface Problem {
  id: number;
  severity: ProblemSeverity;
  message: string;
  source?: string;
}

export class ProblemLog {
  items = $state<Problem[]>([]);
  #nextId = 1;

  add(problem: Omit<Problem, 'id'>) {
    const duplicate = this.items.some(
      (item) =>
        item.severity === problem.severity &&
        item.message === problem.message &&
        item.source === problem.source,
    );
    if (duplicate) return;

    this.items.push({ ...problem, id: this.#nextId++ });
  }
}

export function captureProblems(log: ProblemLog) {
  const onError = (event: Event) => {
    if (event.target instanceof HTMLElement) {
      const tag = event.target.tagName.toLowerCase();
      const source = event.target.getAttribute('src') ?? event.target.getAttribute('href') ?? tag;

      log.add({
        severity: tag === 'img' || tag === 'video' || tag === 'audio' ? 'warning' : 'error',
        message: `Failed to load ${tag}`,
        source,
      });
      return;
    }

    if (event instanceof ErrorEvent) {
      log.add({
        severity: 'error',
        message: event.message || 'Unknown error',
        source: event.filename ? `${event.filename}:${event.lineno}:${event.colno}` : undefined,
      });
    }
  };

  const onUnhandledRejection = (event: PromiseRejectionEvent) => {
    const { reason } = event;
    log.add({
      severity: 'error',
      message:
        reason instanceof Error
          ? reason.message
          : typeof reason === 'string'
            ? reason
            : 'Unhandled promise rejection',
    });
  };

  window.addEventListener('error', onError, true);
  window.addEventListener('unhandledrejection', onUnhandledRejection);

  return () => {
    window.removeEventListener('error', onError, true);
    window.removeEventListener('unhandledrejection', onUnhandledRejection);
  };
}
