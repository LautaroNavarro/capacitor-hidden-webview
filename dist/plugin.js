var capacitorHiddenWebview = (function (exports, core) {
    'use strict';

    const HiddenWebview = core.registerPlugin('HiddenWebview', {
        web: () => Promise.resolve().then(function () { return web; }).then((m) => new m.HiddenWebviewWeb()),
    });

    const UnavailableError = new Error('HiddenWebview plugin is not available on web.');
    class HiddenWebviewWeb extends core.WebPlugin {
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

    var web = /*#__PURE__*/Object.freeze({
        __proto__: null,
        HiddenWebviewWeb: HiddenWebviewWeb
    });

    exports.HiddenWebview = HiddenWebview;

    return exports;

})({}, capacitorExports);
//# sourceMappingURL=plugin.js.map
