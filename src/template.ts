import * as webViewJavaScriptFunctions from './utils/webViewInjectFunctions';

export default `
<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EPUB.js</title>
    <script id="jszip"></script>
    <script id="epubjs"></script>

    <style type="text/css">
      body {
        margin: 0;
      }

      #viewer {
        height: 100vh;
        width: 100vw;
        overflow: hidden !important;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      [ref="epubjs-mk-balloon"] {
        background: url("data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPScxLjEnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycgeG1sbnM6eGxpbms9J2h0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsnIHg9JzBweCcgeT0nMHB4JyB2aWV3Qm94PScwIDAgNzUgNzUnPjxnIGZpbGw9JyNCREJEQkQnIGlkPSdidWJibGUnPjxwYXRoIGNsYXNzPSdzdDAnIGQ9J00zNy41LDkuNEMxOS42LDkuNCw1LDIwLjUsNSwzNC4zYzAsNS45LDIuNywxMS4zLDcuMSwxNS42TDkuNiw2NS42bDE5LTcuM2MyLjgsMC42LDUuOCwwLjksOC45LDAuOSBDNTUuNSw1OS4yLDcwLDQ4LjEsNzAsMzQuM0M3MCwyMC41LDU1LjQsOS40LDM3LjUsOS40eicvPjwvZz48L3N2Zz4=") no-repeat;
        width: 20px;
        height: 20px;
        cursor: pointer;
        margin-left: 0;
      }

      [ref="epubjs-mk-heart"] {
        background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAACOUlEQVR4nLWUTWgTURDH14Oe9JiPNqFNujvvzdsm3bdvPxKMFUEPag/iwdaD3j1JDymlCMXiqUeRHvWgFRQUxKPirUU8eFARvCnUj7QXP7DiJtk8easJjRjzIQ784bEz82Pe7MzTtP9tpmnu8UbNpOM4uzvFKF+3GM1BHHIAbwjA7xyY5AaGPuCarZtHmzGcsGM+YevKp2JUrAN4XeW2wSxKMy6wrSkKtbsiJZ96SfnAGZbl8bG6DawhdLwqAK9xYI25XLaufCrmjkjJKQpVF3DLzrDRFtAHXJ9hUNsoxOTH8hn5afGcrBRjkR66w3I/0GoJaPWRO9T63tRGISanmVHzgK1FMBvGmSr/iZeUn5fL8svlRbl5aKQt6bGXjPQ7bKefA5MOIahZOpsuAQmUY3t1pWNSN5WABtwwT2kW4Mki0OqgoMov+YA1rrMTmk3IhCr3hd/5St303EtEV54Yw5xq4y4PcHOFt/etH12xRqQHWFGsn/MFuHAQaPCmGO8b9roQl5OEBpaB862xoZTuc4F+uJDLhv0CF/LZ0DPoe9M097YNNwd2hAMLb9rpnmGrdlr1LrQJO/zH9bMMnBWA4X0n1RV2T6TU6oUc2Pm/vQ0aN/CSAKzfFp0rvWWnI5gNbEnrxWwD59UOL+UzjXc7ftTbYlxezGca0X4Dm+sJ1jQO7LgA/Hoa9eCln5Cv/IQ8i3ogAL+pZdAGMYcQdAGfHSAkmCQkUOc8pXQgWNPUgysAl5XU+Z9gg9gPaBjV+CGbZVoAAAAASUVORK5CYII=") no-repeat;
        width: 20px;
        height: 20px;
        cursor: pointer;
        margin-left: 0;
      }
    </style>
  </head>

  <body oncopy='return false' oncut='return false'>
    <div id="viewer"></div>

    <script>
      let book;
      let rendition;

      const type = window.type;
      const file = window.book;
      const theme = window.theme;
      const initialLocations = window.locations;
      const enableSelection = window.enable_selection;
      const initialLocation = window.initial_location;

      (function () {
  var root = typeof globalThis !== "undefined" ? globalThis : window;
  var named = {"nbsp":"\\u00A0","iexcl":"\\u00A1","cent":"\\u00A2","pound":"\\u00A3","curren":"\\u00A4","yen":"\\u00A5","brvbar":"\\u00A6","sect":"\\u00A7","uml":"\\u00A8","copy":"\\u00A9","ordf":"\\u00AA","laquo":"\\u00AB","not":"\\u00AC","shy":"\\u00AD","reg":"\\u00AE","macr":"\\u00AF","deg":"\\u00B0","plusmn":"\\u00B1","sup2":"\\u00B2","sup3":"\\u00B3","acute":"\\u00B4","micro":"\\u00B5","para":"\\u00B6","middot":"\\u00B7","cedil":"\\u00B8","sup1":"\\u00B9","ordm":"\\u00BA","raquo":"\\u00BB","frac14":"\\u00BC","frac12":"\\u00BD","frac34":"\\u00BE","iquest":"\\u00BF","Agrave":"\\u00C0","Aacute":"\\u00C1","Acirc":"\\u00C2","Atilde":"\\u00C3","Auml":"\\u00C4","Aring":"\\u00C5","AElig":"\\u00C6","Ccedil":"\\u00C7","Egrave":"\\u00C8","Eacute":"\\u00C9","Ecirc":"\\u00CA","Euml":"\\u00CB","Igrave":"\\u00CC","Iacute":"\\u00CD","Icirc":"\\u00CE","Iuml":"\\u00CF","ETH":"\\u00D0","Ntilde":"\\u00D1","Ograve":"\\u00D2","Oacute":"\\u00D3","Ocirc":"\\u00D4","Otilde":"\\u00D5","Ouml":"\\u00D6","times":"\\u00D7","Oslash":"\\u00D8","Ugrave":"\\u00D9","Uacute":"\\u00DA","Ucirc":"\\u00DB","Uuml":"\\u00DC","Yacute":"\\u00DD","THORN":"\\u00DE","szlig":"\\u00DF","agrave":"\\u00E0","aacute":"\\u00E1","acirc":"\\u00E2","atilde":"\\u00E3","auml":"\\u00E4","aring":"\\u00E5","aelig":"\\u00E6","ccedil":"\\u00E7","egrave":"\\u00E8","eacute":"\\u00E9","ecirc":"\\u00EA","euml":"\\u00EB","igrave":"\\u00EC","iacute":"\\u00ED","icirc":"\\u00EE","iuml":"\\u00EF","eth":"\\u00F0","ntilde":"\\u00F1","ograve":"\\u00F2","oacute":"\\u00F3","ocirc":"\\u00F4","otilde":"\\u00F5","ouml":"\\u00F6","divide":"\\u00F7","oslash":"\\u00F8","ugrave":"\\u00F9","uacute":"\\u00FA","ucirc":"\\u00FB","uuml":"\\u00FC","yacute":"\\u00FD","thorn":"\\u00FE","yuml":"\\u00FF","OElig":"\\u0152","oelig":"\\u0153","Scaron":"\\u0160","scaron":"\\u0161","Yuml":"\\u0178","fnof":"\\u0192","circ":"\\u02C6","tilde":"\\u02DC","ensp":"\\u2002","emsp":"\\u2003","thinsp":"\\u2009","zwnj":"\\u200C","zwj":"\\u200D","lrm":"\\u200E","rlm":"\\u200F","ndash":"\\u2013","mdash":"\\u2014","lsquo":"\\u2018","rsquo":"\\u2019","sbquo":"\\u201A","ldquo":"\\u201C","rdquo":"\\u201D","bdquo":"\\u201E","dagger":"\\u2020","Dagger":"\\u2021","bull":"\\u2022","hellip":"\\u2026","permil":"\\u2030","prime":"\\u2032","Prime":"\\u2033","lsaquo":"\\u2039","rsaquo":"\\u203A","euro":"\\u20AC","trade":"\\u2122"};

  function repairXmlEntities(text) {
    if (!text || text.indexOf("&") === -1) return text;
    var parts = text.split(/(<!\\[CDATA\\[[\\s\\S]*?\\]\\]>|<!--[\\s\\S]*?-->)/g);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].slice(0, 9) === "<![CDATA[" || parts[i].slice(0, 4) === "<!--") continue;
      parts[i] = parts[i].replace(/&(?:#(?:x[0-9a-fA-F]+|\\d+)|[A-Za-z][A-Za-z0-9]+);|&/g, function (match) {
        if (match === "&") return "&amp;";
        if (match.charAt(1) === "#") return match;
        var name = match.slice(1, -1);
        if (name === "amp" || name === "lt" || name === "gt" || name === "quot" || name === "apos") return match;
        var ch = named[name];
        return ch ? ch : "&amp;" + name + ";";
      });
    }
    return parts.join("");
  }

  function resolveSpineTarget(target, hrefs) {
    if (!target || !hrefs || !hrefs.length) return target;
    var hash = "";
    var path = target;
    var hashAt = path.indexOf("#");
    if (hashAt !== -1) {
      hash = path.slice(hashAt);
      path = path.slice(0, hashAt);
    }
    var queryAt = path.indexOf("?");
    if (queryAt !== -1) path = path.slice(0, queryAt);
    var scheme = path.indexOf("://");
    if (scheme !== -1) {
      var slash = path.indexOf("/", scheme + 3);
      path = slash === -1 ? "" : path.slice(slash + 1);
    }
    var parts = path.split("/");
    var stack = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (!seg || seg === ".") continue;
      if (seg === "..") { if (stack.length) stack.pop(); continue; }
      stack.push(seg);
    }
    var normalized = stack.join("/");
    var file = stack[stack.length - 1];
    var exact = "";
    var suffix = "";
    var fileHits = [];
    for (var j = 0; j < hrefs.length; j++) {
      var raw = hrefs[j];
      if (!raw) continue;
      var spineHref = raw.split("#")[0].split("?")[0];
      var bare = spineHref;
      try { bare = decodeURIComponent(bare); } catch (err) {}
      bare = bare.replace(/^\\/+/, "");
      if (bare === normalized) exact = spineHref;
      if (normalized.length > bare.length && normalized.slice(-(bare.length + 1)) === "/" + bare) {
        if (!suffix || bare.length > suffix.length) suffix = spineHref;
      }
      if (bare === file || bare.slice(-(file.length + 1)) === "/" + file) fileHits.push(spineHref);
    }
    var chosen = exact || suffix;
    if (!chosen && fileHits.length === 1) chosen = fileHits[0];
    return chosen ? chosen + hash : target;
  }

  root.__epubjsRepairXmlEntities = repairXmlEntities;
  root.__epubjsResolveSpineTarget = resolveSpineTarget;

  if (typeof DOMParser !== "undefined" && !DOMParser.prototype.__epubjsPatched) {
    var parse = DOMParser.prototype.parseFromString;
    DOMParser.prototype.parseFromString = function (text, type) {
      if (typeof text === "string" && type && /xml|html/i.test(type)) {
        try {
          text = repairXmlEntities(text);
        } catch (err) {}
      }
      return parse.call(this, text, type);
    };
    DOMParser.prototype.__epubjsPatched = true;
  }
})();

      if (!file) {
        alert('Failed load book');
      }

      if (type === 'epub' || type === 'opf' || type === 'binary') {
        book = ePub(file);
      } else if (type === 'base64') {
        book = ePub(file, { encoding: "base64" });
      } else {
        alert('Missing file type');
      }

      rendition = book.renderTo("viewer", {
        width: "100%",
        height: "100%",
        manager: "default",
        flow: "auto",
        snap: undefined,
        spread: undefined,
        fullsize: undefined,
        allowPopups: allowPopups,
        allowScriptedContent: allowScriptedContent
      });
     const reactNativeWebview = window.ReactNativeWebView !== undefined && window.ReactNativeWebView!== null ? window.ReactNativeWebView: window;
      reactNativeWebview.postMessage(JSON.stringify({ type: "onStarted" }));

      if (window.__epubjsResolveSpineTarget) {
        var originalDisplay = rendition.display.bind(rendition);
        rendition.display = function (target) {
          if (typeof target === "string" && book.spine && book.spine.spineItems) {
            try {
              var hrefs = [];
              var items = book.spine.spineItems;
              for (var si = 0; si < items.length; si++) {
                if (items[si] && items[si].href) hrefs.push(items[si].href);
              }
              target = window.__epubjsResolveSpineTarget(target, hrefs);
            } catch (err) {}
          }
          return originalDisplay(target);
        };
      }

      function flatten(chapters) {
        return [].concat.apply([], chapters.map((chapter) => [].concat.apply([chapter], flatten(chapter.subitems))));
      }

      function getCfiFromHref(book, href) {
        const [_, id] = href.split('#')
        let section = book.spine.get(href.split('/')[1]) || book.spine.get(href) || book.spine.get(href.split('/').slice(1).join('/'))

        const el = (id ? section.document.getElementById(id) : section.document.body)
        return section.cfiFromElement(el)
      }

      function getChapter(location) {
          try {
            var locationHref = location && location.start && location.start.href ? location.start.href : "";
            if (!locationHref || !book.navigation || !book.navigation.toc) return null;
            var here = locationHref.split("#")[0].split("?")[0];
            var chapters = flatten(book.navigation.toc);
            var hrefs = [];
            var items = book.spine && book.spine.spineItems ? book.spine.spineItems : [];
            for (var i = 0; i < items.length; i++) {
              if (items[i] && items[i].href) hrefs.push(items[i].href);
            }
            for (var j = 0; j < chapters.length; j++) {
              var chapter = chapters[j];
              if (!chapter || !chapter.href) continue;
              var target = window.__epubjsResolveSpineTarget
                ? window.__epubjsResolveSpineTarget(chapter.href, hrefs)
                : chapter.href;
              if (String(target).split("#")[0].split("?")[0] === here) return chapter;
            }
            return null;
          } catch (err) {
            return null;
          }
      };

      const makeRangeCfi = (a, b) => {
        const CFI = new ePub.CFI()
        const start = CFI.parse(a), end = CFI.parse(b)
        const cfi = {
            range: true,
            base: start.base,
            path: {
                steps: [],
                terminal: null
            },
            start: start.path,
            end: end.path
        }
        const len = cfi.start.steps.length
        for (let i = 0; i < len; i++) {
          if (CFI.equalStep(cfi.start.steps[i], cfi.end.steps[i])) {
              if (i == len - 1) {
                  // Last step is equal, check terminals
                  if (cfi.start.terminal === cfi.end.terminal) {
                      // CFI's are equal
                      cfi.path.steps.push(cfi.start.steps[i])
                      // Not a range
                      cfi.range = false
                  }
              } else cfi.path.steps.push(cfi.start.steps[i])
          } else break
        }
        cfi.start.steps = cfi.start.steps.slice(cfi.path.steps.length)
        cfi.end.steps = cfi.end.steps.slice(cfi.path.steps.length)

        return 'epubcfi(' + CFI.segmentString(cfi.base)
            + '!' + CFI.segmentString(cfi.path)
            + ',' + CFI.segmentString(cfi.start)
            + ',' + CFI.segmentString(cfi.end)
            + ')'
      }

      if (!enableSelection) {
        rendition.themes.default({
          'body': {
            '-webkit-touch-callout': 'none', /* iOS Safari */
            '-webkit-user-select': 'none', /* Safari */
            '-khtml-user-select': 'none', /* Konqueror HTML */
            '-moz-user-select': 'none', /* Firefox */
            '-ms-user-select': 'none', /* Internet Explorer/Edge */
            'user-select': 'none'
          }
        });
      }

      book.ready
        .then(function () {
          if (initialLocations) {
            return book.locations.load(initialLocations);
          }

          book.locations.generate(1600).then(function () {
            reactNativeWebview.postMessage(JSON.stringify({
              type: "onLocationsReady",
              epubKey: book.key(),
              locations: book.locations.save(),
              totalLocations: book.locations.total,
              currentLocation: rendition.currentLocation(),
              progress: book.locations.percentageFromCfi(rendition.currentLocation().start.cfi),
            }));
          });
        })
        .then(function () {
          // Prefer saved CFI on first paint — avoids flashing the book start.
          var displayed = initialLocation
            ? rendition.display(initialLocation)
            : rendition.display();

          displayed.then(function () {
            var currentLocation = rendition.currentLocation();

            reactNativeWebview.postMessage(JSON.stringify({
              type: "onReady",
              totalLocations: book.locations.total,
              currentLocation: currentLocation,
              progress: book.locations.percentageFromCfi(currentLocation.start.cfi),
              usedInitialLocation: !!initialLocation,
            }));
          }).catch(function () {
            // Bad/missing CFI — fall back to start, then RN may retry goToLocation.
            rendition.display().then(function () {
              var currentLocation = rendition.currentLocation();
              reactNativeWebview.postMessage(JSON.stringify({
                type: "onReady",
                totalLocations: book.locations.total,
                currentLocation: currentLocation,
                progress: book.locations.percentageFromCfi(currentLocation.start.cfi),
                usedInitialLocation: false,
              }));
            });
          });

          book
          .coverUrl()
          .then(async (url) => {
            var reader = new FileReader();
            reader.onload = (res) => {
              reactNativeWebview.postMessage(
                JSON.stringify({
                  type: "meta",
                  metadata: {
                    cover: reader.result,
                    author: book.package.metadata.creator,
                    title: book.package.metadata.title,
                    description: book.package.metadata.description,
                    language: book.package.metadata.language,
                    publisher: book.package.metadata.publisher,
                    rights: book.package.metadata.rights,
                  },
                })
              );
            };
            reader.readAsDataURL(await fetch(url).then((res) => res.blob()));
          })
          .catch(() => {
            reactNativeWebview.postMessage(
              JSON.stringify({
                type: "meta",
                metadata: {
                  cover: undefined,
                  author: book.package.metadata.creator,
                  title: book.package.metadata.title,
                  description: book.package.metadata.description,
                  language: book.package.metadata.language,
                  publisher: book.package.metadata.publisher,
                  rights: book.package.metadata.rights,
                },
              })
            );
          });

          book.loaded.navigation.then(function (item) {
            reactNativeWebview.postMessage(JSON.stringify({
              type: 'onNavigationLoaded',
              toc: item.toc,
              landmarks: item.landmarks
            }));
          });
        })
        .catch(function (err) {
          reactNativeWebview.postMessage(JSON.stringify({
          type: "onDisplayError",
          reason: reason
        }));
      });

      rendition.on('started', () => {
        rendition.themes.register({ theme: theme });
        rendition.themes.select('theme');
      });

      rendition.on("relocated", function (location) {
        var percent = book.locations.percentageFromCfi(location.start.cfi);
        var percentage = Math.floor(percent * 100);
        var chapter = getChapter(location);

        reactNativeWebview.postMessage(JSON.stringify({
          type: "onLocationChange",
          totalLocations: book.locations.total,
          currentLocation: location,
          progress: percentage,
          currentSection: chapter,
        }));

        if (location.atStart) {
          reactNativeWebview.postMessage(JSON.stringify({
            type: "onBeginning",
          }));
        }

        if (location.atEnd) {
          reactNativeWebview.postMessage(JSON.stringify({
            type: "onFinish",
          }));
        }
      });

      rendition.on("orientationchange", function (orientation) {
        reactNativeWebview.postMessage(JSON.stringify({
          type: 'onOrientationChange',
          orientation: orientation
        }));
      });

      function bindEpubAnnotationTouches() {
        try {
          var views = rendition.views();
          if (!views || !views.forEach) return;
          views.forEach(function (view) {
            ['highlights', 'underlines', 'marks'].forEach(function (key) {
              var group = view[key];
              if (!group) return;
              Object.keys(group).forEach(function (cfi) {
                var item = group[cfi];
                var el = item && item.element;
                if (!el || el.getAttribute('data-rn-touch-bound') === '1') return;
                el.setAttribute('data-rn-touch-bound', '1');
                el.style.pointerEvents = 'auto';
                el.addEventListener('touchend', function (ev) {
                  ev.stopPropagation();
                  if (typeof el.click === 'function') {
                    el.click();
                    return;
                  }
                  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                });
              });
            });
          });
        } catch (error) {}
      }
      window.bindEpubAnnotationTouches = bindEpubAnnotationTouches;

      rendition.on("rendered", function (section) {
        bindEpubAnnotationTouches();
        reactNativeWebview.postMessage(JSON.stringify({
          type: 'onRendered',
          section: section,
          currentSection: book.navigation.get(section.href),
        }));
      });

      rendition.on("layout", function (layout) {
        reactNativeWebview.postMessage(JSON.stringify({
          type: 'onLayout',
          layout: layout,
        }));
      });

      function getSelectionRectInWebView(contents, range) {
        if (!range) return null;

        var rects = range.getClientRects();
        var top = Infinity;
        var left = Infinity;
        var right = -Infinity;
        var bottom = -Infinity;
        var i;
        var rect;

        if (rects && rects.length) {
          for (i = 0; i < rects.length; i++) {
            rect = rects[i];
            if (!rect.width && !rect.height) continue;
            top = Math.min(top, rect.top);
            left = Math.min(left, rect.left);
            right = Math.max(right, rect.right);
            bottom = Math.max(bottom, rect.bottom);
          }
        }

        if (!isFinite(top)) {
          rect = range.getBoundingClientRect();
          if (!rect || (!rect.width && !rect.height)) return null;
          top = rect.top;
          left = rect.left;
          right = rect.right;
          bottom = rect.bottom;
        }

        var offsetX = 0;
        var offsetY = 0;
        try {
          var win = contents && contents.window;
          while (win && win !== window) {
            var frame = win.frameElement;
            if (!frame) break;
            var frameRect = frame.getBoundingClientRect();
            offsetX += frameRect.left;
            offsetY += frameRect.top;
            win = win.parent;
          }
        } catch (error) {}

        return {
          x: left + offsetX,
          y: top + offsetY,
          width: right - left,
          height: bottom - top
        };
      }
      window.getSelectionRectInWebView = getSelectionRectInWebView;

      rendition.on("selected", function (cfiRange, contents) {
        book.getRange(cfiRange).then(function (range) {
          if (range) {
            var sel = contents && contents.window && contents.window.getSelection();
            if (sel && (sel.rangeCount === 0 || sel.isCollapsed)) return;
            var liveRange = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : range;
            reactNativeWebview.postMessage(JSON.stringify({
              type: 'onSelected',
              cfiRange: cfiRange,
              text: range.toString(),
              rect: getSelectionRectInWebView(contents, liveRange)
            }));
          }
        });
      });

      rendition.on("markClicked", function (cfiRange, contents) {
        const annotations = Object.values(rendition.annotations._annotations);
        const annotation = annotations.find(item => item.cfiRange === cfiRange);

        if (annotation) {
          reactNativeWebview.postMessage(JSON.stringify({
            type: 'onPressAnnotation',
            annotation: ${webViewJavaScriptFunctions.mapObjectToAnnotation('annotation')}
          }));
        }
      });

      rendition.on("resized", function (layout) {
        reactNativeWebview.postMessage(JSON.stringify({
          type: 'onResized',
          layout: layout,
        }));
      });
    </script>
  </body>
</html>
`;
