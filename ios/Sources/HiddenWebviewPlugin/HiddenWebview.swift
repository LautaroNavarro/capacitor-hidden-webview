import Foundation
import Capacitor

@objc(HiddenWebviewPlugin)
public class HiddenWebviewPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "HiddenWebviewPlugin"
    public let jsName = "HiddenWebview"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "create", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "evaluateJavascript", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "destroy", returnType: CAPPluginReturnPromise),
    ]

    private let implementation = HiddenWebview()

    @objc func create(_ call: CAPPluginCall) {
        guard let url = call.getString("url") else {
            call.reject("Missing URL")
            return
        }
        let injectScript = call.getString("injectScript")
        implementation.create(urlString: url, injectScript: injectScript, view: bridge?.viewController?.view)
        call.resolve()
    }

    @objc func evaluateJavascript(_ call: CAPPluginCall) {
        guard let js = call.getString("js") else {
            call.reject("Missing JS")
            return
        }
        implementation.evaluateJavascript(js) { result, error in
            if let error = error {
                call.reject(error.localizedDescription)
            } else {
                call.resolve(["result": result ?? NSNull()])
            }
        }
    }

    @objc func destroy(_ call: CAPPluginCall) {
        implementation.destroy()
        call.resolve()
    }

    // Listen for page messages
    override public func load() {
        NotificationCenter.default.addObserver(forName: Notification.Name("HiddenWebviewMessage"),
                                               object: nil,
                                               queue: .main) { [weak self] notification in
            if let data = notification.object {
                self?.notifyListeners("webviewMessage", data: ["data": data])
            }
        }
    }
}
