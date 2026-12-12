import type { ReactNode } from 'react';

/** Re-render hourly so registration closes after a course's last session. */
export const revalidate = 3600;

export default function CoursesLayout({ children }: { children: ReactNode }) {
  return children;
}
