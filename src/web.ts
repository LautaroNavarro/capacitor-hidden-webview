import { WebPlugin } from '@capacitor/core';

import type { HiddenWebviewPlugin } from './definitions';

export class HiddenWebviewWeb extends WebPlugin implements HiddenWebviewPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
