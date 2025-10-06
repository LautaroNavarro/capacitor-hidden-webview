import type { PluginListenerHandle } from '@capacitor/core';
import { WebPlugin } from '@capacitor/core';

import type { HiddenWebviewPlugin } from './definitions';

const UnavailableError = new Error('HiddenWebview plugin is not available on web.');

export class HiddenWebviewWeb extends WebPlugin implements HiddenWebviewPlugin {

  async create(): Promise<void> {
    throw UnavailableError;
  }

  async evaluateJavascript(): Promise<{ result?: any }> {
    throw UnavailableError;
  }

  async addListener(): Promise<PluginListenerHandle> {
    throw UnavailableError;
  }

  async postMessage(): Promise<void> {
    throw UnavailableError;
  }

  async destroy(): Promise<void> {
    throw UnavailableError;
  }
}
