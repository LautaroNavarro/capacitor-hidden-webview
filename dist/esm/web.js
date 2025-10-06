import { WebPlugin } from '@capacitor/core';
const UnavailableError = new Error('HiddenWebview plugin is not available on web.');
export class HiddenWebviewWeb extends WebPlugin {
    async create() {
        throw UnavailableError;
    }
    async evaluateJavascript() {
        throw UnavailableError;
    }
    async addListener() {
        throw UnavailableError;
    }
    async postMessage() {
        throw UnavailableError;
    }
    async destroy() {
        throw UnavailableError;
    }
}
//# sourceMappingURL=web.js.map