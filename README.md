# capacitor-hidden-webview

Capacitor plugin to render hidden webview, inject JS code and add message listeners.

## Install

```bash
npm install capacitor-hidden-webview
npx cap sync
```

## API

<docgen-index>

* [`create(...)`](#create)
* [`evaluateJavascript(...)`](#evaluatejavascript)
* [`postMessage(...)`](#postmessage)
* [`destroy()`](#destroy)
* [`addListener('webviewMessage' | 'webviewLoaded' | 'webviewError', ...)`](#addlistenerwebviewmessage--webviewloaded--webviewerror-)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### create(...)

```typescript
create(options: { url: string; injectScript?: string; }) => Promise<void>
```

| Param         | Type                                                 |
| ------------- | ---------------------------------------------------- |
| **`options`** | <code>{ url: string; injectScript?: string; }</code> |

--------------------


### evaluateJavascript(...)

```typescript
evaluateJavascript(options: { js: string; }) => Promise<{ result?: any; }>
```

| Param         | Type                         |
| ------------- | ---------------------------- |
| **`options`** | <code>{ js: string; }</code> |

**Returns:** <code>Promise&lt;{ result?: any; }&gt;</code>

--------------------


### postMessage(...)

```typescript
postMessage(options: { message: any; }) => Promise<void>
```

| Param         | Type                           |
| ------------- | ------------------------------ |
| **`options`** | <code>{ message: any; }</code> |

--------------------


### destroy()

```typescript
destroy() => Promise<void>
```

--------------------


### addListener('webviewMessage' | 'webviewLoaded' | 'webviewError', ...)

```typescript
addListener(eventName: 'webviewMessage' | 'webviewLoaded' | 'webviewError', listenerFunc: (data: { data: any; }) => void) => Promise<PluginListenerHandle>
```

| Param              | Type                                                               |
| ------------------ | ------------------------------------------------------------------ |
| **`eventName`**    | <code>'webviewMessage' \| 'webviewLoaded' \| 'webviewError'</code> |
| **`listenerFunc`** | <code>(data: { data: any; }) =&gt; void</code>                     |

**Returns:** <code>Promise&lt;<a href="#pluginlistenerhandle">PluginListenerHandle</a>&gt;</code>

--------------------


### Interfaces


#### PluginListenerHandle

| Prop         | Type                                      |
| ------------ | ----------------------------------------- |
| **`remove`** | <code>() =&gt; Promise&lt;void&gt;</code> |

</docgen-api>
