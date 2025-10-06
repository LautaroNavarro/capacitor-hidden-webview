import { HiddenWebview } from 'capacitor-hidden-webview';

window.createHiddenWebview = async () => {
    await HiddenWebview.create({
        url: 'https://www.google.com',
        injectScript: `
          (function(){
            window.addEventListener('message', e => {
              if(window.AndroidHiddenBridge) AndroidHiddenBridge.postMessage(JSON.stringify(e.data));
              if(window.webkit?.messageHandlers?.hiddenBridge)
                window.webkit.messageHandlers.hiddenBridge.postMessage(e.data);
            });
            window.sendToNative = msg => {
              if(window.AndroidHiddenBridge) AndroidHiddenBridge.postMessage(JSON.stringify(msg));
              if(window.webkit?.messageHandlers?.hiddenBridge)
                window.webkit.messageHandlers.hiddenBridge.postMessage(msg);
            };
          })();
        `,
      });
}
