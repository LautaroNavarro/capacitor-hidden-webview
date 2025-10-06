import type { PluginListenerHandle } from '@capacitor/core';
import { WebPlugin } from '@capacitor/core';
import type { HiddenWebviewPlugin } from './definitions';
export declare class HiddenWebviewWeb extends WebPlugin implements HiddenWebviewPlugin {
    create(): Promise<void>;
    evaluateJavascript(): Promise<{
        result?: any;
    }>;
    addListener(): Promise<PluginListenerHandle>;
    postMessage(): Promise<void>;
    destroy(): Promise<void>;
}
