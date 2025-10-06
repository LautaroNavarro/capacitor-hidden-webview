import { registerPlugin } from '@capacitor/core';
const HiddenWebview = registerPlugin('HiddenWebview', {
    web: () => import('./web').then((m) => new m.HiddenWebviewWeb()),
});
export * from './definitions';
export { HiddenWebview };
//# sourceMappingURL=index.js.map