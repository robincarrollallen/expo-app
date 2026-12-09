import { lazy, Suspense } from 'react';

const ExamplesScreen = __DEV__ ? lazy(() => import('./screen')) : null;

export function ComponentExamplesRoute() {
  if (!ExamplesScreen) return null;

  return (
    <Suspense fallback={null}>
      <ExamplesScreen />
    </Suspense>
  );
}
