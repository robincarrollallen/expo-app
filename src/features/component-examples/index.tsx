import { Redirect } from 'expo-router';
import { lazy, Suspense } from 'react';

const Examples = __DEV__
  ? lazy(() => import('../../../packages/component-examples/features/index/screen'))
  : null;

export function ComponentExamplesScreen() {
  if (!Examples) return <Redirect href="/" />;

  return (
    <Suspense fallback={null}>
      <Examples safeAreaEdges={['bottom', 'left', 'right']} />
    </Suspense>
  );
}
