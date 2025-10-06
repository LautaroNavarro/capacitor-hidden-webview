import { HiddenWebview } from 'capacitor-hidden-webview';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    HiddenWebview.echo({ value: inputValue })
}
