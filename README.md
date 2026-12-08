# @epubjs-native/core

EPUB reader component for React Native and Expo. It renders books with [epub.js](https://github.com/futurepress/epub.js/) inside a WebView, and exposes a React Native API for navigation, themes, search, annotations, and bookmarks.

This package is based on [`victorsoares96/epubjs-react-native`](https://github.com/victorsoares96/epubjs-react-native) (v1.4.7) and adds:

- **Resume without a flash** — `initialLocation` is applied on the first WebView paint so the book does not briefly open at the start before jumping
- **Opt-in pan page turns** — horizontal pan gestures for page turns, with `swipeNavigates` and `onPanBegin` / `onPanUpdate` / `onPanEnd` so you can drive a custom page-flip UI or keep built-in navigation
- **More robust EPUB loading** — markup/entity repair before parse, safer chapter/href resolution against the spine, and related layout fixes for awkward table markup

## Installation

```sh
npm i @epubjs-native/core
```

```sh
yarn add @epubjs-native/core
```

Peer dependencies (required):

```sh
npm i react-native-webview react-native-gesture-handler
```

You also need a file-system helper for loading local books. Use the existing upstream helpers:

#### Bare React Native

```sh
npm i @epubjs-react-native/file-system react-native-fs
```

#### Expo

```sh
npx expo install @epubjs-react-native/expo-file-system
```

For bare React Native iOS projects, install CocoaPods deps (Expo managed projects do not need this):

```sh
npx pod-install
```

For bare React Native projects, add to `Info.plist`:

```xml
<key>LSSupportsOpeningDocumentsInPlace</key>
<true/>
```

## Quick start

Wrap your app (or the reader screen tree) in `ReaderProvider`. Without it, `useReader` will not work.

```tsx
import * as React from 'react';
import { AppRegistry } from 'react-native';
import { ReaderProvider } from '@epubjs-native/core';
import { name as appName } from './app.json';
import App from './src/App';

export default function Main() {
  return (
    <ReaderProvider>
      <App />
    </ReaderProvider>
  );
}

AppRegistry.registerComponent(appName, () => Main);
```

Then render a book:

```tsx
import * as React from 'react';
import { SafeAreaView } from 'react-native';
import { Reader, useReader } from '@epubjs-native/core';
// import { useFileSystem } from '@epubjs-react-native/file-system'; // Bare React Native
// import { useFileSystem } from '@epubjs-react-native/expo-file-system'; // Expo

export default function App() {
  const { goToLocation } = useReader();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Reader
        src="https://s3.amazonaws.com/moby-dick/OPS/package.opf"
        fileSystem={useFileSystem}
        initialLocation="chapter_001.xhtml"
        // swipeNavigates={false} // keep pan callbacks without built-in goNext/goPrevious
      />
    </SafeAreaView>
  );
}
```

## Key props

| Prop | Type | Description |
| --- | --- | --- |
| `src` | `string` | Book source: `base64`, `.epub`, or `.opf`. Required. |
| `fileSystem` | `function` | Returns a `FileSystem` object. Required. |
| `initialLocation` | `ePubCfi` \| chapter href | Opens the book at this location on first paint (no start-page flash). Optional. |
| `enableSwipe` | `boolean` | Enables pan/swipe gestures. Default `true`. |
| `swipeNavigates` | `boolean` | When `false`, pan still fires `onPan*` callbacks but does not call `goNext` / `goPrevious` (use with a custom page-flip UI). Default `true`. |
| `onPanBegin` / `onPanUpdate` / `onPanEnd` | `function` | Horizontal pan lifecycle for custom page-turn UI. Optional. |
| `width` / `height` | `number` \| `string` | Rendition size. Optional. |
| `defaultTheme` | `object` | Theme object. Optional. |
| `enableSelection` | `boolean` | Text selection. Default `true`. |
| `onReady` | `function` | Called once the book has been displayed. Optional. |
| `onLocationChange` | `function` | Called on page/location change. Optional. |

See `src/types.ts` (`ReaderProps`) for the full prop list, including annotations, bookmarks, search, and layout options (`manager`, `flow`, `spread`, and related).

## Hooks

### `useReader`

Returns book state and control methods. **Must be used inside `ReaderProvider`.**

```tsx
const { changeFontSize, goToLocation, goNext, goPrevious, search, changeTheme } =
  useReader();
```

Useful methods include `changeFontSize`, `changeFontFamily`, `goToLocation`, `goPrevious`, `goNext`, `search`, `changeTheme`, `getCurrentLocation`, `getMeta`, annotation helpers, and bookmark helpers.

Useful state includes `theme`, `currentLocation`, `totalLocations`, `progress`, `isLoading`, `searchResults`, `meta`, `annotations`, `toc`, `bookmarks`, `atStart`, and `atEnd`.

## Examples

- [Example demos](docs/EXAMPLES.md)
- [Expo examples](example-expo/App.tsx)
- [Bare React Native examples](example-bare/App.tsx)

## Credits

Based on [victorsoares96/epubjs-react-native](https://github.com/victorsoares96/epubjs-react-native) (MIT).

## License

MIT
