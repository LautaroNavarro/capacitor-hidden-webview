import Foundation
import WebKit

@objc public class HiddenWebview: NSObject, WKScriptMessageHandler {
    var webView: WKWebView?
    let handlerName = "hiddenBridge"

    @objc public func create(urlString: String, injectScript: String?, view: UIView?) {
        guard let url = URL(string: urlString) else { return }

        DispatchQueue.main.async {
            let config = WKWebViewConfiguration()
            let controller = WKUserContentController()
            controller.add(self, name: self.handlerName)

            if let script = injectScript, !script.isEmpty {
                let userScript = WKUserScript(source: script,
                                              injectionTime: .atDocumentStart,
                                              forMainFrameOnly: false)
                controller.addUserScript(userScript)
            }

            config.userContentController = controller

            let wv = WKWebView(frame: CGRect(x: 0, y: -1, width: 1, height: 1),
                               configuration: config)
            wv.isOpaque = false
            wv.alpha = 0.01

            if let parent = view {
                parent.addSubview(wv)
            }

            wv.load(URLRequest(url: url))
            self.webView = wv
        }
    }


    @objc public func evaluateJavascript(_ js: String, completion: ((Any?, Error?) -> Void)? = nil) {
        webView?.evaluateJavaScript(js, completionHandler: completion)
    }

    @objc public func destroy() {
        DispatchQueue.main.async { [weak self] in
            self?.webView?.removeFromSuperview()
            self?.webView = nil
        }
    }

    // Forward messages to the plugin via NotificationCenter or delegate
    public func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        NotificationCenter.default.post(name: Notification.Name("HiddenWebviewMessage"),
                                        object: message.body)
    }
}
