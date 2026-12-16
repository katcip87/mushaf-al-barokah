/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-b1bafff1'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "index.html",
    "revision": "e537f919bfa3d7a36d813db7f6d0d720"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/web-CCWo_qd-.js",
    "revision": null
  }, {
    "url": "assets/web-BfZh3Et0.js",
    "revision": null
  }, {
    "url": "assets/index-DMuFzcJ4.css",
    "revision": null
  }, {
    "url": "assets/index-C9Co8shL.js",
    "revision": null
  }, {
    "url": "assets/aistudio/index_1c3599b8.html",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "3056c843c5989b8b23c3c9a85a091b6e"
  }, {
    "url": "assets/app-icon/icon-maskable-512.png",
    "revision": null
  }, {
    "url": "assets/app-icon/icon-512.png",
    "revision": null
  }, {
    "url": "assets/app-icon/icon-192.png",
    "revision": null
  }, {
    "url": "assets/app-icon/favicon-64.png",
    "revision": null
  }, {
    "url": "assets/icons/terjemah.png",
    "revision": null
  }, {
    "url": "assets/icons/mushaf.png",
    "revision": null
  }, {
    "url": "assets/icons/kalender.png",
    "revision": null
  }, {
    "url": "assets/icons/donasi.png",
    "revision": null
  }, {
    "url": "assets/icons/doa-tahlil.png",
    "revision": null
  }, {
    "url": "assets/icons/barzanji.png",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "3056c843c5989b8b23c3c9a85a091b6e"
  }, {
    "url": "assets/app-icon/favicon-64.png",
    "revision": "ff9dd19398c9c999a04bde1afa953258"
  }, {
    "url": "assets/app-icon/icon-192.png",
    "revision": "2f62cdd982a545a2b13430b8289a31ce"
  }, {
    "url": "assets/app-icon/icon-512.png",
    "revision": "3a2c4475a0a578d0b2c1dc8712d3e436"
  }, {
    "url": "assets/app-icon/icon-maskable-512.png",
    "revision": "fa154cd89b86fe3395e54f004993830b"
  }, {
    "url": "manifest.webmanifest",
    "revision": "1762785468be795c027a7beda1bd07ba"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/api\.quran\.com\/.*/i, new workbox.StaleWhileRevalidate({
    "cacheName": "quran-api-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 200,
      maxAgeSeconds: 2592000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/\/assets\/(gallery|aistudio)\/.*/i, new workbox.CacheFirst({
    "cacheName": "albarokah-media-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 60,
      maxAgeSeconds: 2592000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
