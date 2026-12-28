// These pages set no cookies and load no analytics, so they need no cookie notice.
const feedbackPaths = ['/after-work/liked', '/after-work/not-for-me'];

export function isAfterWorkFeedbackPath(pathname: string | null): boolean {
  return feedbackPaths.includes((pathname ?? '').replace(/\/$/, ''));
}
