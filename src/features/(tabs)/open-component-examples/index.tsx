import { Redirect } from 'expo-router';

export function OpenComponentExamples() {
  return <Redirect href={__DEV__ ? '/component-examples' : '/'} />;
}
