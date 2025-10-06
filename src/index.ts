import { registerPlugin } from '@capacitor/core';

import type { HiddenWebviewPlugin } from './definitions';

const HiddenWebview = registerPlugin<HiddenWebviewPlugin>('HiddenWebview', {
  web: () => import('./web').then((m) => new m.HiddenWebviewWeb()),
});

export * from './definitions';
export { HiddenWebview };
