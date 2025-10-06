import type { PluginListenerHandle } from "@capacitor/core";
export declare type HiddenWebviewEventName = 'webviewMessage' | 'webviewLoaded' | 'webviewError';
export interface HiddenWebviewPlugin {
    create(options: {
        url: string;
        injectScript?: string;
    }): Promise<void>;
    evaluateJavascript(options: {
        js: string;
    }): Promise<{
        result?: any;
    }>;
    postMessage(options: {
        message: any;
    }): Promise<void>;
    destroy(): Promise<void>;
    addListener(eventName: 'webviewMessage' | 'webviewLoaded' | 'webviewError', listenerFunc: (data: {
        data: any;
    }) => void): Promise<PluginListenerHandle>;
}
