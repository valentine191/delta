"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [910],
  {
    901: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "RouterContext", {
          enumerable: !0,
          get: function () {
            return n;
          },
        });
      let n = r(8229)._(r(2115)).default.createContext(null);
    },
    1193: (e, t) => {
      function r(e) {
        var t;
        let { config: r, src: n, width: i, quality: o } = e,
          a =
            o ||
            (null == (t = r.qualities)
              ? void 0
              : t.reduce((e, t) =>
                  Math.abs(t - 75) < Math.abs(e - 75) ? t : e
                )) ||
            75;
        return (
          r.path +
          "?url=" +
          encodeURIComponent(n) +
          "&w=" +
          i +
          "&q=" +
          a +
          (n.startsWith("/_next/static/media/"), "")
        );
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "default", {
          enumerable: !0,
          get: function () {
            return n;
          },
        }),
        (r.__next_img_default = !0);
      let n = r;
    },
    1469: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        !(function (e, t) {
          for (var r in t)
            Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
        })(t, {
          default: function () {
            return s;
          },
          getImageProps: function () {
            return l;
          },
        });
      let n = r(8229),
        i = r(8883),
        o = r(3063),
        a = n._(r(1193));
      function l(e) {
        let { props: t } = (0, i.getImgProps)(e, {
          defaultLoader: a.default,
          imgConf: {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !0,
          },
        });
        for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
        return { props: t };
      }
      let s = o.Image;
    },
    2464: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "AmpStateContext", {
          enumerable: !0,
          get: function () {
            return n;
          },
        });
      let n = r(8229)._(r(2115)).default.createContext({});
    },
    3063: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "Image", {
          enumerable: !0,
          get: function () {
            return v;
          },
        });
      let n = r(8229),
        i = r(6966),
        o = r(5155),
        a = i._(r(2115)),
        l = n._(r(7650)),
        s = n._(r(5564)),
        u = r(8883),
        d = r(5840),
        c = r(6752);
      r(3230);
      let f = r(901),
        p = n._(r(1193)),
        m = r(6654),
        g = {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
          path: "/_next/image",
          loader: "default",
          dangerouslyAllowSVG: !1,
          unoptimized: !0,
        };
      function h(e, t, r, n, i, o, a) {
        let l = null == e ? void 0 : e.src;
        e &&
          e["data-loaded-src"] !== l &&
          ((e["data-loaded-src"] = l),
          ("decode" in e ? e.decode() : Promise.resolve())
            .catch(() => {})
            .then(() => {
              if (e.parentElement && e.isConnected) {
                if (("empty" !== t && i(!0), null == r ? void 0 : r.current)) {
                  let t = new Event("load");
                  Object.defineProperty(t, "target", {
                    writable: !1,
                    value: e,
                  });
                  let n = !1,
                    i = !1;
                  r.current({
                    ...t,
                    nativeEvent: t,
                    currentTarget: e,
                    target: e,
                    isDefaultPrevented: () => n,
                    isPropagationStopped: () => i,
                    persist: () => {},
                    preventDefault: () => {
                      (n = !0), t.preventDefault();
                    },
                    stopPropagation: () => {
                      (i = !0), t.stopPropagation();
                    },
                  });
                }
                (null == n ? void 0 : n.current) && n.current(e);
              }
            }));
      }
      function _(e) {
        return a.use ? { fetchPriority: e } : { fetchpriority: e };
      }
      let b = (0, a.forwardRef)((e, t) => {
        let {
            src: r,
            srcSet: n,
            sizes: i,
            height: l,
            width: s,
            decoding: u,
            className: d,
            style: c,
            fetchPriority: f,
            placeholder: p,
            loading: g,
            unoptimized: b,
            fill: y,
            onLoadRef: v,
            onLoadingCompleteRef: O,
            setBlurComplete: w,
            setShowAltText: S,
            sizesInput: j,
            onLoad: E,
            onError: C,
            ...P
          } = e,
          x = (0, a.useCallback)(
            (e) => {
              e && (C && (e.src = e.src), e.complete && h(e, p, v, O, w, b, j));
            },
            [r, p, v, O, w, C, b, j]
          ),
          R = (0, m.useMergedRef)(t, x);
        return (0, o.jsx)("img", {
          ...P,
          ..._(f),
          loading: g,
          width: s,
          height: l,
          decoding: u,
          "data-nimg": y ? "fill" : "1",
          className: d,
          style: c,
          sizes: i,
          srcSet: n,
          src: r,
          ref: R,
          onLoad: (e) => {
            h(e.currentTarget, p, v, O, w, b, j);
          },
          onError: (e) => {
            S(!0), "empty" !== p && w(!0), C && C(e);
          },
        });
      });
      function y(e) {
        let { isAppRouter: t, imgAttributes: r } = e,
          n = {
            as: "image",
            imageSrcSet: r.srcSet,
            imageSizes: r.sizes,
            crossOrigin: r.crossOrigin,
            referrerPolicy: r.referrerPolicy,
            ..._(r.fetchPriority),
          };
        return t && l.default.preload
          ? (l.default.preload(r.src, n), null)
          : (0, o.jsx)(s.default, {
              children: (0, o.jsx)(
                "link",
                { rel: "preload", href: r.srcSet ? void 0 : r.src, ...n },
                "__nimg-" + r.src + r.srcSet + r.sizes
              ),
            });
      }
      let v = (0, a.forwardRef)((e, t) => {
        let r = (0, a.useContext)(f.RouterContext),
          n = (0, a.useContext)(c.ImageConfigContext),
          i = (0, a.useMemo)(() => {
            var e;
            let t = g || n || d.imageConfigDefault,
              r = [...t.deviceSizes, ...t.imageSizes].sort((e, t) => e - t),
              i = t.deviceSizes.sort((e, t) => e - t),
              o = null == (e = t.qualities) ? void 0 : e.sort((e, t) => e - t);
            return { ...t, allSizes: r, deviceSizes: i, qualities: o };
          }, [n]),
          { onLoad: l, onLoadingComplete: s } = e,
          m = (0, a.useRef)(l);
        (0, a.useEffect)(() => {
          m.current = l;
        }, [l]);
        let h = (0, a.useRef)(s);
        (0, a.useEffect)(() => {
          h.current = s;
        }, [s]);
        let [_, v] = (0, a.useState)(!1),
          [O, w] = (0, a.useState)(!1),
          { props: S, meta: j } = (0, u.getImgProps)(e, {
            defaultLoader: p.default,
            imgConf: i,
            blurComplete: _,
            showAltText: O,
          });
        return (0, o.jsxs)(o.Fragment, {
          children: [
            (0, o.jsx)(b, {
              ...S,
              unoptimized: j.unoptimized,
              placeholder: j.placeholder,
              fill: j.fill,
              onLoadRef: m,
              onLoadingCompleteRef: h,
              setBlurComplete: v,
              setShowAltText: w,
              sizesInput: e.sizes,
              ref: t,
            }),
            j.priority
              ? (0, o.jsx)(y, { isAppRouter: !r, imgAttributes: S })
              : null,
          ],
        });
      });
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    5029: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "default", {
          enumerable: !0,
          get: function () {
            return a;
          },
        });
      let n = r(2115),
        i = n.useLayoutEffect,
        o = n.useEffect;
      function a(e) {
        let { headManager: t, reduceComponentsToState: r } = e;
        function a() {
          if (t && t.mountedInstances) {
            let i = n.Children.toArray(
              Array.from(t.mountedInstances).filter(Boolean)
            );
            t.updateHead(r(i, e));
          }
        }
        return (
          i(() => {
            var r;
            return (
              null == t ||
                null == (r = t.mountedInstances) ||
                r.add(e.children),
              () => {
                var r;
                null == t ||
                  null == (r = t.mountedInstances) ||
                  r.delete(e.children);
              }
            );
          }),
          i(
            () => (
              t && (t._pendingUpdate = a),
              () => {
                t && (t._pendingUpdate = a);
              }
            )
          ),
          o(
            () => (
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null)),
              () => {
                t &&
                  t._pendingUpdate &&
                  (t._pendingUpdate(), (t._pendingUpdate = null));
              }
            )
          ),
          null
        );
      }
    },
    5100: (e, t) => {
      function r(e) {
        let {
            widthInt: t,
            heightInt: r,
            blurWidth: n,
            blurHeight: i,
            blurDataURL: o,
            objectFit: a,
          } = e,
          l = n ? 40 * n : t,
          s = i ? 40 * i : r,
          u = l && s ? "viewBox='0 0 " + l + " " + s + "'" : "";
        return (
          "%3Csvg xmlns='http://www.w3.org/2000/svg' " +
          u +
          "%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='" +
          (u
            ? "none"
            : "contain" === a
            ? "xMidYMid"
            : "cover" === a
            ? "xMidYMid slice"
            : "none") +
          "' style='filter: url(%23b);' href='" +
          o +
          "'/%3E%3C/svg%3E"
        );
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "getImageBlurSvg", {
          enumerable: !0,
          get: function () {
            return r;
          },
        });
    },
    5564: (e, t, r) => {
      var n = r(9509);
      Object.defineProperty(t, "__esModule", { value: !0 }),
        !(function (e, t) {
          for (var r in t)
            Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
        })(t, {
          default: function () {
            return h;
          },
          defaultHead: function () {
            return f;
          },
        });
      let i = r(8229),
        o = r(6966),
        a = r(5155),
        l = o._(r(2115)),
        s = i._(r(5029)),
        u = r(2464),
        d = r(2830),
        c = r(7544);
      function f(e) {
        void 0 === e && (e = !1);
        let t = [(0, a.jsx)("meta", { charSet: "utf-8" }, "charset")];
        return (
          e ||
            t.push(
              (0, a.jsx)(
                "meta",
                { name: "viewport", content: "width=device-width" },
                "viewport"
              )
            ),
          t
        );
      }
      function p(e, t) {
        return "string" == typeof t || "number" == typeof t
          ? e
          : t.type === l.default.Fragment
          ? e.concat(
              l.default.Children.toArray(t.props.children).reduce(
                (e, t) =>
                  "string" == typeof t || "number" == typeof t
                    ? e
                    : e.concat(t),
                []
              )
            )
          : e.concat(t);
      }
      r(3230);
      let m = ["name", "httpEquiv", "charSet", "itemProp"];
      function g(e, t) {
        let { inAmpMode: r } = t;
        return e
          .reduce(p, [])
          .reverse()
          .concat(f(r).reverse())
          .filter(
            (function () {
              let e = new Set(),
                t = new Set(),
                r = new Set(),
                n = {};
              return (i) => {
                let o = !0,
                  a = !1;
                if (
                  i.key &&
                  "number" != typeof i.key &&
                  i.key.indexOf("$") > 0
                ) {
                  a = !0;
                  let t = i.key.slice(i.key.indexOf("$") + 1);
                  e.has(t) ? (o = !1) : e.add(t);
                }
                switch (i.type) {
                  case "title":
                  case "base":
                    t.has(i.type) ? (o = !1) : t.add(i.type);
                    break;
                  case "meta":
                    for (let e = 0, t = m.length; e < t; e++) {
                      let t = m[e];
                      if (i.props.hasOwnProperty(t))
                        if ("charSet" === t) r.has(t) ? (o = !1) : r.add(t);
                        else {
                          let e = i.props[t],
                            r = n[t] || new Set();
                          ("name" !== t || !a) && r.has(e)
                            ? (o = !1)
                            : (r.add(e), (n[t] = r));
                        }
                    }
                }
                return o;
              };
            })()
          )
          .reverse()
          .map((e, t) => {
            let i = e.key || t;
            if (
              n.env.__NEXT_OPTIMIZE_FONTS &&
              !r &&
              "link" === e.type &&
              e.props.href &&
              [
                "https://fonts.googleapis.com/css",
                "https://use.typekit.net/",
              ].some((t) => e.props.href.startsWith(t))
            ) {
              let t = { ...(e.props || {}) };
              return (
                (t["data-href"] = t.href),
                (t.href = void 0),
                (t["data-optimized-fonts"] = !0),
                l.default.cloneElement(e, t)
              );
            }
            return l.default.cloneElement(e, { key: i });
          });
      }
      let h = function (e) {
        let { children: t } = e,
          r = (0, l.useContext)(u.AmpStateContext),
          n = (0, l.useContext)(d.HeadManagerContext);
        return (0, a.jsx)(s.default, {
          reduceComponentsToState: g,
          headManager: n,
          inAmpMode: (0, c.isInAmpMode)(r),
          children: t,
        });
      };
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    5695: (e, t, r) => {
      var n = r(8999);
      r.o(n, "useRouter") &&
        r.d(t, {
          useRouter: function () {
            return n.useRouter;
          },
        }),
        r.o(n, "useSearchParams") &&
          r.d(t, {
            useSearchParams: function () {
              return n.useSearchParams;
            },
          });
    },
    5840: (e, t) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        !(function (e, t) {
          for (var r in t)
            Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
        })(t, {
          VALID_LOADERS: function () {
            return r;
          },
          imageConfigDefault: function () {
            return n;
          },
        });
      let r = ["default", "imgix", "cloudinary", "akamai", "custom"],
        n = {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
          path: "/_next/image",
          loader: "default",
          loaderFile: "",
          domains: [],
          disableStaticImages: !1,
          minimumCacheTTL: 60,
          formats: ["image/webp"],
          dangerouslyAllowSVG: !1,
          contentSecurityPolicy:
            "script-src 'none'; frame-src 'none'; sandbox;",
          contentDispositionType: "attachment",
          localPatterns: void 0,
          remotePatterns: [],
          qualities: void 0,
          unoptimized: !1,
        };
    },
    5853: (e, t, r) => {
      let n;
      r.d(t, { Y: () => E.jsx, FD: () => E.jsxs });
      let i = "bippy-0.3.17",
        o = Object.defineProperty,
        a = Object.prototype.hasOwnProperty,
        l = () => {},
        s = (e) => {
          try {
            Function.prototype.toString.call(e).indexOf("^_^") > -1 &&
              setTimeout(() => {
                throw Error(
                  "React is running in production mode, but dead code elimination has not been applied. Read how to correctly configure React for production: https://reactjs.org/link/perf-use-production-build"
                );
              });
          } catch {}
        },
        u = (e = _()) => "getFiberRoots" in e,
        d = !1,
        c = (e = _()) =>
          !!d ||
          ("function" == typeof e.inject && (n = e.inject.toString()),
          !!n?.includes("(injected)")),
        f = new Set(),
        p = new Set(),
        m = (e) => {
          let t = new Map(),
            r = 0,
            n = {
              checkDCE: s,
              supportsFiber: !0,
              supportsFlight: !0,
              hasUnsupportedRendererAttached: !1,
              renderers: t,
              onCommitFiberRoot: l,
              onCommitFiberUnmount: l,
              onPostCommitFiberRoot: l,
              inject(e) {
                let i = ++r;
                return (
                  t.set(i, e),
                  p.add(e),
                  n._instrumentationIsActive ||
                    ((n._instrumentationIsActive = !0), f.forEach((e) => e())),
                  i
                );
              },
              _instrumentationSource: i,
              _instrumentationIsActive: !1,
            };
          try {
            o(globalThis, "__REACT_DEVTOOLS_GLOBAL_HOOK__", {
              get: () => n,
              set(t) {
                if (t && "object" == typeof t) {
                  let r = n.renderers;
                  (n = t),
                    r.size > 0 &&
                      (r.forEach((e, r) => {
                        p.add(e), t.renderers.set(r, e);
                      }),
                      g(e));
                }
              },
              configurable: !0,
              enumerable: !0,
            });
            let t = window.hasOwnProperty,
              r = !1;
            o(window, "hasOwnProperty", {
              value: function () {
                try {
                  if (!r && "__REACT_DEVTOOLS_GLOBAL_HOOK__" === arguments[0])
                    return (
                      (globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__ = void 0),
                      (r = !0),
                      -0
                    );
                } catch {}
                return t.apply(this, arguments);
              },
              configurable: !0,
              writable: !0,
            });
          } catch {
            g(e);
          }
          return n;
        },
        g = (e) => {
          e && f.add(e);
          try {
            let t = globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (!t) return;
            if (!t._instrumentationSource) {
              if (
                ((t.checkDCE = s),
                (t.supportsFiber = !0),
                (t.supportsFlight = !0),
                (t.hasUnsupportedRendererAttached = !1),
                (t._instrumentationSource = i),
                (t._instrumentationIsActive = !1),
                t.renderers.size)
              ) {
                (t._instrumentationIsActive = !0), f.forEach((e) => e());
                return;
              }
              let e = t.inject;
              c(t) &&
                !u() &&
                ((d = !0),
                t.inject({ scheduleRefresh() {} }) &&
                  (t._instrumentationIsActive = !0)),
                (t.inject = (r) => {
                  let n = e(r);
                  return (
                    p.add(r),
                    (t._instrumentationIsActive = !0),
                    f.forEach((e) => e()),
                    n
                  );
                });
            }
            (t.renderers.size || t._instrumentationIsActive || c()) && e?.();
          } catch {}
        },
        h = () => a.call(globalThis, "__REACT_DEVTOOLS_GLOBAL_HOOK__"),
        _ = (e) =>
          h() ? (g(e), globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__) : m(e),
        b = (e) => {
          let t = e.memoizedProps,
            r = e.alternate?.memoizedProps || {},
            n = e.flags ?? e.effectTag ?? 0;
          switch (e.tag) {
            case 1:
            case 0:
            case 9:
            case 11:
            case 14:
            case 15:
              return (1 & n) == 1;
            default:
              if (!e.alternate) return !0;
              return (
                r !== t ||
                e.alternate.memoizedState !== e.memoizedState ||
                e.alternate.ref !== e.ref
              );
          }
        },
        y = (e) => {
          switch (e.tag) {
            case 18:
            case 6:
            case 7:
            case 23:
            case 22:
              return !0;
            case 3:
              return !1;
            default: {
              let t =
                "object" == typeof e.type && null !== e.type
                  ? e.type.$$typeof
                  : e.type;
              switch ("symbol" == typeof t ? t.toString() : t) {
                case 60111:
                case "Symbol(react.concurrent_mode)":
                case "Symbol(react.async_mode)":
                  return !0;
                default:
                  return !1;
              }
            }
          }
        },
        v = 0,
        O = new WeakMap(),
        w = (e, t = v++) => {
          O.set(e, t);
        },
        S = (e) => {
          let t = O.get(e);
          return (
            !t && e.alternate && (t = O.get(e.alternate)),
            t || w(e, (t = v++)),
            t
          );
        },
        j = (e, t) => {
          (3 !== t.tag && y(t)) || e(t, "unmount");
        };
      new WeakMap(), Error();
      try {
        "undefined" != typeof window &&
          (window.document?.createElement ||
            window.navigator?.product === "ReactNative") &&
          _();
      } catch {}
      var E = r(5155);
    },
    6752: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "ImageConfigContext", {
          enumerable: !0,
          get: function () {
            return o;
          },
        });
      let n = r(8229)._(r(2115)),
        i = r(5840),
        o = n.default.createContext(i.imageConfigDefault);
    },
    6766: (e, t, r) => {
      r.d(t, { default: () => i.a });
      var n = r(1469),
        i = r.n(n);
    },
    7544: (e, t) => {
      function r(e) {
        let {
          ampFirst: t = !1,
          hybrid: r = !1,
          hasQuery: n = !1,
        } = void 0 === e ? {} : e;
        return t || (r && n);
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "isInAmpMode", {
          enumerable: !0,
          get: function () {
            return r;
          },
        });
    },
    8883: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "getImgProps", {
          enumerable: !0,
          get: function () {
            return s;
          },
        }),
        r(3230);
      let n = r(5100),
        i = r(5840),
        o = ["-moz-initial", "fill", "none", "scale-down", void 0];
      function a(e) {
        return void 0 !== e.default;
      }
      function l(e) {
        return void 0 === e
          ? e
          : "number" == typeof e
          ? Number.isFinite(e)
            ? e
            : NaN
          : "string" == typeof e && /^[0-9]+$/.test(e)
          ? parseInt(e, 10)
          : NaN;
      }
      function s(e, t) {
        var r, s;
        let u,
          d,
          c,
          {
            src: f,
            sizes: p,
            unoptimized: m = !1,
            priority: g = !1,
            loading: h,
            className: _,
            quality: b,
            width: y,
            height: v,
            fill: O = !1,
            style: w,
            overrideSrc: S,
            onLoad: j,
            onLoadingComplete: E,
            placeholder: C = "empty",
            blurDataURL: P,
            fetchPriority: x,
            decoding: R = "async",
            layout: A,
            objectFit: z,
            objectPosition: M,
            lazyBoundary: I,
            lazyRoot: T,
            ...L
          } = e,
          { imgConf: k, showAltText: D, blurComplete: F, defaultLoader: N } = t,
          B = k || i.imageConfigDefault;
        if ("allSizes" in B) u = B;
        else {
          let e = [...B.deviceSizes, ...B.imageSizes].sort((e, t) => e - t),
            t = B.deviceSizes.sort((e, t) => e - t),
            n = null == (r = B.qualities) ? void 0 : r.sort((e, t) => e - t);
          u = { ...B, allSizes: e, deviceSizes: t, qualities: n };
        }
        if (void 0 === N)
          throw Object.defineProperty(
            Error(
              "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
            ),
            "__NEXT_ERROR_CODE",
            { value: "E163", enumerable: !1, configurable: !0 }
          );
        let G = L.loader || N;
        delete L.loader, delete L.srcSet;
        let U = "__next_img_default" in G;
        if (U) {
          if ("custom" === u.loader)
            throw Object.defineProperty(
              Error(
                'Image with src "' +
                  f +
                  '" is missing "loader" prop.\nRead more: https://nextjs.org/docs/messages/next-image-missing-loader'
              ),
              "__NEXT_ERROR_CODE",
              { value: "E252", enumerable: !1, configurable: !0 }
            );
        } else {
          let e = G;
          G = (t) => {
            let { config: r, ...n } = t;
            return e(n);
          };
        }
        if (A) {
          "fill" === A && (O = !0);
          let e = {
            intrinsic: { maxWidth: "100%", height: "auto" },
            responsive: { width: "100%", height: "auto" },
          }[A];
          e && (w = { ...w, ...e });
          let t = { responsive: "100vw", fill: "100vw" }[A];
          t && !p && (p = t);
        }
        let V = "",
          H = l(y),
          W = l(v);
        if ((s = f) && "object" == typeof s && (a(s) || void 0 !== s.src)) {
          let e = a(f) ? f.default : f;
          if (!e.src)
            throw Object.defineProperty(
              Error(
                "An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received " +
                  JSON.stringify(e)
              ),
              "__NEXT_ERROR_CODE",
              { value: "E460", enumerable: !1, configurable: !0 }
            );
          if (!e.height || !e.width)
            throw Object.defineProperty(
              Error(
                "An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received " +
                  JSON.stringify(e)
              ),
              "__NEXT_ERROR_CODE",
              { value: "E48", enumerable: !1, configurable: !0 }
            );
          if (
            ((d = e.blurWidth),
            (c = e.blurHeight),
            (P = P || e.blurDataURL),
            (V = e.src),
            !O)
          )
            if (H || W) {
              if (H && !W) {
                let t = H / e.width;
                W = Math.round(e.height * t);
              } else if (!H && W) {
                let t = W / e.height;
                H = Math.round(e.width * t);
              }
            } else (H = e.width), (W = e.height);
        }
        let q = !g && ("lazy" === h || void 0 === h);
        (!(f = "string" == typeof f ? f : V) ||
          f.startsWith("data:") ||
          f.startsWith("blob:")) &&
          ((m = !0), (q = !1)),
          u.unoptimized && (m = !0),
          U &&
            !u.dangerouslyAllowSVG &&
            f.split("?", 1)[0].endsWith(".svg") &&
            (m = !0);
        let K = l(b),
          X = Object.assign(
            O
              ? {
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  objectFit: z,
                  objectPosition: M,
                }
              : {},
            D ? {} : { color: "transparent" },
            w
          ),
          $ =
            F || "empty" === C
              ? null
              : "blur" === C
              ? 'url("data:image/svg+xml;charset=utf-8,' +
                (0, n.getImageBlurSvg)({
                  widthInt: H,
                  heightInt: W,
                  blurWidth: d,
                  blurHeight: c,
                  blurDataURL: P || "",
                  objectFit: X.objectFit,
                }) +
                '")'
              : 'url("' + C + '")',
          Y = o.includes(X.objectFit)
            ? "fill" === X.objectFit
              ? "100% 100%"
              : "cover"
            : X.objectFit,
          J = $
            ? {
                backgroundSize: Y,
                backgroundPosition: X.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: $,
              }
            : {},
          Z = (function (e) {
            let {
              config: t,
              src: r,
              unoptimized: n,
              width: i,
              quality: o,
              sizes: a,
              loader: l,
            } = e;
            if (n) return { src: r, srcSet: void 0, sizes: void 0 };
            let { widths: s, kind: u } = (function (e, t, r) {
                let { deviceSizes: n, allSizes: i } = e;
                if (r) {
                  let e = /(^|\s)(1?\d?\d)vw/g,
                    t = [];
                  for (let n; (n = e.exec(r)); ) t.push(parseInt(n[2]));
                  if (t.length) {
                    let e = 0.01 * Math.min(...t);
                    return {
                      widths: i.filter((t) => t >= n[0] * e),
                      kind: "w",
                    };
                  }
                  return { widths: i, kind: "w" };
                }
                return "number" != typeof t
                  ? { widths: n, kind: "w" }
                  : {
                      widths: [
                        ...new Set(
                          [t, 2 * t].map(
                            (e) => i.find((t) => t >= e) || i[i.length - 1]
                          )
                        ),
                      ],
                      kind: "x",
                    };
              })(t, i, a),
              d = s.length - 1;
            return {
              sizes: a || "w" !== u ? a : "100vw",
              srcSet: s
                .map(
                  (e, n) =>
                    l({ config: t, src: r, quality: o, width: e }) +
                    " " +
                    ("w" === u ? e : n + 1) +
                    u
                )
                .join(", "),
              src: l({ config: t, src: r, quality: o, width: s[d] }),
            };
          })({
            config: u,
            src: f,
            unoptimized: m,
            width: H,
            quality: K,
            sizes: p,
            loader: G,
          });
        return {
          props: {
            ...L,
            loading: q ? "lazy" : h,
            fetchPriority: x,
            width: H,
            height: W,
            decoding: R,
            className: _,
            style: { ...X, ...J },
            sizes: Z.sizes,
            srcSet: Z.srcSet,
            src: S || Z.src,
          },
          meta: { unoptimized: m, priority: g, placeholder: C, fill: O },
        };
      }
    },
  },
]);
