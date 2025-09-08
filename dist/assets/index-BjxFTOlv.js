(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) c(s);
  new MutationObserver((s) => {
    for (const d of s)
      if (d.type === "childList")
        for (const y of d.addedNodes)
          y.tagName === "LINK" && y.rel === "modulepreload" && c(y);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(s) {
    const d = {};
    return (
      s.integrity && (d.integrity = s.integrity),
      s.referrerPolicy && (d.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function c(s) {
    if (s.ep) return;
    s.ep = !0;
    const d = o(s);
    fetch(s.href, d);
  }
})();
function nv(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default")
    ? u.default
    : u;
}
var Oc = { exports: {} },
  Au = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Yh;
function uv() {
  if (Yh) return Au;
  Yh = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function o(c, s, d) {
    var y = null;
    if (
      (d !== void 0 && (y = "" + d),
      s.key !== void 0 && (y = "" + s.key),
      "key" in s)
    ) {
      d = {};
      for (var g in s) g !== "key" && (d[g] = s[g]);
    } else d = s;
    return (
      (s = d.ref),
      { $$typeof: u, type: c, key: y, ref: s !== void 0 ? s : null, props: d }
    );
  }
  return ((Au.Fragment = r), (Au.jsx = o), (Au.jsxs = o), Au);
}
var Xh;
function iv() {
  return (Xh || ((Xh = 1), (Oc.exports = uv())), Oc.exports);
}
var k = iv(),
  Cc = { exports: {} },
  bt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gh;
function rv() {
  if (Gh) return bt;
  Gh = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    y = Symbol.for("react.context"),
    g = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    b = Symbol.for("react.lazy"),
    z = Symbol.iterator;
  function O(_) {
    return _ === null || typeof _ != "object"
      ? null
      : ((_ = (z && _[z]) || _["@@iterator"]),
        typeof _ == "function" ? _ : null);
  }
  var L = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Q = Object.assign,
    Z = {};
  function V(_, Y, P) {
    ((this.props = _),
      (this.context = Y),
      (this.refs = Z),
      (this.updater = P || L));
  }
  ((V.prototype.isReactComponent = {}),
    (V.prototype.setState = function (_, Y) {
      if (typeof _ != "object" && typeof _ != "function" && _ != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, _, Y, "setState");
    }),
    (V.prototype.forceUpdate = function (_) {
      this.updater.enqueueForceUpdate(this, _, "forceUpdate");
    }));
  function H() {}
  H.prototype = V.prototype;
  function K(_, Y, P) {
    ((this.props = _),
      (this.context = Y),
      (this.refs = Z),
      (this.updater = P || L));
  }
  var q = (K.prototype = new H());
  ((q.constructor = K), Q(q, V.prototype), (q.isPureReactComponent = !0));
  var I = Array.isArray,
    F = { H: null, A: null, T: null, S: null, V: null },
    A = Object.prototype.hasOwnProperty;
  function tt(_, Y, P, W, rt, Mt) {
    return (
      (P = Mt.ref),
      { $$typeof: u, type: _, key: Y, ref: P !== void 0 ? P : null, props: Mt }
    );
  }
  function lt(_, Y) {
    return tt(_.type, Y, void 0, void 0, void 0, _.props);
  }
  function st(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === u;
  }
  function Ut(_) {
    var Y = { "=": "=0", ":": "=2" };
    return (
      "$" +
      _.replace(/[=:]/g, function (P) {
        return Y[P];
      })
    );
  }
  var Ht = /\/+/g;
  function wt(_, Y) {
    return typeof _ == "object" && _ !== null && _.key != null
      ? Ut("" + _.key)
      : Y.toString(36);
  }
  function Et() {}
  function Ct(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (
          (typeof _.status == "string"
            ? _.then(Et, Et)
            : ((_.status = "pending"),
              _.then(
                function (Y) {
                  _.status === "pending" &&
                    ((_.status = "fulfilled"), (_.value = Y));
                },
                function (Y) {
                  _.status === "pending" &&
                    ((_.status = "rejected"), (_.reason = Y));
                },
              )),
          _.status)
        ) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function Nt(_, Y, P, W, rt) {
    var Mt = typeof _;
    (Mt === "undefined" || Mt === "boolean") && (_ = null);
    var yt = !1;
    if (_ === null) yt = !0;
    else
      switch (Mt) {
        case "bigint":
        case "string":
        case "number":
          yt = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case u:
            case r:
              yt = !0;
              break;
            case b:
              return ((yt = _._init), Nt(yt(_._payload), Y, P, W, rt));
          }
      }
    if (yt)
      return (
        (rt = rt(_)),
        (yt = W === "" ? "." + wt(_, 0) : W),
        I(rt)
          ? ((P = ""),
            yt != null && (P = yt.replace(Ht, "$&/") + "/"),
            Nt(rt, Y, P, "", function (oa) {
              return oa;
            }))
          : rt != null &&
            (st(rt) &&
              (rt = lt(
                rt,
                P +
                  (rt.key == null || (_ && _.key === rt.key)
                    ? ""
                    : ("" + rt.key).replace(Ht, "$&/") + "/") +
                  yt,
              )),
            Y.push(rt)),
        1
      );
    yt = 0;
    var Te = W === "" ? "." : W + ":";
    if (I(_))
      for (var Jt = 0; Jt < _.length; Jt++)
        ((W = _[Jt]), (Mt = Te + wt(W, Jt)), (yt += Nt(W, Y, P, Mt, rt)));
    else if (((Jt = O(_)), typeof Jt == "function"))
      for (_ = Jt.call(_), Jt = 0; !(W = _.next()).done; )
        ((W = W.value), (Mt = Te + wt(W, Jt++)), (yt += Nt(W, Y, P, Mt, rt)));
    else if (Mt === "object") {
      if (typeof _.then == "function") return Nt(Ct(_), Y, P, W, rt);
      throw (
        (Y = String(_)),
        Error(
          "Objects are not valid as a React child (found: " +
            (Y === "[object Object]"
              ? "object with keys {" + Object.keys(_).join(", ") + "}"
              : Y) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return yt;
  }
  function C(_, Y, P) {
    if (_ == null) return _;
    var W = [],
      rt = 0;
    return (
      Nt(_, W, "", "", function (Mt) {
        return Y.call(P, Mt, rt++);
      }),
      W
    );
  }
  function $(_) {
    if (_._status === -1) {
      var Y = _._result;
      ((Y = Y()),
        Y.then(
          function (P) {
            (_._status === 0 || _._status === -1) &&
              ((_._status = 1), (_._result = P));
          },
          function (P) {
            (_._status === 0 || _._status === -1) &&
              ((_._status = 2), (_._result = P));
          },
        ),
        _._status === -1 && ((_._status = 0), (_._result = Y)));
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var et =
    typeof reportError == "function"
      ? reportError
      : function (_) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var Y = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof _ == "object" &&
                _ !== null &&
                typeof _.message == "string"
                  ? String(_.message)
                  : String(_),
              error: _,
            });
            if (!window.dispatchEvent(Y)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", _);
            return;
          }
          console.error(_);
        };
  function St() {}
  return (
    (bt.Children = {
      map: C,
      forEach: function (_, Y, P) {
        C(
          _,
          function () {
            Y.apply(this, arguments);
          },
          P,
        );
      },
      count: function (_) {
        var Y = 0;
        return (
          C(_, function () {
            Y++;
          }),
          Y
        );
      },
      toArray: function (_) {
        return (
          C(_, function (Y) {
            return Y;
          }) || []
        );
      },
      only: function (_) {
        if (!st(_))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return _;
      },
    }),
    (bt.Component = V),
    (bt.Fragment = o),
    (bt.Profiler = s),
    (bt.PureComponent = K),
    (bt.StrictMode = c),
    (bt.Suspense = v),
    (bt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F),
    (bt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (_) {
        return F.H.useMemoCache(_);
      },
    }),
    (bt.cache = function (_) {
      return function () {
        return _.apply(null, arguments);
      };
    }),
    (bt.cloneElement = function (_, Y, P) {
      if (_ == null)
        throw Error(
          "The argument must be a React element, but you passed " + _ + ".",
        );
      var W = Q({}, _.props),
        rt = _.key,
        Mt = void 0;
      if (Y != null)
        for (yt in (Y.ref !== void 0 && (Mt = void 0),
        Y.key !== void 0 && (rt = "" + Y.key),
        Y))
          !A.call(Y, yt) ||
            yt === "key" ||
            yt === "__self" ||
            yt === "__source" ||
            (yt === "ref" && Y.ref === void 0) ||
            (W[yt] = Y[yt]);
      var yt = arguments.length - 2;
      if (yt === 1) W.children = P;
      else if (1 < yt) {
        for (var Te = Array(yt), Jt = 0; Jt < yt; Jt++)
          Te[Jt] = arguments[Jt + 2];
        W.children = Te;
      }
      return tt(_.type, rt, void 0, void 0, Mt, W);
    }),
    (bt.createContext = function (_) {
      return (
        (_ = {
          $$typeof: y,
          _currentValue: _,
          _currentValue2: _,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (_.Provider = _),
        (_.Consumer = { $$typeof: d, _context: _ }),
        _
      );
    }),
    (bt.createElement = function (_, Y, P) {
      var W,
        rt = {},
        Mt = null;
      if (Y != null)
        for (W in (Y.key !== void 0 && (Mt = "" + Y.key), Y))
          A.call(Y, W) &&
            W !== "key" &&
            W !== "__self" &&
            W !== "__source" &&
            (rt[W] = Y[W]);
      var yt = arguments.length - 2;
      if (yt === 1) rt.children = P;
      else if (1 < yt) {
        for (var Te = Array(yt), Jt = 0; Jt < yt; Jt++)
          Te[Jt] = arguments[Jt + 2];
        rt.children = Te;
      }
      if (_ && _.defaultProps)
        for (W in ((yt = _.defaultProps), yt))
          rt[W] === void 0 && (rt[W] = yt[W]);
      return tt(_, Mt, void 0, void 0, null, rt);
    }),
    (bt.createRef = function () {
      return { current: null };
    }),
    (bt.forwardRef = function (_) {
      return { $$typeof: g, render: _ };
    }),
    (bt.isValidElement = st),
    (bt.lazy = function (_) {
      return { $$typeof: b, _payload: { _status: -1, _result: _ }, _init: $ };
    }),
    (bt.memo = function (_, Y) {
      return { $$typeof: m, type: _, compare: Y === void 0 ? null : Y };
    }),
    (bt.startTransition = function (_) {
      var Y = F.T,
        P = {};
      F.T = P;
      try {
        var W = _(),
          rt = F.S;
        (rt !== null && rt(P, W),
          typeof W == "object" &&
            W !== null &&
            typeof W.then == "function" &&
            W.then(St, et));
      } catch (Mt) {
        et(Mt);
      } finally {
        F.T = Y;
      }
    }),
    (bt.unstable_useCacheRefresh = function () {
      return F.H.useCacheRefresh();
    }),
    (bt.use = function (_) {
      return F.H.use(_);
    }),
    (bt.useActionState = function (_, Y, P) {
      return F.H.useActionState(_, Y, P);
    }),
    (bt.useCallback = function (_, Y) {
      return F.H.useCallback(_, Y);
    }),
    (bt.useContext = function (_) {
      return F.H.useContext(_);
    }),
    (bt.useDebugValue = function () {}),
    (bt.useDeferredValue = function (_, Y) {
      return F.H.useDeferredValue(_, Y);
    }),
    (bt.useEffect = function (_, Y, P) {
      var W = F.H;
      if (typeof P == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React.",
        );
      return W.useEffect(_, Y);
    }),
    (bt.useId = function () {
      return F.H.useId();
    }),
    (bt.useImperativeHandle = function (_, Y, P) {
      return F.H.useImperativeHandle(_, Y, P);
    }),
    (bt.useInsertionEffect = function (_, Y) {
      return F.H.useInsertionEffect(_, Y);
    }),
    (bt.useLayoutEffect = function (_, Y) {
      return F.H.useLayoutEffect(_, Y);
    }),
    (bt.useMemo = function (_, Y) {
      return F.H.useMemo(_, Y);
    }),
    (bt.useOptimistic = function (_, Y) {
      return F.H.useOptimistic(_, Y);
    }),
    (bt.useReducer = function (_, Y, P) {
      return F.H.useReducer(_, Y, P);
    }),
    (bt.useRef = function (_) {
      return F.H.useRef(_);
    }),
    (bt.useState = function (_) {
      return F.H.useState(_);
    }),
    (bt.useSyncExternalStore = function (_, Y, P) {
      return F.H.useSyncExternalStore(_, Y, P);
    }),
    (bt.useTransition = function () {
      return F.H.useTransition();
    }),
    (bt.version = "19.1.1"),
    bt
  );
}
var Qh;
function Wc() {
  return (Qh || ((Qh = 1), (Cc.exports = rv())), Cc.exports);
}
var x = Wc();
const $t = nv(x);
var Uc = { exports: {} },
  zu = {},
  wc = { exports: {} },
  Nc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Vh;
function ov() {
  return (
    Vh ||
      ((Vh = 1),
      (function (u) {
        function r(C, $) {
          var et = C.length;
          C.push($);
          t: for (; 0 < et; ) {
            var St = (et - 1) >>> 1,
              _ = C[St];
            if (0 < s(_, $)) ((C[St] = $), (C[et] = _), (et = St));
            else break t;
          }
        }
        function o(C) {
          return C.length === 0 ? null : C[0];
        }
        function c(C) {
          if (C.length === 0) return null;
          var $ = C[0],
            et = C.pop();
          if (et !== $) {
            C[0] = et;
            t: for (var St = 0, _ = C.length, Y = _ >>> 1; St < Y; ) {
              var P = 2 * (St + 1) - 1,
                W = C[P],
                rt = P + 1,
                Mt = C[rt];
              if (0 > s(W, et))
                rt < _ && 0 > s(Mt, W)
                  ? ((C[St] = Mt), (C[rt] = et), (St = rt))
                  : ((C[St] = W), (C[P] = et), (St = P));
              else if (rt < _ && 0 > s(Mt, et))
                ((C[St] = Mt), (C[rt] = et), (St = rt));
              else break t;
            }
          }
          return $;
        }
        function s(C, $) {
          var et = C.sortIndex - $.sortIndex;
          return et !== 0 ? et : C.id - $.id;
        }
        if (
          ((u.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          u.unstable_now = function () {
            return d.now();
          };
        } else {
          var y = Date,
            g = y.now();
          u.unstable_now = function () {
            return y.now() - g;
          };
        }
        var v = [],
          m = [],
          b = 1,
          z = null,
          O = 3,
          L = !1,
          Q = !1,
          Z = !1,
          V = !1,
          H = typeof setTimeout == "function" ? setTimeout : null,
          K = typeof clearTimeout == "function" ? clearTimeout : null,
          q = typeof setImmediate < "u" ? setImmediate : null;
        function I(C) {
          for (var $ = o(m); $ !== null; ) {
            if ($.callback === null) c(m);
            else if ($.startTime <= C)
              (c(m), ($.sortIndex = $.expirationTime), r(v, $));
            else break;
            $ = o(m);
          }
        }
        function F(C) {
          if (((Z = !1), I(C), !Q))
            if (o(v) !== null) ((Q = !0), A || ((A = !0), wt()));
            else {
              var $ = o(m);
              $ !== null && Nt(F, $.startTime - C);
            }
        }
        var A = !1,
          tt = -1,
          lt = 5,
          st = -1;
        function Ut() {
          return V ? !0 : !(u.unstable_now() - st < lt);
        }
        function Ht() {
          if (((V = !1), A)) {
            var C = u.unstable_now();
            st = C;
            var $ = !0;
            try {
              t: {
                ((Q = !1), Z && ((Z = !1), K(tt), (tt = -1)), (L = !0));
                var et = O;
                try {
                  e: {
                    for (
                      I(C), z = o(v);
                      z !== null && !(z.expirationTime > C && Ut());

                    ) {
                      var St = z.callback;
                      if (typeof St == "function") {
                        ((z.callback = null), (O = z.priorityLevel));
                        var _ = St(z.expirationTime <= C);
                        if (((C = u.unstable_now()), typeof _ == "function")) {
                          ((z.callback = _), I(C), ($ = !0));
                          break e;
                        }
                        (z === o(v) && c(v), I(C));
                      } else c(v);
                      z = o(v);
                    }
                    if (z !== null) $ = !0;
                    else {
                      var Y = o(m);
                      (Y !== null && Nt(F, Y.startTime - C), ($ = !1));
                    }
                  }
                  break t;
                } finally {
                  ((z = null), (O = et), (L = !1));
                }
                $ = void 0;
              }
            } finally {
              $ ? wt() : (A = !1);
            }
          }
        }
        var wt;
        if (typeof q == "function")
          wt = function () {
            q(Ht);
          };
        else if (typeof MessageChannel < "u") {
          var Et = new MessageChannel(),
            Ct = Et.port2;
          ((Et.port1.onmessage = Ht),
            (wt = function () {
              Ct.postMessage(null);
            }));
        } else
          wt = function () {
            H(Ht, 0);
          };
        function Nt(C, $) {
          tt = H(function () {
            C(u.unstable_now());
          }, $);
        }
        ((u.unstable_IdlePriority = 5),
          (u.unstable_ImmediatePriority = 1),
          (u.unstable_LowPriority = 4),
          (u.unstable_NormalPriority = 3),
          (u.unstable_Profiling = null),
          (u.unstable_UserBlockingPriority = 2),
          (u.unstable_cancelCallback = function (C) {
            C.callback = null;
          }),
          (u.unstable_forceFrameRate = function (C) {
            0 > C || 125 < C
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (lt = 0 < C ? Math.floor(1e3 / C) : 5);
          }),
          (u.unstable_getCurrentPriorityLevel = function () {
            return O;
          }),
          (u.unstable_next = function (C) {
            switch (O) {
              case 1:
              case 2:
              case 3:
                var $ = 3;
                break;
              default:
                $ = O;
            }
            var et = O;
            O = $;
            try {
              return C();
            } finally {
              O = et;
            }
          }),
          (u.unstable_requestPaint = function () {
            V = !0;
          }),
          (u.unstable_runWithPriority = function (C, $) {
            switch (C) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                C = 3;
            }
            var et = O;
            O = C;
            try {
              return $();
            } finally {
              O = et;
            }
          }),
          (u.unstable_scheduleCallback = function (C, $, et) {
            var St = u.unstable_now();
            switch (
              (typeof et == "object" && et !== null
                ? ((et = et.delay),
                  (et = typeof et == "number" && 0 < et ? St + et : St))
                : (et = St),
              C)
            ) {
              case 1:
                var _ = -1;
                break;
              case 2:
                _ = 250;
                break;
              case 5:
                _ = 1073741823;
                break;
              case 4:
                _ = 1e4;
                break;
              default:
                _ = 5e3;
            }
            return (
              (_ = et + _),
              (C = {
                id: b++,
                callback: $,
                priorityLevel: C,
                startTime: et,
                expirationTime: _,
                sortIndex: -1,
              }),
              et > St
                ? ((C.sortIndex = et),
                  r(m, C),
                  o(v) === null &&
                    C === o(m) &&
                    (Z ? (K(tt), (tt = -1)) : (Z = !0), Nt(F, et - St)))
                : ((C.sortIndex = _),
                  r(v, C),
                  Q || L || ((Q = !0), A || ((A = !0), wt()))),
              C
            );
          }),
          (u.unstable_shouldYield = Ut),
          (u.unstable_wrapCallback = function (C) {
            var $ = O;
            return function () {
              var et = O;
              O = $;
              try {
                return C.apply(this, arguments);
              } finally {
                O = et;
              }
            };
          }));
      })(Nc)),
    Nc
  );
}
var Zh;
function cv() {
  return (Zh || ((Zh = 1), (wc.exports = ov())), wc.exports);
}
var Lc = { exports: {} },
  Se = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Kh;
function fv() {
  if (Kh) return Se;
  Kh = 1;
  var u = Wc();
  function r(v) {
    var m = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        m += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return (
      "Minified React error #" +
      v +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o() {}
  var c = {
      d: {
        f: o,
        r: function () {
          throw Error(r(522));
        },
        D: o,
        C: o,
        L: o,
        m: o,
        X: o,
        S: o,
        M: o,
      },
      p: 0,
      findDOMNode: null,
    },
    s = Symbol.for("react.portal");
  function d(v, m, b) {
    var z =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: z == null ? null : "" + z,
      children: v,
      containerInfo: m,
      implementation: b,
    };
  }
  var y = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(v, m) {
    if (v === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (Se.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c),
    (Se.createPortal = function (v, m) {
      var b =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(r(299));
      return d(v, m, null, b);
    }),
    (Se.flushSync = function (v) {
      var m = y.T,
        b = c.p;
      try {
        if (((y.T = null), (c.p = 2), v)) return v();
      } finally {
        ((y.T = m), (c.p = b), c.d.f());
      }
    }),
    (Se.preconnect = function (v, m) {
      typeof v == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        c.d.C(v, m));
    }),
    (Se.prefetchDNS = function (v) {
      typeof v == "string" && c.d.D(v);
    }),
    (Se.preinit = function (v, m) {
      if (typeof v == "string" && m && typeof m.as == "string") {
        var b = m.as,
          z = g(b, m.crossOrigin),
          O = typeof m.integrity == "string" ? m.integrity : void 0,
          L = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        b === "style"
          ? c.d.S(v, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: z,
              integrity: O,
              fetchPriority: L,
            })
          : b === "script" &&
            c.d.X(v, {
              crossOrigin: z,
              integrity: O,
              fetchPriority: L,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (Se.preinitModule = function (v, m) {
      if (typeof v == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var b = g(m.as, m.crossOrigin);
            c.d.M(v, {
              crossOrigin: b,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && c.d.M(v);
    }),
    (Se.preload = function (v, m) {
      if (
        typeof v == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var b = m.as,
          z = g(b, m.crossOrigin);
        c.d.L(v, b, {
          crossOrigin: z,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (Se.preloadModule = function (v, m) {
      if (typeof v == "string")
        if (m) {
          var b = g(m.as, m.crossOrigin);
          c.d.m(v, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: b,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else c.d.m(v);
    }),
    (Se.requestFormReset = function (v) {
      c.d.r(v);
    }),
    (Se.unstable_batchedUpdates = function (v, m) {
      return v(m);
    }),
    (Se.useFormState = function (v, m, b) {
      return y.H.useFormState(v, m, b);
    }),
    (Se.useFormStatus = function () {
      return y.H.useHostTransitionStatus();
    }),
    (Se.version = "19.1.1"),
    Se
  );
}
var Jh;
function _m() {
  if (Jh) return Lc.exports;
  Jh = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (Lc.exports = fv()), Lc.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var kh;
function sv() {
  if (kh) return zu;
  kh = 1;
  var u = cv(),
    r = Wc(),
    o = _m();
  function c(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    var e = t,
      a = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (a = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? a : null;
  }
  function y(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (d(t) !== t) throw Error(c(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(c(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var n = a.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (((l = n.return), l !== null)) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === a) return (g(n), t);
          if (i === l) return (g(n), e);
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (a.return !== l.return) ((a = n), (l = i));
      else {
        for (var f = !1, h = n.child; h; ) {
          if (h === a) {
            ((f = !0), (a = n), (l = i));
            break;
          }
          if (h === l) {
            ((f = !0), (l = n), (a = i));
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = i.child; h; ) {
            if (h === a) {
              ((f = !0), (a = i), (l = n));
              break;
            }
            if (h === l) {
              ((f = !0), (l = i), (a = n));
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(c(189));
        }
      }
      if (a.alternate !== l) throw Error(c(190));
    }
    if (a.tag !== 3) throw Error(c(188));
    return a.stateNode.current === a ? t : e;
  }
  function m(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = m(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var b = Object.assign,
    z = Symbol.for("react.element"),
    O = Symbol.for("react.transitional.element"),
    L = Symbol.for("react.portal"),
    Q = Symbol.for("react.fragment"),
    Z = Symbol.for("react.strict_mode"),
    V = Symbol.for("react.profiler"),
    H = Symbol.for("react.provider"),
    K = Symbol.for("react.consumer"),
    q = Symbol.for("react.context"),
    I = Symbol.for("react.forward_ref"),
    F = Symbol.for("react.suspense"),
    A = Symbol.for("react.suspense_list"),
    tt = Symbol.for("react.memo"),
    lt = Symbol.for("react.lazy"),
    st = Symbol.for("react.activity"),
    Ut = Symbol.for("react.memo_cache_sentinel"),
    Ht = Symbol.iterator;
  function wt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (Ht && t[Ht]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Et = Symbol.for("react.client.reference");
  function Ct(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Et ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Q:
        return "Fragment";
      case V:
        return "Profiler";
      case Z:
        return "StrictMode";
      case F:
        return "Suspense";
      case A:
        return "SuspenseList";
      case st:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case L:
          return "Portal";
        case q:
          return (t.displayName || "Context") + ".Provider";
        case K:
          return (t._context.displayName || "Context") + ".Consumer";
        case I:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case tt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Ct(t.type) || "Memo"
          );
        case lt:
          ((e = t._payload), (t = t._init));
          try {
            return Ct(t(e));
          } catch {}
      }
    return null;
  }
  var Nt = Array.isArray,
    C = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    $ = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    et = { pending: !1, data: null, method: null, action: null },
    St = [],
    _ = -1;
  function Y(t) {
    return { current: t };
  }
  function P(t) {
    0 > _ || ((t.current = St[_]), (St[_] = null), _--);
  }
  function W(t, e) {
    (_++, (St[_] = t.current), (t.current = e));
  }
  var rt = Y(null),
    Mt = Y(null),
    yt = Y(null),
    Te = Y(null);
  function Jt(t, e) {
    switch ((W(yt, e), W(Mt, t), W(rt, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? mh(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = mh(e)), (t = yh(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (P(rt), W(rt, t));
  }
  function oa() {
    (P(rt), P(Mt), P(yt));
  }
  function ie(t) {
    t.memoizedState !== null && W(Te, t);
    var e = rt.current,
      a = yh(e, t.type);
    e !== a && (W(Mt, t), W(rt, a));
  }
  function ea(t) {
    (Mt.current === t && (P(rt), P(Mt)),
      Te.current === t && (P(Te), (Eu._currentValue = et)));
  }
  var Ql = Object.prototype.hasOwnProperty,
    Un = u.unstable_scheduleCallback,
    aa = u.unstable_cancelCallback,
    Tr = u.unstable_shouldYield,
    Er = u.unstable_requestPaint,
    Ue = u.unstable_now,
    Rr = u.unstable_getCurrentPriorityLevel,
    Zu = u.unstable_ImmediatePriority,
    Ku = u.unstable_UserBlockingPriority,
    Vl = u.unstable_NormalPriority,
    ba = u.unstable_LowPriority,
    qa = u.unstable_IdlePriority,
    Ju = u.log,
    wn = u.unstable_setDisableYieldValue,
    Me = null,
    Wt = null;
  function la(t) {
    if (
      (typeof Ju == "function" && wn(t),
      Wt && typeof Wt.setStrictMode == "function")
    )
      try {
        Wt.setStrictMode(Me, t);
      } catch {}
  }
  var ve = Math.clz32 ? Math.clz32 : ku,
    xr = Math.log,
    ca = Math.LN2;
  function ku(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((xr(t) / ca) | 0)) | 0);
  }
  var ml = 256,
    yl = 4194304;
  function _a(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function vl(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var n = 0,
      i = t.suspendedLanes,
      f = t.pingedLanes;
    t = t.warmLanes;
    var h = l & 134217727;
    return (
      h !== 0
        ? ((l = h & ~i),
          l !== 0
            ? (n = _a(l))
            : ((f &= h),
              f !== 0
                ? (n = _a(f))
                : a || ((a = h & ~t), a !== 0 && (n = _a(a)))))
        : ((h = l & ~i),
          h !== 0
            ? (n = _a(h))
            : f !== 0
              ? (n = _a(f))
              : a || ((a = l & ~t), a !== 0 && (n = _a(a)))),
      n === 0
        ? 0
        : e !== 0 &&
            e !== n &&
            (e & i) === 0 &&
            ((i = n & -n),
            (a = e & -e),
            i >= a || (i === 32 && (a & 4194048) !== 0))
          ? e
          : n
    );
  }
  function fa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function $u(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Zl() {
    var t = ml;
    return ((ml <<= 1), (ml & 4194048) === 0 && (ml = 256), t);
  }
  function Fu() {
    var t = yl;
    return ((yl <<= 1), (yl & 62914560) === 0 && (yl = 4194304), t);
  }
  function Kl(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function gl(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Wu(t, e, a, l, n, i) {
    var f = t.pendingLanes;
    ((t.pendingLanes = a),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= a),
      (t.entangledLanes &= a),
      (t.errorRecoveryDisabledLanes &= a),
      (t.shellSuspendCounter = 0));
    var h = t.entanglements,
      p = t.expirationTimes,
      D = t.hiddenUpdates;
    for (a = f & ~a; 0 < a; ) {
      var B = 31 - ve(a),
        X = 1 << B;
      ((h[B] = 0), (p[B] = -1));
      var U = D[B];
      if (U !== null)
        for (D[B] = null, B = 0; B < U.length; B++) {
          var w = U[B];
          w !== null && (w.lane &= -536870913);
        }
      a &= ~X;
    }
    (l !== 0 && pl(t, l, 0),
      i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(f & ~e)));
  }
  function pl(t, e, a) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var l = 31 - ve(e);
    ((t.entangledLanes |= e),
      (t.entanglements[l] = t.entanglements[l] | 1073741824 | (a & 4194090)));
  }
  function bl(t, e) {
    var a = (t.entangledLanes |= e);
    for (t = t.entanglements; a; ) {
      var l = 31 - ve(a),
        n = 1 << l;
      ((n & e) | (t[l] & e) && (t[l] |= e), (a &= ~n));
    }
  }
  function Nn(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Ln(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function S() {
    var t = $.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Nh(t.type));
  }
  function R(t, e) {
    var a = $.p;
    try {
      return (($.p = t), e());
    } finally {
      $.p = a;
    }
  }
  var N = Math.random().toString(36).slice(2),
    G = "__reactFiber$" + N,
    J = "__reactProps$" + N,
    nt = "__reactContainer$" + N,
    ot = "__reactEvents$" + N,
    ut = "__reactListeners$" + N,
    dt = "__reactHandles$" + N,
    ht = "__reactResources$" + N,
    it = "__reactMarker$" + N;
  function ct(t) {
    (delete t[G], delete t[J], delete t[ot], delete t[ut], delete t[dt]);
  }
  function _t(t) {
    var e = t[G];
    if (e) return e;
    for (var a = t.parentNode; a; ) {
      if ((e = a[nt] || a[G])) {
        if (
          ((a = e.alternate),
          e.child !== null || (a !== null && a.child !== null))
        )
          for (t = bh(t); t !== null; ) {
            if ((a = t[G])) return a;
            t = bh(t);
          }
        return e;
      }
      ((t = a), (a = t.parentNode));
    }
    return null;
  }
  function qt(t) {
    if ((t = t[G] || t[nt])) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function te(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(c(33));
  }
  function ee(t) {
    var e = t[ht];
    return (
      e ||
        (e = t[ht] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function pt(t) {
    t[it] = !0;
  }
  var Gt = new Set(),
    sa = {};
  function we(t, e) {
    (Ee(t, e), Ee(t + "Capture", e));
  }
  function Ee(t, e) {
    for (sa[t] = e, t = 0; t < e.length; t++) Gt.add(e[t]);
  }
  var Ge = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Jl = {},
    Ya = {};
  function Sa(t) {
    return Ql.call(Ya, t)
      ? !0
      : Ql.call(Jl, t)
        ? !1
        : Ge.test(t)
          ? (Ya[t] = !0)
          : ((Jl[t] = !0), !1);
  }
  function Ta(t, e, a) {
    if (Sa(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + a);
      }
  }
  function Ea(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + a);
    }
  }
  function Rt(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, "" + l);
    }
  }
  var re, _l;
  function Qe(t) {
    if (re === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        ((re = (e && e[1]) || ""),
          (_l =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      re +
      t +
      _l
    );
  }
  var Pt = !1;
  function Xa(t, e) {
    if (!t || Pt) return "";
    Pt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var X = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(X.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(X, []);
                } catch (w) {
                  var U = w;
                }
                Reflect.construct(t, [], X);
              } else {
                try {
                  X.call();
                } catch (w) {
                  U = w;
                }
                t.call(X.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (w) {
                U = w;
              }
              (X = t()) &&
                typeof X.catch == "function" &&
                X.catch(function () {});
            }
          } catch (w) {
            if (w && U && typeof w.stack == "string") return [w.stack, U.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = l.DetermineComponentFrameRoot(),
        f = i[0],
        h = i[1];
      if (f && h) {
        var p = f.split(`
`),
          D = h.split(`
`);
        for (
          n = l = 0;
          l < p.length && !p[l].includes("DetermineComponentFrameRoot");

        )
          l++;
        for (; n < D.length && !D[n].includes("DetermineComponentFrameRoot"); )
          n++;
        if (l === p.length || n === D.length)
          for (
            l = p.length - 1, n = D.length - 1;
            1 <= l && 0 <= n && p[l] !== D[n];

          )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (p[l] !== D[n]) {
            if (l !== 1 || n !== 1)
              do
                if ((l--, n--, 0 > n || p[l] !== D[n])) {
                  var B =
                    `
` + p[l].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      B.includes("<anonymous>") &&
                      (B = B.replace("<anonymous>", t.displayName)),
                    B
                  );
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      ((Pt = !1), (Error.prepareStackTrace = a));
    }
    return (a = t ? t.displayName || t.name : "") ? Qe(a) : "";
  }
  function Pu(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Qe(t.type);
      case 16:
        return Qe("Lazy");
      case 13:
        return Qe("Suspense");
      case 19:
        return Qe("SuspenseList");
      case 0:
      case 15:
        return Xa(t.type, !1);
      case 11:
        return Xa(t.type.render, !1);
      case 1:
        return Xa(t.type, !0);
      case 31:
        return Qe("Activity");
      default:
        return "";
    }
  }
  function Iu(t) {
    try {
      var e = "";
      do ((e += Pu(t)), (t = t.return));
      while (t);
      return e;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  function Ve(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function cf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Im(t) {
    var e = cf(t) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      l = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        i = a.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (f) {
            ((l = "" + f), i.call(this, f));
          },
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (f) {
            l = "" + f;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function ti(t) {
    t._valueTracker || (t._valueTracker = Im(t));
  }
  function ff(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(),
      l = "";
    return (
      t && (l = cf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = l),
      t !== a ? (e.setValue(t), !0) : !1
    );
  }
  function ei(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var ty = /[\n"\\]/g;
  function Ze(t) {
    return t.replace(ty, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Mr(t, e, a, l, n, i, f, h) {
    ((t.name = ""),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (t.type = f)
        : t.removeAttribute("type"),
      e != null
        ? f === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ve(e))
          : t.value !== "" + Ve(e) && (t.value = "" + Ve(e))
        : (f !== "submit" && f !== "reset") || t.removeAttribute("value"),
      e != null
        ? Dr(t, f, Ve(e))
        : a != null
          ? Dr(t, f, Ve(a))
          : l != null && t.removeAttribute("value"),
      n == null && i != null && (t.defaultChecked = !!i),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (t.name = "" + Ve(h))
        : t.removeAttribute("name"));
  }
  function sf(t, e, a, l, n, i, f, h) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.type = i),
      e != null || a != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || e != null)) return;
      ((a = a != null ? "" + Ve(a) : ""),
        (e = e != null ? "" + Ve(e) : a),
        h || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((l = l ?? n),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (t.checked = h ? t.checked : !!l),
      (t.defaultChecked = !!l),
      f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (t.name = f));
  }
  function Dr(t, e, a) {
    (e === "number" && ei(t.ownerDocument) === t) ||
      t.defaultValue === "" + a ||
      (t.defaultValue = "" + a);
  }
  function kl(t, e, a, l) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < a.length; n++) e["$" + a[n]] = !0;
      for (a = 0; a < t.length; a++)
        ((n = e.hasOwnProperty("$" + t[a].value)),
          t[a].selected !== n && (t[a].selected = n),
          n && l && (t[a].defaultSelected = !0));
    } else {
      for (a = "" + Ve(a), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === a) {
          ((t[n].selected = !0), l && (t[n].defaultSelected = !0));
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function df(t, e, a) {
    if (
      e != null &&
      ((e = "" + Ve(e)), e !== t.value && (t.value = e), a == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + Ve(a) : "";
  }
  function hf(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(c(92));
        if (Nt(l)) {
          if (1 < l.length) throw Error(c(93));
          l = l[0];
        }
        a = l;
      }
      (a == null && (a = ""), (e = a));
    }
    ((a = Ve(e)),
      (t.defaultValue = a),
      (l = t.textContent),
      l === a && l !== "" && l !== null && (t.value = l));
  }
  function $l(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var ey = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function mf(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? l
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : l
        ? t.setProperty(e, a)
        : typeof a != "number" || a === 0 || ey.has(e)
          ? e === "float"
            ? (t.cssFloat = a)
            : (t[e] = ("" + a).trim())
          : (t[e] = a + "px");
  }
  function yf(t, e, a) {
    if (e != null && typeof e != "object") throw Error(c(62));
    if (((t = t.style), a != null)) {
      for (var l in a)
        !a.hasOwnProperty(l) ||
          (e != null && e.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? t.setProperty(l, "")
            : l === "float"
              ? (t.cssFloat = "")
              : (t[l] = ""));
      for (var n in e)
        ((l = e[n]), e.hasOwnProperty(n) && a[n] !== l && mf(t, n, l));
    } else for (var i in e) e.hasOwnProperty(i) && mf(t, i, e[i]);
  }
  function Ar(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ay = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    ly =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ai(t) {
    return ly.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  var zr = null;
  function Or(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Fl = null,
    Wl = null;
  function vf(t) {
    var e = qt(t);
    if (e && (t = e.stateNode)) {
      var a = t[J] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Mr(
              t,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (e = a.name),
            a.type === "radio" && e != null)
          ) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + Ze("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < a.length;
              e++
            ) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var n = l[J] || null;
                if (!n) throw Error(c(90));
                Mr(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (e = 0; e < a.length; e++)
              ((l = a[e]), l.form === t.form && ff(l));
          }
          break t;
        case "textarea":
          df(t, a.value, a.defaultValue);
          break t;
        case "select":
          ((e = a.value), e != null && kl(t, !!a.multiple, e, !1));
      }
    }
  }
  var Cr = !1;
  function gf(t, e, a) {
    if (Cr) return t(e, a);
    Cr = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (
        ((Cr = !1),
        (Fl !== null || Wl !== null) &&
          (Xi(), Fl && ((e = Fl), (t = Wl), (Wl = Fl = null), vf(e), t)))
      )
        for (e = 0; e < t.length; e++) vf(t[e]);
    }
  }
  function Hn(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[J] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((l = !l.disabled) ||
          ((t = t.type),
          (l = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !l));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function") throw Error(c(231, e, typeof a));
    return a;
  }
  var Ra = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ur = !1;
  if (Ra)
    try {
      var Bn = {};
      (Object.defineProperty(Bn, "passive", {
        get: function () {
          Ur = !0;
        },
      }),
        window.addEventListener("test", Bn, Bn),
        window.removeEventListener("test", Bn, Bn));
    } catch {
      Ur = !1;
    }
  var Ga = null,
    wr = null,
    li = null;
  function pf() {
    if (li) return li;
    var t,
      e = wr,
      a = e.length,
      l,
      n = "value" in Ga ? Ga.value : Ga.textContent,
      i = n.length;
    for (t = 0; t < a && e[t] === n[t]; t++);
    var f = a - t;
    for (l = 1; l <= f && e[a - l] === n[i - l]; l++);
    return (li = n.slice(t, 1 < l ? 1 - l : void 0));
  }
  function ni(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function ui() {
    return !0;
  }
  function bf() {
    return !1;
  }
  function De(t) {
    function e(a, l, n, i, f) {
      ((this._reactName = a),
        (this._targetInst = n),
        (this.type = l),
        (this.nativeEvent = i),
        (this.target = f),
        (this.currentTarget = null));
      for (var h in t)
        t.hasOwnProperty(h) && ((a = t[h]), (this[h] = a ? a(i) : i[h]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? ui
          : bf),
        (this.isPropagationStopped = bf),
        this
      );
    }
    return (
      b(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = ui));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = ui));
        },
        persist: function () {},
        isPersistent: ui,
      }),
      e
    );
  }
  var Sl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ii = De(Sl),
    jn = b({}, Sl, { view: 0, detail: 0 }),
    ny = De(jn),
    Nr,
    Lr,
    qn,
    ri = b({}, jn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Br,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== qn &&
              (qn && t.type === "mousemove"
                ? ((Nr = t.screenX - qn.screenX), (Lr = t.screenY - qn.screenY))
                : (Lr = Nr = 0),
              (qn = t)),
            Nr);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Lr;
      },
    }),
    _f = De(ri),
    uy = b({}, ri, { dataTransfer: 0 }),
    iy = De(uy),
    ry = b({}, jn, { relatedTarget: 0 }),
    Hr = De(ry),
    oy = b({}, Sl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    cy = De(oy),
    fy = b({}, Sl, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    sy = De(fy),
    dy = b({}, Sl, { data: 0 }),
    Sf = De(dy),
    hy = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    my = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    yy = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function vy(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = yy[t])
        ? !!e[t]
        : !1;
  }
  function Br() {
    return vy;
  }
  var gy = b({}, jn, {
      key: function (t) {
        if (t.key) {
          var e = hy[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = ni(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? my[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Br,
      charCode: function (t) {
        return t.type === "keypress" ? ni(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? ni(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    py = De(gy),
    by = b({}, ri, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Tf = De(by),
    _y = b({}, jn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Br,
    }),
    Sy = De(_y),
    Ty = b({}, Sl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Ey = De(Ty),
    Ry = b({}, ri, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    xy = De(Ry),
    My = b({}, Sl, { newState: 0, oldState: 0 }),
    Dy = De(My),
    Ay = [9, 13, 27, 32],
    jr = Ra && "CompositionEvent" in window,
    Yn = null;
  Ra && "documentMode" in document && (Yn = document.documentMode);
  var zy = Ra && "TextEvent" in window && !Yn,
    Ef = Ra && (!jr || (Yn && 8 < Yn && 11 >= Yn)),
    Rf = " ",
    xf = !1;
  function Mf(t, e) {
    switch (t) {
      case "keyup":
        return Ay.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Df(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var Pl = !1;
  function Oy(t, e) {
    switch (t) {
      case "compositionend":
        return Df(e);
      case "keypress":
        return e.which !== 32 ? null : ((xf = !0), Rf);
      case "textInput":
        return ((t = e.data), t === Rf && xf ? null : t);
      default:
        return null;
    }
  }
  function Cy(t, e) {
    if (Pl)
      return t === "compositionend" || (!jr && Mf(t, e))
        ? ((t = pf()), (li = wr = Ga = null), (Pl = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Ef && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Uy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Af(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Uy[t.type] : e === "textarea";
  }
  function zf(t, e, a, l) {
    (Fl ? (Wl ? Wl.push(l) : (Wl = [l])) : (Fl = l),
      (e = Ji(e, "onChange")),
      0 < e.length &&
        ((a = new ii("onChange", "change", null, a, l)),
        t.push({ event: a, listeners: e })));
  }
  var Xn = null,
    Gn = null;
  function wy(t) {
    ch(t, 0);
  }
  function oi(t) {
    var e = te(t);
    if (ff(e)) return t;
  }
  function Of(t, e) {
    if (t === "change") return e;
  }
  var Cf = !1;
  if (Ra) {
    var qr;
    if (Ra) {
      var Yr = "oninput" in document;
      if (!Yr) {
        var Uf = document.createElement("div");
        (Uf.setAttribute("oninput", "return;"),
          (Yr = typeof Uf.oninput == "function"));
      }
      qr = Yr;
    } else qr = !1;
    Cf = qr && (!document.documentMode || 9 < document.documentMode);
  }
  function wf() {
    Xn && (Xn.detachEvent("onpropertychange", Nf), (Gn = Xn = null));
  }
  function Nf(t) {
    if (t.propertyName === "value" && oi(Gn)) {
      var e = [];
      (zf(e, Gn, t, Or(t)), gf(wy, e));
    }
  }
  function Ny(t, e, a) {
    t === "focusin"
      ? (wf(), (Xn = e), (Gn = a), Xn.attachEvent("onpropertychange", Nf))
      : t === "focusout" && wf();
  }
  function Ly(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return oi(Gn);
  }
  function Hy(t, e) {
    if (t === "click") return oi(e);
  }
  function By(t, e) {
    if (t === "input" || t === "change") return oi(e);
  }
  function jy(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ne = typeof Object.is == "function" ? Object.is : jy;
  function Qn(t, e) {
    if (Ne(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var a = Object.keys(t),
      l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!Ql.call(e, n) || !Ne(t[n], e[n])) return !1;
    }
    return !0;
  }
  function Lf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Hf(t, e) {
    var a = Lf(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (((l = t + a.textContent.length), t <= e && l >= e))
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Lf(a);
    }
  }
  function Bf(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Bf(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function jf(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = ei(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = ei(t.document);
    }
    return e;
  }
  function Xr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var qy = Ra && "documentMode" in document && 11 >= document.documentMode,
    Il = null,
    Gr = null,
    Vn = null,
    Qr = !1;
  function qf(t, e, a) {
    var l =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Qr ||
      Il == null ||
      Il !== ei(l) ||
      ((l = Il),
      "selectionStart" in l && Xr(l)
        ? (l = { start: l.selectionStart, end: l.selectionEnd })
        : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset,
          })),
      (Vn && Qn(Vn, l)) ||
        ((Vn = l),
        (l = Ji(Gr, "onSelect")),
        0 < l.length &&
          ((e = new ii("onSelect", "select", null, e, a)),
          t.push({ event: e, listeners: l }),
          (e.target = Il))));
  }
  function Tl(t, e) {
    var a = {};
    return (
      (a[t.toLowerCase()] = e.toLowerCase()),
      (a["Webkit" + t] = "webkit" + e),
      (a["Moz" + t] = "moz" + e),
      a
    );
  }
  var tn = {
      animationend: Tl("Animation", "AnimationEnd"),
      animationiteration: Tl("Animation", "AnimationIteration"),
      animationstart: Tl("Animation", "AnimationStart"),
      transitionrun: Tl("Transition", "TransitionRun"),
      transitionstart: Tl("Transition", "TransitionStart"),
      transitioncancel: Tl("Transition", "TransitionCancel"),
      transitionend: Tl("Transition", "TransitionEnd"),
    },
    Vr = {},
    Yf = {};
  Ra &&
    ((Yf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete tn.animationend.animation,
      delete tn.animationiteration.animation,
      delete tn.animationstart.animation),
    "TransitionEvent" in window || delete tn.transitionend.transition);
  function El(t) {
    if (Vr[t]) return Vr[t];
    if (!tn[t]) return t;
    var e = tn[t],
      a;
    for (a in e) if (e.hasOwnProperty(a) && a in Yf) return (Vr[t] = e[a]);
    return t;
  }
  var Xf = El("animationend"),
    Gf = El("animationiteration"),
    Qf = El("animationstart"),
    Yy = El("transitionrun"),
    Xy = El("transitionstart"),
    Gy = El("transitioncancel"),
    Vf = El("transitionend"),
    Zf = new Map(),
    Zr =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Zr.push("scrollEnd");
  function na(t, e) {
    (Zf.set(t, e), we(e, [t]));
  }
  var Kf = new WeakMap();
  function Ke(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = Kf.get(t);
      return a !== void 0
        ? a
        : ((e = { value: t, source: e, stack: Iu(e) }), Kf.set(t, e), e);
    }
    return { value: t, source: e, stack: Iu(e) };
  }
  var Je = [],
    en = 0,
    Kr = 0;
  function ci() {
    for (var t = en, e = (Kr = en = 0); e < t; ) {
      var a = Je[e];
      Je[e++] = null;
      var l = Je[e];
      Je[e++] = null;
      var n = Je[e];
      Je[e++] = null;
      var i = Je[e];
      if (((Je[e++] = null), l !== null && n !== null)) {
        var f = l.pending;
        (f === null ? (n.next = n) : ((n.next = f.next), (f.next = n)),
          (l.pending = n));
      }
      i !== 0 && Jf(a, n, i);
    }
  }
  function fi(t, e, a, l) {
    ((Je[en++] = t),
      (Je[en++] = e),
      (Je[en++] = a),
      (Je[en++] = l),
      (Kr |= l),
      (t.lanes |= l),
      (t = t.alternate),
      t !== null && (t.lanes |= l));
  }
  function Jr(t, e, a, l) {
    return (fi(t, e, a, l), si(t));
  }
  function an(t, e) {
    return (fi(t, null, null, e), si(t));
  }
  function Jf(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = t.return; i !== null; )
      ((i.childLanes |= a),
        (l = i.alternate),
        l !== null && (l.childLanes |= a),
        i.tag === 22 &&
          ((t = i.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = i),
        (i = i.return));
    return t.tag === 3
      ? ((i = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - ve(a)),
          (t = i.hiddenUpdates),
          (l = t[n]),
          l === null ? (t[n] = [e]) : l.push(e),
          (e.lane = a | 536870912)),
        i)
      : null;
  }
  function si(t) {
    if (50 < yu) throw ((yu = 0), (tc = null), Error(c(185)));
    for (var e = t.return; e !== null; ) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var ln = {};
  function Qy(t, e, a, l) {
    ((this.tag = t),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Le(t, e, a, l) {
    return new Qy(t, e, a, l);
  }
  function kr(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function xa(t, e) {
    var a = t.alternate;
    return (
      a === null
        ? ((a = Le(t.tag, e, t.key, t.mode)),
          (a.elementType = t.elementType),
          (a.type = t.type),
          (a.stateNode = t.stateNode),
          (a.alternate = t),
          (t.alternate = a))
        : ((a.pendingProps = e),
          (a.type = t.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = t.flags & 65011712),
      (a.childLanes = t.childLanes),
      (a.lanes = t.lanes),
      (a.child = t.child),
      (a.memoizedProps = t.memoizedProps),
      (a.memoizedState = t.memoizedState),
      (a.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (a.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (a.sibling = t.sibling),
      (a.index = t.index),
      (a.ref = t.ref),
      (a.refCleanup = t.refCleanup),
      a
    );
  }
  function kf(t, e) {
    t.flags &= 65011714;
    var a = t.alternate;
    return (
      a === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = a.childLanes),
          (t.lanes = a.lanes),
          (t.child = a.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = a.memoizedProps),
          (t.memoizedState = a.memoizedState),
          (t.updateQueue = a.updateQueue),
          (t.type = a.type),
          (e = a.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function di(t, e, a, l, n, i) {
    var f = 0;
    if (((l = t), typeof t == "function")) kr(t) && (f = 1);
    else if (typeof t == "string")
      f = Z0(t, a, rt.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case st:
          return (
            (t = Le(31, a, e, n)),
            (t.elementType = st),
            (t.lanes = i),
            t
          );
        case Q:
          return Rl(a.children, n, i, e);
        case Z:
          ((f = 8), (n |= 24));
          break;
        case V:
          return (
            (t = Le(12, a, e, n | 2)),
            (t.elementType = V),
            (t.lanes = i),
            t
          );
        case F:
          return ((t = Le(13, a, e, n)), (t.elementType = F), (t.lanes = i), t);
        case A:
          return ((t = Le(19, a, e, n)), (t.elementType = A), (t.lanes = i), t);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case H:
              case q:
                f = 10;
                break t;
              case K:
                f = 9;
                break t;
              case I:
                f = 11;
                break t;
              case tt:
                f = 14;
                break t;
              case lt:
                ((f = 16), (l = null));
                break t;
            }
          ((f = 29),
            (a = Error(c(130, t === null ? "null" : typeof t, ""))),
            (l = null));
      }
    return (
      (e = Le(f, a, e, n)),
      (e.elementType = t),
      (e.type = l),
      (e.lanes = i),
      e
    );
  }
  function Rl(t, e, a, l) {
    return ((t = Le(7, t, l, e)), (t.lanes = a), t);
  }
  function $r(t, e, a) {
    return ((t = Le(6, t, null, e)), (t.lanes = a), t);
  }
  function Fr(t, e, a) {
    return (
      (e = Le(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = a),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var nn = [],
    un = 0,
    hi = null,
    mi = 0,
    ke = [],
    $e = 0,
    xl = null,
    Ma = 1,
    Da = "";
  function Ml(t, e) {
    ((nn[un++] = mi), (nn[un++] = hi), (hi = t), (mi = e));
  }
  function $f(t, e, a) {
    ((ke[$e++] = Ma), (ke[$e++] = Da), (ke[$e++] = xl), (xl = t));
    var l = Ma;
    t = Da;
    var n = 32 - ve(l) - 1;
    ((l &= ~(1 << n)), (a += 1));
    var i = 32 - ve(e) + n;
    if (30 < i) {
      var f = n - (n % 5);
      ((i = (l & ((1 << f) - 1)).toString(32)),
        (l >>= f),
        (n -= f),
        (Ma = (1 << (32 - ve(e) + n)) | (a << n) | l),
        (Da = i + t));
    } else ((Ma = (1 << i) | (a << n) | l), (Da = t));
  }
  function Wr(t) {
    t.return !== null && (Ml(t, 1), $f(t, 1, 0));
  }
  function Pr(t) {
    for (; t === hi; )
      ((hi = nn[--un]), (nn[un] = null), (mi = nn[--un]), (nn[un] = null));
    for (; t === xl; )
      ((xl = ke[--$e]),
        (ke[$e] = null),
        (Da = ke[--$e]),
        (ke[$e] = null),
        (Ma = ke[--$e]),
        (ke[$e] = null));
  }
  var Re = null,
    ae = null,
    Bt = !1,
    Dl = null,
    da = !1,
    Ir = Error(c(519));
  function Al(t) {
    var e = Error(c(418, ""));
    throw (Jn(Ke(e, t)), Ir);
  }
  function Ff(t) {
    var e = t.stateNode,
      a = t.type,
      l = t.memoizedProps;
    switch (((e[G] = t), (e[J] = l), a)) {
      case "dialog":
        (At("cancel", e), At("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        At("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < gu.length; a++) At(gu[a], e);
        break;
      case "source":
        At("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (At("error", e), At("load", e));
        break;
      case "details":
        At("toggle", e);
        break;
      case "input":
        (At("invalid", e),
          sf(
            e,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0,
          ),
          ti(e));
        break;
      case "select":
        At("invalid", e);
        break;
      case "textarea":
        (At("invalid", e), hf(e, l.value, l.defaultValue, l.children), ti(e));
    }
    ((a = l.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      e.textContent === "" + a ||
      l.suppressHydrationWarning === !0 ||
      hh(e.textContent, a)
        ? (l.popover != null && (At("beforetoggle", e), At("toggle", e)),
          l.onScroll != null && At("scroll", e),
          l.onScrollEnd != null && At("scrollend", e),
          l.onClick != null && (e.onclick = ki),
          (e = !0))
        : (e = !1),
      e || Al(t));
  }
  function Wf(t) {
    for (Re = t.return; Re; )
      switch (Re.tag) {
        case 5:
        case 13:
          da = !1;
          return;
        case 27:
        case 3:
          da = !0;
          return;
        default:
          Re = Re.return;
      }
  }
  function Zn(t) {
    if (t !== Re) return !1;
    if (!Bt) return (Wf(t), (Bt = !0), !1);
    var e = t.tag,
      a;
    if (
      ((a = e !== 3 && e !== 27) &&
        ((a = e === 5) &&
          ((a = t.type),
          (a =
            !(a !== "form" && a !== "button") || vc(t.type, t.memoizedProps))),
        (a = !a)),
      a && ae && Al(t),
      Wf(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(c(317));
      t: {
        for (t = t.nextSibling, e = 0; t; ) {
          if (t.nodeType === 8)
            if (((a = t.data), a === "/$")) {
              if (e === 0) {
                ae = ia(t.nextSibling);
                break t;
              }
              e--;
            } else (a !== "$" && a !== "$!" && a !== "$?") || e++;
          t = t.nextSibling;
        }
        ae = null;
      }
    } else
      e === 27
        ? ((e = ae), nl(t.type) ? ((t = _c), (_c = null), (ae = t)) : (ae = e))
        : (ae = Re ? ia(t.stateNode.nextSibling) : null);
    return !0;
  }
  function Kn() {
    ((ae = Re = null), (Bt = !1));
  }
  function Pf() {
    var t = Dl;
    return (
      t !== null &&
        (Oe === null ? (Oe = t) : Oe.push.apply(Oe, t), (Dl = null)),
      t
    );
  }
  function Jn(t) {
    Dl === null ? (Dl = [t]) : Dl.push(t);
  }
  var to = Y(null),
    zl = null,
    Aa = null;
  function Qa(t, e, a) {
    (W(to, e._currentValue), (e._currentValue = a));
  }
  function za(t) {
    ((t._currentValue = to.current), P(to));
  }
  function eo(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), l !== null && (l.childLanes |= e))
          : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
        t === a)
      )
        break;
      t = t.return;
    }
  }
  function ao(t, e, a, l) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var f = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var h = i;
          i = n;
          for (var p = 0; p < e.length; p++)
            if (h.context === e[p]) {
              ((i.lanes |= a),
                (h = i.alternate),
                h !== null && (h.lanes |= a),
                eo(i.return, a, t),
                l || (f = null));
              break t;
            }
          i = h.next;
        }
      } else if (n.tag === 18) {
        if (((f = n.return), f === null)) throw Error(c(341));
        ((f.lanes |= a),
          (i = f.alternate),
          i !== null && (i.lanes |= a),
          eo(f, a, t),
          (f = null));
      } else f = n.child;
      if (f !== null) f.return = n;
      else
        for (f = n; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (((n = f.sibling), n !== null)) {
            ((n.return = f.return), (f = n));
            break;
          }
          f = f.return;
        }
      n = f;
    }
  }
  function kn(t, e, a, l) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var f = n.alternate;
        if (f === null) throw Error(c(387));
        if (((f = f.memoizedProps), f !== null)) {
          var h = n.type;
          Ne(n.pendingProps.value, f.value) ||
            (t !== null ? t.push(h) : (t = [h]));
        }
      } else if (n === Te.current) {
        if (((f = n.alternate), f === null)) throw Error(c(387));
        f.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(Eu) : (t = [Eu]));
      }
      n = n.return;
    }
    (t !== null && ao(e, t, a, l), (e.flags |= 262144));
  }
  function yi(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ne(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Ol(t) {
    ((zl = t),
      (Aa = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function _e(t) {
    return If(zl, t);
  }
  function vi(t, e) {
    return (zl === null && Ol(t), If(t, e));
  }
  function If(t, e) {
    var a = e._currentValue;
    if (((e = { context: e, memoizedValue: a, next: null }), Aa === null)) {
      if (t === null) throw Error(c(308));
      ((Aa = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else Aa = Aa.next = e;
    return a;
  }
  var Vy =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (a, l) {
                  t.push(l);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (a) {
                  return a();
                }));
            };
          },
    Zy = u.unstable_scheduleCallback,
    Ky = u.unstable_NormalPriority,
    se = {
      $$typeof: q,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function lo() {
    return { controller: new Vy(), data: new Map(), refCount: 0 };
  }
  function $n(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Zy(Ky, function () {
          t.controller.abort();
        }));
  }
  var Fn = null,
    no = 0,
    rn = 0,
    on = null;
  function Jy(t, e) {
    if (Fn === null) {
      var a = (Fn = []);
      ((no = 0),
        (rn = rc()),
        (on = {
          status: "pending",
          value: void 0,
          then: function (l) {
            a.push(l);
          },
        }));
    }
    return (no++, e.then(ts, ts), e);
  }
  function ts() {
    if (--no === 0 && Fn !== null) {
      on !== null && (on.status = "fulfilled");
      var t = Fn;
      ((Fn = null), (rn = 0), (on = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function ky(t, e) {
    var a = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          a.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((l.status = "fulfilled"), (l.value = e));
          for (var n = 0; n < a.length; n++) (0, a[n])(e);
        },
        function (n) {
          for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
            (0, a[n])(void 0);
        },
      ),
      l
    );
  }
  var es = C.S;
  C.S = function (t, e) {
    (typeof e == "object" &&
      e !== null &&
      typeof e.then == "function" &&
      Jy(t, e),
      es !== null && es(t, e));
  };
  var Cl = Y(null);
  function uo() {
    var t = Cl.current;
    return t !== null ? t : kt.pooledCache;
  }
  function gi(t, e) {
    e === null ? W(Cl, Cl.current) : W(Cl, e.pool);
  }
  function as() {
    var t = uo();
    return t === null ? null : { parent: se._currentValue, pool: t };
  }
  var Wn = Error(c(460)),
    ls = Error(c(474)),
    pi = Error(c(542)),
    io = { then: function () {} };
  function ns(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function bi() {}
  function us(t, e, a) {
    switch (
      ((a = t[a]),
      a === void 0 ? t.push(e) : a !== e && (e.then(bi, bi), (e = a)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), rs(t), t);
      default:
        if (typeof e.status == "string") e.then(bi, bi);
        else {
          if (((t = kt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(c(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (l) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "fulfilled"), (n.value = l));
                }
              },
              function (l) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "rejected"), (n.reason = l));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), rs(t), t);
        }
        throw ((Pn = e), Wn);
    }
  }
  var Pn = null;
  function is() {
    if (Pn === null) throw Error(c(459));
    var t = Pn;
    return ((Pn = null), t);
  }
  function rs(t) {
    if (t === Wn || t === pi) throw Error(c(483));
  }
  var Va = !1;
  function ro(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function oo(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Za(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ka(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (Yt & 2) !== 0)) {
      var n = l.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (l.pending = e),
        (e = si(t)),
        Jf(t, null, a),
        e
      );
    }
    return (fi(t, l, e, a), si(t));
  }
  function In(t, e, a) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (a & 4194048) !== 0))
    ) {
      var l = e.lanes;
      ((l &= t.pendingLanes), (a |= l), (e.lanes = a), bl(t, a));
    }
  }
  function co(t, e) {
    var a = t.updateQueue,
      l = t.alternate;
    if (l !== null && ((l = l.updateQueue), a === l)) {
      var n = null,
        i = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var f = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (i === null ? (n = i = f) : (i = i.next = f), (a = a.next));
        } while (a !== null);
        i === null ? (n = i = e) : (i = i.next = e);
      } else n = i = e;
      ((a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (t.updateQueue = a));
      return;
    }
    ((t = a.lastBaseUpdate),
      t === null ? (a.firstBaseUpdate = e) : (t.next = e),
      (a.lastBaseUpdate = e));
  }
  var fo = !1;
  function tu() {
    if (fo) {
      var t = on;
      if (t !== null) throw t;
    }
  }
  function eu(t, e, a, l) {
    fo = !1;
    var n = t.updateQueue;
    Va = !1;
    var i = n.firstBaseUpdate,
      f = n.lastBaseUpdate,
      h = n.shared.pending;
    if (h !== null) {
      n.shared.pending = null;
      var p = h,
        D = p.next;
      ((p.next = null), f === null ? (i = D) : (f.next = D), (f = p));
      var B = t.alternate;
      B !== null &&
        ((B = B.updateQueue),
        (h = B.lastBaseUpdate),
        h !== f &&
          (h === null ? (B.firstBaseUpdate = D) : (h.next = D),
          (B.lastBaseUpdate = p)));
    }
    if (i !== null) {
      var X = n.baseState;
      ((f = 0), (B = D = p = null), (h = i));
      do {
        var U = h.lane & -536870913,
          w = U !== h.lane;
        if (w ? (Ot & U) === U : (l & U) === U) {
          (U !== 0 && U === rn && (fo = !0),
            B !== null &&
              (B = B.next =
                {
                  lane: 0,
                  tag: h.tag,
                  payload: h.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var gt = t,
              mt = h;
            U = e;
            var Zt = a;
            switch (mt.tag) {
              case 1:
                if (((gt = mt.payload), typeof gt == "function")) {
                  X = gt.call(Zt, X, U);
                  break t;
                }
                X = gt;
                break t;
              case 3:
                gt.flags = (gt.flags & -65537) | 128;
              case 0:
                if (
                  ((gt = mt.payload),
                  (U = typeof gt == "function" ? gt.call(Zt, X, U) : gt),
                  U == null)
                )
                  break t;
                X = b({}, X, U);
                break t;
              case 2:
                Va = !0;
            }
          }
          ((U = h.callback),
            U !== null &&
              ((t.flags |= 64),
              w && (t.flags |= 8192),
              (w = n.callbacks),
              w === null ? (n.callbacks = [U]) : w.push(U)));
        } else
          ((w = {
            lane: U,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null,
          }),
            B === null ? ((D = B = w), (p = X)) : (B = B.next = w),
            (f |= U));
        if (((h = h.next), h === null)) {
          if (((h = n.shared.pending), h === null)) break;
          ((w = h),
            (h = w.next),
            (w.next = null),
            (n.lastBaseUpdate = w),
            (n.shared.pending = null));
        }
      } while (!0);
      (B === null && (p = X),
        (n.baseState = p),
        (n.firstBaseUpdate = D),
        (n.lastBaseUpdate = B),
        i === null && (n.shared.lanes = 0),
        (tl |= f),
        (t.lanes = f),
        (t.memoizedState = X));
    }
  }
  function os(t, e) {
    if (typeof t != "function") throw Error(c(191, t));
    t.call(e);
  }
  function cs(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++) os(a[t], e);
  }
  var cn = Y(null),
    _i = Y(0);
  function fs(t, e) {
    ((t = Ha), W(_i, t), W(cn, e), (Ha = t | e.baseLanes));
  }
  function so() {
    (W(_i, Ha), W(cn, cn.current));
  }
  function ho() {
    ((Ha = _i.current), P(cn), P(_i));
  }
  var Ja = 0,
    Tt = null,
    Qt = null,
    oe = null,
    Si = !1,
    fn = !1,
    Ul = !1,
    Ti = 0,
    au = 0,
    sn = null,
    $y = 0;
  function ne() {
    throw Error(c(321));
  }
  function mo(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Ne(t[a], e[a])) return !1;
    return !0;
  }
  function yo(t, e, a, l, n, i) {
    return (
      (Ja = i),
      (Tt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (C.H = t === null || t.memoizedState === null ? Js : ks),
      (Ul = !1),
      (i = a(l, n)),
      (Ul = !1),
      fn && (i = ds(e, a, l, n)),
      ss(t),
      i
    );
  }
  function ss(t) {
    C.H = Ai;
    var e = Qt !== null && Qt.next !== null;
    if (((Ja = 0), (oe = Qt = Tt = null), (Si = !1), (au = 0), (sn = null), e))
      throw Error(c(300));
    t === null ||
      he ||
      ((t = t.dependencies), t !== null && yi(t) && (he = !0));
  }
  function ds(t, e, a, l) {
    Tt = t;
    var n = 0;
    do {
      if ((fn && (sn = null), (au = 0), (fn = !1), 25 <= n))
        throw Error(c(301));
      if (((n += 1), (oe = Qt = null), t.updateQueue != null)) {
        var i = t.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((C.H = a0), (i = e(a, l)));
    } while (fn);
    return i;
  }
  function Fy() {
    var t = C.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? lu(e) : e),
      (t = t.useState()[0]),
      (Qt !== null ? Qt.memoizedState : null) !== t && (Tt.flags |= 1024),
      e
    );
  }
  function vo() {
    var t = Ti !== 0;
    return ((Ti = 0), t);
  }
  function go(t, e, a) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~a));
  }
  function po(t) {
    if (Si) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Si = !1;
    }
    ((Ja = 0), (oe = Qt = Tt = null), (fn = !1), (au = Ti = 0), (sn = null));
  }
  function Ae() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (oe === null ? (Tt.memoizedState = oe = t) : (oe = oe.next = t), oe);
  }
  function ce() {
    if (Qt === null) {
      var t = Tt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Qt.next;
    var e = oe === null ? Tt.memoizedState : oe.next;
    if (e !== null) ((oe = e), (Qt = t));
    else {
      if (t === null)
        throw Tt.alternate === null ? Error(c(467)) : Error(c(310));
      ((Qt = t),
        (t = {
          memoizedState: Qt.memoizedState,
          baseState: Qt.baseState,
          baseQueue: Qt.baseQueue,
          queue: Qt.queue,
          next: null,
        }),
        oe === null ? (Tt.memoizedState = oe = t) : (oe = oe.next = t));
    }
    return oe;
  }
  function bo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function lu(t) {
    var e = au;
    return (
      (au += 1),
      sn === null && (sn = []),
      (t = us(sn, t, e)),
      (e = Tt),
      (oe === null ? e.memoizedState : oe.next) === null &&
        ((e = e.alternate),
        (C.H = e === null || e.memoizedState === null ? Js : ks)),
      t
    );
  }
  function Ei(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return lu(t);
      if (t.$$typeof === q) return _e(t);
    }
    throw Error(c(438, String(t)));
  }
  function _o(t) {
    var e = null,
      a = Tt.updateQueue;
    if ((a !== null && (e = a.memoCache), e == null)) {
      var l = Tt.alternate;
      l !== null &&
        ((l = l.updateQueue),
        l !== null &&
          ((l = l.memoCache),
          l != null &&
            (e = {
              data: l.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      a === null && ((a = bo()), (Tt.updateQueue = a)),
      (a.memoCache = e),
      (a = e.data[e.index]),
      a === void 0)
    )
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++) a[l] = Ut;
    return (e.index++, a);
  }
  function Oa(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ri(t) {
    var e = ce();
    return So(e, Qt, t);
  }
  function So(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = a;
    var n = t.baseQueue,
      i = l.pending;
    if (i !== null) {
      if (n !== null) {
        var f = n.next;
        ((n.next = i.next), (i.next = f));
      }
      ((e.baseQueue = n = i), (l.pending = null));
    }
    if (((i = t.baseState), n === null)) t.memoizedState = i;
    else {
      e = n.next;
      var h = (f = null),
        p = null,
        D = e,
        B = !1;
      do {
        var X = D.lane & -536870913;
        if (X !== D.lane ? (Ot & X) === X : (Ja & X) === X) {
          var U = D.revertLane;
          if (U === 0)
            (p !== null &&
              (p = p.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: D.action,
                  hasEagerState: D.hasEagerState,
                  eagerState: D.eagerState,
                  next: null,
                }),
              X === rn && (B = !0));
          else if ((Ja & U) === U) {
            ((D = D.next), U === rn && (B = !0));
            continue;
          } else
            ((X = {
              lane: 0,
              revertLane: D.revertLane,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null,
            }),
              p === null ? ((h = p = X), (f = i)) : (p = p.next = X),
              (Tt.lanes |= U),
              (tl |= U));
          ((X = D.action),
            Ul && a(i, X),
            (i = D.hasEagerState ? D.eagerState : a(i, X)));
        } else
          ((U = {
            lane: X,
            revertLane: D.revertLane,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null,
          }),
            p === null ? ((h = p = U), (f = i)) : (p = p.next = U),
            (Tt.lanes |= X),
            (tl |= X));
        D = D.next;
      } while (D !== null && D !== e);
      if (
        (p === null ? (f = i) : (p.next = h),
        !Ne(i, t.memoizedState) && ((he = !0), B && ((a = on), a !== null)))
      )
        throw a;
      ((t.memoizedState = i),
        (t.baseState = f),
        (t.baseQueue = p),
        (l.lastRenderedState = i));
    }
    return (n === null && (l.lanes = 0), [t.memoizedState, l.dispatch]);
  }
  function To(t) {
    var e = ce(),
      a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch,
      n = a.pending,
      i = e.memoizedState;
    if (n !== null) {
      a.pending = null;
      var f = (n = n.next);
      do ((i = t(i, f.action)), (f = f.next));
      while (f !== n);
      (Ne(i, e.memoizedState) || (he = !0),
        (e.memoizedState = i),
        e.baseQueue === null && (e.baseState = i),
        (a.lastRenderedState = i));
    }
    return [i, l];
  }
  function hs(t, e, a) {
    var l = Tt,
      n = ce(),
      i = Bt;
    if (i) {
      if (a === void 0) throw Error(c(407));
      a = a();
    } else a = e();
    var f = !Ne((Qt || n).memoizedState, a);
    (f && ((n.memoizedState = a), (he = !0)), (n = n.queue));
    var h = vs.bind(null, l, n, t);
    if (
      (nu(2048, 8, h, [t]),
      n.getSnapshot !== e || f || (oe !== null && oe.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        dn(9, xi(), ys.bind(null, l, n, a, e), null),
        kt === null)
      )
        throw Error(c(349));
      i || (Ja & 124) !== 0 || ms(l, e, a);
    }
    return a;
  }
  function ms(t, e, a) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: a }),
      (e = Tt.updateQueue),
      e === null
        ? ((e = bo()), (Tt.updateQueue = e), (e.stores = [t]))
        : ((a = e.stores), a === null ? (e.stores = [t]) : a.push(t)));
  }
  function ys(t, e, a, l) {
    ((e.value = a), (e.getSnapshot = l), gs(e) && ps(t));
  }
  function vs(t, e, a) {
    return a(function () {
      gs(e) && ps(t);
    });
  }
  function gs(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Ne(t, a);
    } catch {
      return !0;
    }
  }
  function ps(t) {
    var e = an(t, 2);
    e !== null && Ye(e, t, 2);
  }
  function Eo(t) {
    var e = Ae();
    if (typeof t == "function") {
      var a = t;
      if (((t = a()), Ul)) {
        la(!0);
        try {
          a();
        } finally {
          la(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Oa,
        lastRenderedState: t,
      }),
      e
    );
  }
  function bs(t, e, a, l) {
    return ((t.baseState = a), So(t, Qt, typeof l == "function" ? l : Oa));
  }
  function Wy(t, e, a, l, n) {
    if (Di(t)) throw Error(c(485));
    if (((t = e.action), t !== null)) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (f) {
          i.listeners.push(f);
        },
      };
      (C.T !== null ? a(!0) : (i.isTransition = !1),
        l(i),
        (a = e.pending),
        a === null
          ? ((i.next = e.pending = i), _s(e, i))
          : ((i.next = a.next), (e.pending = a.next = i)));
    }
  }
  function _s(t, e) {
    var a = e.action,
      l = e.payload,
      n = t.state;
    if (e.isTransition) {
      var i = C.T,
        f = {};
      C.T = f;
      try {
        var h = a(n, l),
          p = C.S;
        (p !== null && p(f, h), Ss(t, e, h));
      } catch (D) {
        Ro(t, e, D);
      } finally {
        C.T = i;
      }
    } else
      try {
        ((i = a(n, l)), Ss(t, e, i));
      } catch (D) {
        Ro(t, e, D);
      }
  }
  function Ss(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (l) {
            Ts(t, e, l);
          },
          function (l) {
            return Ro(t, e, l);
          },
        )
      : Ts(t, e, a);
  }
  function Ts(t, e, a) {
    ((e.status = "fulfilled"),
      (e.value = a),
      Es(e),
      (t.state = a),
      (e = t.pending),
      e !== null &&
        ((a = e.next),
        a === e ? (t.pending = null) : ((a = a.next), (e.next = a), _s(t, a))));
  }
  function Ro(t, e, a) {
    var l = t.pending;
    if (((t.pending = null), l !== null)) {
      l = l.next;
      do ((e.status = "rejected"), (e.reason = a), Es(e), (e = e.next));
      while (e !== l);
    }
    t.action = null;
  }
  function Es(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Rs(t, e) {
    return e;
  }
  function xs(t, e) {
    if (Bt) {
      var a = kt.formState;
      if (a !== null) {
        t: {
          var l = Tt;
          if (Bt) {
            if (ae) {
              e: {
                for (var n = ae, i = da; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (((n = ia(n.nextSibling)), n === null)) {
                    n = null;
                    break e;
                  }
                }
                ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
              }
              if (n) {
                ((ae = ia(n.nextSibling)), (l = n.data === "F!"));
                break t;
              }
            }
            Al(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return (
      (a = Ae()),
      (a.memoizedState = a.baseState = e),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rs,
        lastRenderedState: e,
      }),
      (a.queue = l),
      (a = Vs.bind(null, Tt, l)),
      (l.dispatch = a),
      (l = Eo(!1)),
      (i = zo.bind(null, Tt, !1, l.queue)),
      (l = Ae()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (l.queue = n),
      (a = Wy.bind(null, Tt, n, i, a)),
      (n.dispatch = a),
      (l.memoizedState = t),
      [e, a, !1]
    );
  }
  function Ms(t) {
    var e = ce();
    return Ds(e, Qt, t);
  }
  function Ds(t, e, a) {
    if (
      ((e = So(t, e, Rs)[0]),
      (t = Ri(Oa)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var l = lu(e);
      } catch (f) {
        throw f === Wn ? pi : f;
      }
    else l = e;
    e = ce();
    var n = e.queue,
      i = n.dispatch;
    return (
      a !== e.memoizedState &&
        ((Tt.flags |= 2048), dn(9, xi(), Py.bind(null, n, a), null)),
      [l, i, t]
    );
  }
  function Py(t, e) {
    t.action = e;
  }
  function As(t) {
    var e = ce(),
      a = Qt;
    if (a !== null) return Ds(e, a, t);
    (ce(), (e = e.memoizedState), (a = ce()));
    var l = a.queue.dispatch;
    return ((a.memoizedState = t), [e, l, !1]);
  }
  function dn(t, e, a, l) {
    return (
      (t = { tag: t, create: a, deps: l, inst: e, next: null }),
      (e = Tt.updateQueue),
      e === null && ((e = bo()), (Tt.updateQueue = e)),
      (a = e.lastEffect),
      a === null
        ? (e.lastEffect = t.next = t)
        : ((l = a.next), (a.next = t), (t.next = l), (e.lastEffect = t)),
      t
    );
  }
  function xi() {
    return { destroy: void 0, resource: void 0 };
  }
  function zs() {
    return ce().memoizedState;
  }
  function Mi(t, e, a, l) {
    var n = Ae();
    ((l = l === void 0 ? null : l),
      (Tt.flags |= t),
      (n.memoizedState = dn(1 | e, xi(), a, l)));
  }
  function nu(t, e, a, l) {
    var n = ce();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    Qt !== null && l !== null && mo(l, Qt.memoizedState.deps)
      ? (n.memoizedState = dn(e, i, a, l))
      : ((Tt.flags |= t), (n.memoizedState = dn(1 | e, i, a, l)));
  }
  function Os(t, e) {
    Mi(8390656, 8, t, e);
  }
  function Cs(t, e) {
    nu(2048, 8, t, e);
  }
  function Us(t, e) {
    return nu(4, 2, t, e);
  }
  function ws(t, e) {
    return nu(4, 4, t, e);
  }
  function Ns(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function () {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function Ls(t, e, a) {
    ((a = a != null ? a.concat([t]) : null), nu(4, 4, Ns.bind(null, e, t), a));
  }
  function xo() {}
  function Hs(t, e) {
    var a = ce();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && mo(e, l[1]) ? l[0] : ((a.memoizedState = [t, e]), t);
  }
  function Bs(t, e) {
    var a = ce();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && mo(e, l[1])) return l[0];
    if (((l = t()), Ul)) {
      la(!0);
      try {
        t();
      } finally {
        la(!1);
      }
    }
    return ((a.memoizedState = [l, e]), l);
  }
  function Mo(t, e, a) {
    return a === void 0 || (Ja & 1073741824) !== 0
      ? (t.memoizedState = e)
      : ((t.memoizedState = a), (t = Yd()), (Tt.lanes |= t), (tl |= t), a);
  }
  function js(t, e, a, l) {
    return Ne(a, e)
      ? a
      : cn.current !== null
        ? ((t = Mo(t, a, l)), Ne(t, e) || (he = !0), t)
        : (Ja & 42) === 0
          ? ((he = !0), (t.memoizedState = a))
          : ((t = Yd()), (Tt.lanes |= t), (tl |= t), e);
  }
  function qs(t, e, a, l, n) {
    var i = $.p;
    $.p = i !== 0 && 8 > i ? i : 8;
    var f = C.T,
      h = {};
    ((C.T = h), zo(t, !1, e, a));
    try {
      var p = n(),
        D = C.S;
      if (
        (D !== null && D(h, p),
        p !== null && typeof p == "object" && typeof p.then == "function")
      ) {
        var B = ky(p, l);
        uu(t, e, B, qe(t));
      } else uu(t, e, l, qe(t));
    } catch (X) {
      uu(t, e, { then: function () {}, status: "rejected", reason: X }, qe());
    } finally {
      (($.p = i), (C.T = f));
    }
  }
  function Iy() {}
  function Do(t, e, a, l) {
    if (t.tag !== 5) throw Error(c(476));
    var n = Ys(t).queue;
    qs(
      t,
      n,
      e,
      et,
      a === null
        ? Iy
        : function () {
            return (Xs(t), a(l));
          },
    );
  }
  function Ys(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: et,
      baseState: et,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Oa,
        lastRenderedState: et,
      },
      next: null,
    };
    var a = {};
    return (
      (e.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Oa,
          lastRenderedState: a,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Xs(t) {
    var e = Ys(t).next.queue;
    uu(t, e, {}, qe());
  }
  function Ao() {
    return _e(Eu);
  }
  function Gs() {
    return ce().memoizedState;
  }
  function Qs() {
    return ce().memoizedState;
  }
  function t0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = qe();
          t = Za(a);
          var l = Ka(e, t, a);
          (l !== null && (Ye(l, e, a), In(l, e, a)),
            (e = { cache: lo() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function e0(t, e, a) {
    var l = qe();
    ((a = {
      lane: l,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Di(t)
        ? Zs(e, a)
        : ((a = Jr(t, e, a, l)), a !== null && (Ye(a, t, l), Ks(a, e, l))));
  }
  function Vs(t, e, a) {
    var l = qe();
    uu(t, e, a, l);
  }
  function uu(t, e, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Di(t)) Zs(e, n);
    else {
      var i = t.alternate;
      if (
        t.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = e.lastRenderedReducer), i !== null)
      )
        try {
          var f = e.lastRenderedState,
            h = i(f, a);
          if (((n.hasEagerState = !0), (n.eagerState = h), Ne(h, f)))
            return (fi(t, e, n, 0), kt === null && ci(), !1);
        } catch {
        } finally {
        }
      if (((a = Jr(t, e, n, l)), a !== null))
        return (Ye(a, t, l), Ks(a, e, l), !0);
    }
    return !1;
  }
  function zo(t, e, a, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: rc(),
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Di(t))
    ) {
      if (e) throw Error(c(479));
    } else ((e = Jr(t, a, l, 2)), e !== null && Ye(e, t, 2));
  }
  function Di(t) {
    var e = t.alternate;
    return t === Tt || (e !== null && e === Tt);
  }
  function Zs(t, e) {
    fn = Si = !0;
    var a = t.pending;
    (a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
      (t.pending = e));
  }
  function Ks(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      ((l &= t.pendingLanes), (a |= l), (e.lanes = a), bl(t, a));
    }
  }
  var Ai = {
      readContext: _e,
      use: Ei,
      useCallback: ne,
      useContext: ne,
      useEffect: ne,
      useImperativeHandle: ne,
      useLayoutEffect: ne,
      useInsertionEffect: ne,
      useMemo: ne,
      useReducer: ne,
      useRef: ne,
      useState: ne,
      useDebugValue: ne,
      useDeferredValue: ne,
      useTransition: ne,
      useSyncExternalStore: ne,
      useId: ne,
      useHostTransitionStatus: ne,
      useFormState: ne,
      useActionState: ne,
      useOptimistic: ne,
      useMemoCache: ne,
      useCacheRefresh: ne,
    },
    Js = {
      readContext: _e,
      use: Ei,
      useCallback: function (t, e) {
        return ((Ae().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: _e,
      useEffect: Os,
      useImperativeHandle: function (t, e, a) {
        ((a = a != null ? a.concat([t]) : null),
          Mi(4194308, 4, Ns.bind(null, e, t), a));
      },
      useLayoutEffect: function (t, e) {
        return Mi(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Mi(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var a = Ae();
        e = e === void 0 ? null : e;
        var l = t();
        if (Ul) {
          la(!0);
          try {
            t();
          } finally {
            la(!1);
          }
        }
        return ((a.memoizedState = [l, e]), l);
      },
      useReducer: function (t, e, a) {
        var l = Ae();
        if (a !== void 0) {
          var n = a(e);
          if (Ul) {
            la(!0);
            try {
              a(e);
            } finally {
              la(!1);
            }
          }
        } else n = e;
        return (
          (l.memoizedState = l.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (l.queue = t),
          (t = t.dispatch = e0.bind(null, Tt, t)),
          [l.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = Ae();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = Eo(t);
        var e = t.queue,
          a = Vs.bind(null, Tt, e);
        return ((e.dispatch = a), [t.memoizedState, a]);
      },
      useDebugValue: xo,
      useDeferredValue: function (t, e) {
        var a = Ae();
        return Mo(a, t, e);
      },
      useTransition: function () {
        var t = Eo(!1);
        return (
          (t = qs.bind(null, Tt, t.queue, !0, !1)),
          (Ae().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, a) {
        var l = Tt,
          n = Ae();
        if (Bt) {
          if (a === void 0) throw Error(c(407));
          a = a();
        } else {
          if (((a = e()), kt === null)) throw Error(c(349));
          (Ot & 124) !== 0 || ms(l, e, a);
        }
        n.memoizedState = a;
        var i = { value: a, getSnapshot: e };
        return (
          (n.queue = i),
          Os(vs.bind(null, l, i, t), [t]),
          (l.flags |= 2048),
          dn(9, xi(), ys.bind(null, l, i, a, e), null),
          a
        );
      },
      useId: function () {
        var t = Ae(),
          e = kt.identifierPrefix;
        if (Bt) {
          var a = Da,
            l = Ma;
          ((a = (l & ~(1 << (32 - ve(l) - 1))).toString(32) + a),
            (e = "«" + e + "R" + a),
            (a = Ti++),
            0 < a && (e += "H" + a.toString(32)),
            (e += "»"));
        } else ((a = $y++), (e = "«" + e + "r" + a.toString(32) + "»"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Ao,
      useFormState: xs,
      useActionState: xs,
      useOptimistic: function (t) {
        var e = Ae();
        e.memoizedState = e.baseState = t;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = a),
          (e = zo.bind(null, Tt, !0, a)),
          (a.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: _o,
      useCacheRefresh: function () {
        return (Ae().memoizedState = t0.bind(null, Tt));
      },
    },
    ks = {
      readContext: _e,
      use: Ei,
      useCallback: Hs,
      useContext: _e,
      useEffect: Cs,
      useImperativeHandle: Ls,
      useInsertionEffect: Us,
      useLayoutEffect: ws,
      useMemo: Bs,
      useReducer: Ri,
      useRef: zs,
      useState: function () {
        return Ri(Oa);
      },
      useDebugValue: xo,
      useDeferredValue: function (t, e) {
        var a = ce();
        return js(a, Qt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Ri(Oa)[0],
          e = ce().memoizedState;
        return [typeof t == "boolean" ? t : lu(t), e];
      },
      useSyncExternalStore: hs,
      useId: Gs,
      useHostTransitionStatus: Ao,
      useFormState: Ms,
      useActionState: Ms,
      useOptimistic: function (t, e) {
        var a = ce();
        return bs(a, Qt, t, e);
      },
      useMemoCache: _o,
      useCacheRefresh: Qs,
    },
    a0 = {
      readContext: _e,
      use: Ei,
      useCallback: Hs,
      useContext: _e,
      useEffect: Cs,
      useImperativeHandle: Ls,
      useInsertionEffect: Us,
      useLayoutEffect: ws,
      useMemo: Bs,
      useReducer: To,
      useRef: zs,
      useState: function () {
        return To(Oa);
      },
      useDebugValue: xo,
      useDeferredValue: function (t, e) {
        var a = ce();
        return Qt === null ? Mo(a, t, e) : js(a, Qt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = To(Oa)[0],
          e = ce().memoizedState;
        return [typeof t == "boolean" ? t : lu(t), e];
      },
      useSyncExternalStore: hs,
      useId: Gs,
      useHostTransitionStatus: Ao,
      useFormState: As,
      useActionState: As,
      useOptimistic: function (t, e) {
        var a = ce();
        return Qt !== null
          ? bs(a, Qt, t, e)
          : ((a.baseState = t), [t, a.queue.dispatch]);
      },
      useMemoCache: _o,
      useCacheRefresh: Qs,
    },
    hn = null,
    iu = 0;
  function zi(t) {
    var e = iu;
    return ((iu += 1), hn === null && (hn = []), us(hn, t, e));
  }
  function ru(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Oi(t, e) {
    throw e.$$typeof === z
      ? Error(c(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          c(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function $s(t) {
    var e = t._init;
    return e(t._payload);
  }
  function Fs(t) {
    function e(E, T) {
      if (t) {
        var M = E.deletions;
        M === null ? ((E.deletions = [T]), (E.flags |= 16)) : M.push(T);
      }
    }
    function a(E, T) {
      if (!t) return null;
      for (; T !== null; ) (e(E, T), (T = T.sibling));
      return null;
    }
    function l(E) {
      for (var T = new Map(); E !== null; )
        (E.key !== null ? T.set(E.key, E) : T.set(E.index, E), (E = E.sibling));
      return T;
    }
    function n(E, T) {
      return ((E = xa(E, T)), (E.index = 0), (E.sibling = null), E);
    }
    function i(E, T, M) {
      return (
        (E.index = M),
        t
          ? ((M = E.alternate),
            M !== null
              ? ((M = M.index), M < T ? ((E.flags |= 67108866), T) : M)
              : ((E.flags |= 67108866), T))
          : ((E.flags |= 1048576), T)
      );
    }
    function f(E) {
      return (t && E.alternate === null && (E.flags |= 67108866), E);
    }
    function h(E, T, M, j) {
      return T === null || T.tag !== 6
        ? ((T = $r(M, E.mode, j)), (T.return = E), T)
        : ((T = n(T, M)), (T.return = E), T);
    }
    function p(E, T, M, j) {
      var at = M.type;
      return at === Q
        ? B(E, T, M.props.children, j, M.key)
        : T !== null &&
            (T.elementType === at ||
              (typeof at == "object" &&
                at !== null &&
                at.$$typeof === lt &&
                $s(at) === T.type))
          ? ((T = n(T, M.props)), ru(T, M), (T.return = E), T)
          : ((T = di(M.type, M.key, M.props, null, E.mode, j)),
            ru(T, M),
            (T.return = E),
            T);
    }
    function D(E, T, M, j) {
      return T === null ||
        T.tag !== 4 ||
        T.stateNode.containerInfo !== M.containerInfo ||
        T.stateNode.implementation !== M.implementation
        ? ((T = Fr(M, E.mode, j)), (T.return = E), T)
        : ((T = n(T, M.children || [])), (T.return = E), T);
    }
    function B(E, T, M, j, at) {
      return T === null || T.tag !== 7
        ? ((T = Rl(M, E.mode, j, at)), (T.return = E), T)
        : ((T = n(T, M)), (T.return = E), T);
    }
    function X(E, T, M) {
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return ((T = $r("" + T, E.mode, M)), (T.return = E), T);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case O:
            return (
              (M = di(T.type, T.key, T.props, null, E.mode, M)),
              ru(M, T),
              (M.return = E),
              M
            );
          case L:
            return ((T = Fr(T, E.mode, M)), (T.return = E), T);
          case lt:
            var j = T._init;
            return ((T = j(T._payload)), X(E, T, M));
        }
        if (Nt(T) || wt(T))
          return ((T = Rl(T, E.mode, M, null)), (T.return = E), T);
        if (typeof T.then == "function") return X(E, zi(T), M);
        if (T.$$typeof === q) return X(E, vi(E, T), M);
        Oi(E, T);
      }
      return null;
    }
    function U(E, T, M, j) {
      var at = T !== null ? T.key : null;
      if (
        (typeof M == "string" && M !== "") ||
        typeof M == "number" ||
        typeof M == "bigint"
      )
        return at !== null ? null : h(E, T, "" + M, j);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case O:
            return M.key === at ? p(E, T, M, j) : null;
          case L:
            return M.key === at ? D(E, T, M, j) : null;
          case lt:
            return ((at = M._init), (M = at(M._payload)), U(E, T, M, j));
        }
        if (Nt(M) || wt(M)) return at !== null ? null : B(E, T, M, j, null);
        if (typeof M.then == "function") return U(E, T, zi(M), j);
        if (M.$$typeof === q) return U(E, T, vi(E, M), j);
        Oi(E, M);
      }
      return null;
    }
    function w(E, T, M, j, at) {
      if (
        (typeof j == "string" && j !== "") ||
        typeof j == "number" ||
        typeof j == "bigint"
      )
        return ((E = E.get(M) || null), h(T, E, "" + j, at));
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case O:
            return (
              (E = E.get(j.key === null ? M : j.key) || null),
              p(T, E, j, at)
            );
          case L:
            return (
              (E = E.get(j.key === null ? M : j.key) || null),
              D(T, E, j, at)
            );
          case lt:
            var xt = j._init;
            return ((j = xt(j._payload)), w(E, T, M, j, at));
        }
        if (Nt(j) || wt(j))
          return ((E = E.get(M) || null), B(T, E, j, at, null));
        if (typeof j.then == "function") return w(E, T, M, zi(j), at);
        if (j.$$typeof === q) return w(E, T, M, vi(T, j), at);
        Oi(T, j);
      }
      return null;
    }
    function gt(E, T, M, j) {
      for (
        var at = null, xt = null, ft = T, vt = (T = 0), ye = null;
        ft !== null && vt < M.length;
        vt++
      ) {
        ft.index > vt ? ((ye = ft), (ft = null)) : (ye = ft.sibling);
        var Lt = U(E, ft, M[vt], j);
        if (Lt === null) {
          ft === null && (ft = ye);
          break;
        }
        (t && ft && Lt.alternate === null && e(E, ft),
          (T = i(Lt, T, vt)),
          xt === null ? (at = Lt) : (xt.sibling = Lt),
          (xt = Lt),
          (ft = ye));
      }
      if (vt === M.length) return (a(E, ft), Bt && Ml(E, vt), at);
      if (ft === null) {
        for (; vt < M.length; vt++)
          ((ft = X(E, M[vt], j)),
            ft !== null &&
              ((T = i(ft, T, vt)),
              xt === null ? (at = ft) : (xt.sibling = ft),
              (xt = ft)));
        return (Bt && Ml(E, vt), at);
      }
      for (ft = l(ft); vt < M.length; vt++)
        ((ye = w(ft, E, vt, M[vt], j)),
          ye !== null &&
            (t &&
              ye.alternate !== null &&
              ft.delete(ye.key === null ? vt : ye.key),
            (T = i(ye, T, vt)),
            xt === null ? (at = ye) : (xt.sibling = ye),
            (xt = ye)));
      return (
        t &&
          ft.forEach(function (cl) {
            return e(E, cl);
          }),
        Bt && Ml(E, vt),
        at
      );
    }
    function mt(E, T, M, j) {
      if (M == null) throw Error(c(151));
      for (
        var at = null,
          xt = null,
          ft = T,
          vt = (T = 0),
          ye = null,
          Lt = M.next();
        ft !== null && !Lt.done;
        vt++, Lt = M.next()
      ) {
        ft.index > vt ? ((ye = ft), (ft = null)) : (ye = ft.sibling);
        var cl = U(E, ft, Lt.value, j);
        if (cl === null) {
          ft === null && (ft = ye);
          break;
        }
        (t && ft && cl.alternate === null && e(E, ft),
          (T = i(cl, T, vt)),
          xt === null ? (at = cl) : (xt.sibling = cl),
          (xt = cl),
          (ft = ye));
      }
      if (Lt.done) return (a(E, ft), Bt && Ml(E, vt), at);
      if (ft === null) {
        for (; !Lt.done; vt++, Lt = M.next())
          ((Lt = X(E, Lt.value, j)),
            Lt !== null &&
              ((T = i(Lt, T, vt)),
              xt === null ? (at = Lt) : (xt.sibling = Lt),
              (xt = Lt)));
        return (Bt && Ml(E, vt), at);
      }
      for (ft = l(ft); !Lt.done; vt++, Lt = M.next())
        ((Lt = w(ft, E, vt, Lt.value, j)),
          Lt !== null &&
            (t &&
              Lt.alternate !== null &&
              ft.delete(Lt.key === null ? vt : Lt.key),
            (T = i(Lt, T, vt)),
            xt === null ? (at = Lt) : (xt.sibling = Lt),
            (xt = Lt)));
      return (
        t &&
          ft.forEach(function (lv) {
            return e(E, lv);
          }),
        Bt && Ml(E, vt),
        at
      );
    }
    function Zt(E, T, M, j) {
      if (
        (typeof M == "object" &&
          M !== null &&
          M.type === Q &&
          M.key === null &&
          (M = M.props.children),
        typeof M == "object" && M !== null)
      ) {
        switch (M.$$typeof) {
          case O:
            t: {
              for (var at = M.key; T !== null; ) {
                if (T.key === at) {
                  if (((at = M.type), at === Q)) {
                    if (T.tag === 7) {
                      (a(E, T.sibling),
                        (j = n(T, M.props.children)),
                        (j.return = E),
                        (E = j));
                      break t;
                    }
                  } else if (
                    T.elementType === at ||
                    (typeof at == "object" &&
                      at !== null &&
                      at.$$typeof === lt &&
                      $s(at) === T.type)
                  ) {
                    (a(E, T.sibling),
                      (j = n(T, M.props)),
                      ru(j, M),
                      (j.return = E),
                      (E = j));
                    break t;
                  }
                  a(E, T);
                  break;
                } else e(E, T);
                T = T.sibling;
              }
              M.type === Q
                ? ((j = Rl(M.props.children, E.mode, j, M.key)),
                  (j.return = E),
                  (E = j))
                : ((j = di(M.type, M.key, M.props, null, E.mode, j)),
                  ru(j, M),
                  (j.return = E),
                  (E = j));
            }
            return f(E);
          case L:
            t: {
              for (at = M.key; T !== null; ) {
                if (T.key === at)
                  if (
                    T.tag === 4 &&
                    T.stateNode.containerInfo === M.containerInfo &&
                    T.stateNode.implementation === M.implementation
                  ) {
                    (a(E, T.sibling),
                      (j = n(T, M.children || [])),
                      (j.return = E),
                      (E = j));
                    break t;
                  } else {
                    a(E, T);
                    break;
                  }
                else e(E, T);
                T = T.sibling;
              }
              ((j = Fr(M, E.mode, j)), (j.return = E), (E = j));
            }
            return f(E);
          case lt:
            return ((at = M._init), (M = at(M._payload)), Zt(E, T, M, j));
        }
        if (Nt(M)) return gt(E, T, M, j);
        if (wt(M)) {
          if (((at = wt(M)), typeof at != "function")) throw Error(c(150));
          return ((M = at.call(M)), mt(E, T, M, j));
        }
        if (typeof M.then == "function") return Zt(E, T, zi(M), j);
        if (M.$$typeof === q) return Zt(E, T, vi(E, M), j);
        Oi(E, M);
      }
      return (typeof M == "string" && M !== "") ||
        typeof M == "number" ||
        typeof M == "bigint"
        ? ((M = "" + M),
          T !== null && T.tag === 6
            ? (a(E, T.sibling), (j = n(T, M)), (j.return = E), (E = j))
            : (a(E, T), (j = $r(M, E.mode, j)), (j.return = E), (E = j)),
          f(E))
        : a(E, T);
    }
    return function (E, T, M, j) {
      try {
        iu = 0;
        var at = Zt(E, T, M, j);
        return ((hn = null), at);
      } catch (ft) {
        if (ft === Wn || ft === pi) throw ft;
        var xt = Le(29, ft, null, E.mode);
        return ((xt.lanes = j), (xt.return = E), xt);
      } finally {
      }
    };
  }
  var mn = Fs(!0),
    Ws = Fs(!1),
    Fe = Y(null),
    ha = null;
  function ka(t) {
    var e = t.alternate;
    (W(de, de.current & 1),
      W(Fe, t),
      ha === null &&
        (e === null || cn.current !== null || e.memoizedState !== null) &&
        (ha = t));
  }
  function Ps(t) {
    if (t.tag === 22) {
      if ((W(de, de.current), W(Fe, t), ha === null)) {
        var e = t.alternate;
        e !== null && e.memoizedState !== null && (ha = t);
      }
    } else $a();
  }
  function $a() {
    (W(de, de.current), W(Fe, Fe.current));
  }
  function Ca(t) {
    (P(Fe), ha === t && (ha = null), P(de));
  }
  var de = Y(0);
  function Ci(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === "$?" || bc(a))
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  function Oo(t, e, a, l) {
    ((e = t.memoizedState),
      (a = a(l, e)),
      (a = a == null ? e : b({}, e, a)),
      (t.memoizedState = a),
      t.lanes === 0 && (t.updateQueue.baseState = a));
  }
  var Co = {
    enqueueSetState: function (t, e, a) {
      t = t._reactInternals;
      var l = qe(),
        n = Za(l);
      ((n.payload = e),
        a != null && (n.callback = a),
        (e = Ka(t, n, l)),
        e !== null && (Ye(e, t, l), In(e, t, l)));
    },
    enqueueReplaceState: function (t, e, a) {
      t = t._reactInternals;
      var l = qe(),
        n = Za(l);
      ((n.tag = 1),
        (n.payload = e),
        a != null && (n.callback = a),
        (e = Ka(t, n, l)),
        e !== null && (Ye(e, t, l), In(e, t, l)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var a = qe(),
        l = Za(a);
      ((l.tag = 2),
        e != null && (l.callback = e),
        (e = Ka(t, l, a)),
        e !== null && (Ye(e, t, a), In(e, t, a)));
    },
  };
  function Is(t, e, a, l, n, i, f) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(l, i, f)
        : e.prototype && e.prototype.isPureReactComponent
          ? !Qn(a, l) || !Qn(n, i)
          : !0
    );
  }
  function td(t, e, a, l) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(a, l),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(a, l),
      e.state !== t && Co.enqueueReplaceState(e, e.state, null));
  }
  function wl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e) l !== "ref" && (a[l] = e[l]);
    }
    if ((t = t.defaultProps)) {
      a === e && (a = b({}, a));
      for (var n in t) a[n] === void 0 && (a[n] = t[n]);
    }
    return a;
  }
  var Ui =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var e = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(e)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function ed(t) {
    Ui(t);
  }
  function ad(t) {
    console.error(t);
  }
  function ld(t) {
    Ui(t);
  }
  function wi(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function nd(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Uo(t, e, a) {
    return (
      (a = Za(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        wi(t, e);
      }),
      a
    );
  }
  function ud(t) {
    return ((t = Za(t)), (t.tag = 3), t);
  }
  function id(t, e, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      ((t.payload = function () {
        return n(i);
      }),
        (t.callback = function () {
          nd(e, a, l);
        }));
    }
    var f = a.stateNode;
    f !== null &&
      typeof f.componentDidCatch == "function" &&
      (t.callback = function () {
        (nd(e, a, l),
          typeof n != "function" &&
            (el === null ? (el = new Set([this])) : el.add(this)));
        var h = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: h !== null ? h : "",
        });
      });
  }
  function l0(t, e, a, l, n) {
    if (
      ((a.flags |= 32768),
      l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((e = a.alternate),
        e !== null && kn(e, a, n, !0),
        (a = Fe.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 13:
            return (
              ha === null ? ac() : a.alternate === null && le === 0 && (le = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = n),
              l === io
                ? (a.flags |= 16384)
                : ((e = a.updateQueue),
                  e === null ? (a.updateQueue = new Set([l])) : e.add(l),
                  nc(t, l, n)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              l === io
                ? (a.flags |= 16384)
                : ((e = a.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l]),
                      }),
                      (a.updateQueue = e))
                    : ((a = e.retryQueue),
                      a === null ? (e.retryQueue = new Set([l])) : a.add(l)),
                  nc(t, l, n)),
              !1
            );
        }
        throw Error(c(435, a.tag));
      }
      return (nc(t, l, n), ac(), !1);
    }
    if (Bt)
      return (
        (e = Fe.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            l !== Ir && ((t = Error(c(422), { cause: l })), Jn(Ke(t, a))))
          : (l !== Ir && ((e = Error(c(423), { cause: l })), Jn(Ke(e, a))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (l = Ke(l, a)),
            (n = Uo(t.stateNode, l, n)),
            co(t, n),
            le !== 4 && (le = 2)),
        !1
      );
    var i = Error(c(520), { cause: l });
    if (
      ((i = Ke(i, a)),
      mu === null ? (mu = [i]) : mu.push(i),
      le !== 4 && (le = 2),
      e === null)
    )
      return !0;
    ((l = Ke(l, a)), (a = e));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (t = n & -n),
            (a.lanes |= t),
            (t = Uo(a.stateNode, l, t)),
            co(a, t),
            !1
          );
        case 1:
          if (
            ((e = a.type),
            (i = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (el === null || !el.has(i)))))
          )
            return (
              (a.flags |= 65536),
              (n &= -n),
              (a.lanes |= n),
              (n = ud(n)),
              id(n, t, a, l),
              co(a, n),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var rd = Error(c(461)),
    he = !1;
  function ge(t, e, a, l) {
    e.child = t === null ? Ws(e, null, a, l) : mn(e, t.child, a, l);
  }
  function od(t, e, a, l, n) {
    a = a.render;
    var i = e.ref;
    if ("ref" in l) {
      var f = {};
      for (var h in l) h !== "ref" && (f[h] = l[h]);
    } else f = l;
    return (
      Ol(e),
      (l = yo(t, e, a, f, i, n)),
      (h = vo()),
      t !== null && !he
        ? (go(t, e, n), Ua(t, e, n))
        : (Bt && h && Wr(e), (e.flags |= 1), ge(t, e, l, n), e.child)
    );
  }
  function cd(t, e, a, l, n) {
    if (t === null) {
      var i = a.type;
      return typeof i == "function" &&
        !kr(i) &&
        i.defaultProps === void 0 &&
        a.compare === null
        ? ((e.tag = 15), (e.type = i), fd(t, e, i, l, n))
        : ((t = di(a.type, null, l, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((i = t.child), !Yo(t, n))) {
      var f = i.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Qn), a(f, l) && t.ref === e.ref)
      )
        return Ua(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = xa(i, l)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function fd(t, e, a, l, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Qn(i, l) && t.ref === e.ref)
        if (((he = !1), (e.pendingProps = l = i), Yo(t, n)))
          (t.flags & 131072) !== 0 && (he = !0);
        else return ((e.lanes = t.lanes), Ua(t, e, n));
    }
    return wo(t, e, a, l, n);
  }
  function sd(t, e, a) {
    var l = e.pendingProps,
      n = l.children,
      i = t !== null ? t.memoizedState : null;
    if (l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (((l = i !== null ? i.baseLanes | a : a), t !== null)) {
          for (n = e.child = t.child, i = 0; n !== null; )
            ((i = i | n.lanes | n.childLanes), (n = n.sibling));
          e.childLanes = i & ~l;
        } else ((e.childLanes = 0), (e.child = null));
        return dd(t, e, l, a);
      }
      if ((a & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && gi(e, i !== null ? i.cachePool : null),
          i !== null ? fs(e, i) : so(),
          Ps(e));
      else
        return (
          (e.lanes = e.childLanes = 536870912),
          dd(t, e, i !== null ? i.baseLanes | a : a, a)
        );
    } else
      i !== null
        ? (gi(e, i.cachePool), fs(e, i), $a(), (e.memoizedState = null))
        : (t !== null && gi(e, null), so(), $a());
    return (ge(t, e, n, a), e.child);
  }
  function dd(t, e, a, l) {
    var n = uo();
    return (
      (n = n === null ? null : { parent: se._currentValue, pool: n }),
      (e.memoizedState = { baseLanes: a, cachePool: n }),
      t !== null && gi(e, null),
      so(),
      Ps(e),
      t !== null && kn(t, e, l, !0),
      null
    );
  }
  function Ni(t, e) {
    var a = e.ref;
    if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(c(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function wo(t, e, a, l, n) {
    return (
      Ol(e),
      (a = yo(t, e, a, l, void 0, n)),
      (l = vo()),
      t !== null && !he
        ? (go(t, e, n), Ua(t, e, n))
        : (Bt && l && Wr(e), (e.flags |= 1), ge(t, e, a, n), e.child)
    );
  }
  function hd(t, e, a, l, n, i) {
    return (
      Ol(e),
      (e.updateQueue = null),
      (a = ds(e, l, a, n)),
      ss(t),
      (l = vo()),
      t !== null && !he
        ? (go(t, e, i), Ua(t, e, i))
        : (Bt && l && Wr(e), (e.flags |= 1), ge(t, e, a, i), e.child)
    );
  }
  function md(t, e, a, l, n) {
    if ((Ol(e), e.stateNode === null)) {
      var i = ln,
        f = a.contextType;
      (typeof f == "object" && f !== null && (i = _e(f)),
        (i = new a(l, i)),
        (e.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Co),
        (e.stateNode = i),
        (i._reactInternals = e),
        (i = e.stateNode),
        (i.props = l),
        (i.state = e.memoizedState),
        (i.refs = {}),
        ro(e),
        (f = a.contextType),
        (i.context = typeof f == "object" && f !== null ? _e(f) : ln),
        (i.state = e.memoizedState),
        (f = a.getDerivedStateFromProps),
        typeof f == "function" && (Oo(e, a, f, l), (i.state = e.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((f = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          f !== i.state && Co.enqueueReplaceState(i, i.state, null),
          eu(e, l, i, n),
          tu(),
          (i.state = e.memoizedState)),
        typeof i.componentDidMount == "function" && (e.flags |= 4194308),
        (l = !0));
    } else if (t === null) {
      i = e.stateNode;
      var h = e.memoizedProps,
        p = wl(a, h);
      i.props = p;
      var D = i.context,
        B = a.contextType;
      ((f = ln), typeof B == "object" && B !== null && (f = _e(B)));
      var X = a.getDerivedStateFromProps;
      ((B =
        typeof X == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (h = e.pendingProps !== h),
        B ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((h || D !== f) && td(e, i, l, f)),
        (Va = !1));
      var U = e.memoizedState;
      ((i.state = U),
        eu(e, l, i, n),
        tu(),
        (D = e.memoizedState),
        h || U !== D || Va
          ? (typeof X == "function" && (Oo(e, a, X, l), (D = e.memoizedState)),
            (p = Va || Is(e, a, p, l, U, D, f))
              ? (B ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = l),
                (e.memoizedState = D)),
            (i.props = l),
            (i.state = D),
            (i.context = f),
            (l = p))
          : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
            (l = !1)));
    } else {
      ((i = e.stateNode),
        oo(t, e),
        (f = e.memoizedProps),
        (B = wl(a, f)),
        (i.props = B),
        (X = e.pendingProps),
        (U = i.context),
        (D = a.contextType),
        (p = ln),
        typeof D == "object" && D !== null && (p = _e(D)),
        (h = a.getDerivedStateFromProps),
        (D =
          typeof h == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((f !== X || U !== p) && td(e, i, l, p)),
        (Va = !1),
        (U = e.memoizedState),
        (i.state = U),
        eu(e, l, i, n),
        tu());
      var w = e.memoizedState;
      f !== X ||
      U !== w ||
      Va ||
      (t !== null && t.dependencies !== null && yi(t.dependencies))
        ? (typeof h == "function" && (Oo(e, a, h, l), (w = e.memoizedState)),
          (B =
            Va ||
            Is(e, a, B, l, U, w, p) ||
            (t !== null && t.dependencies !== null && yi(t.dependencies)))
            ? (D ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(l, w, p),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(l, w, p)),
              typeof i.componentDidUpdate == "function" && (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (f === t.memoizedProps && U === t.memoizedState) ||
                (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (f === t.memoizedProps && U === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = l),
              (e.memoizedState = w)),
          (i.props = l),
          (i.state = w),
          (i.context = p),
          (l = B))
        : (typeof i.componentDidUpdate != "function" ||
            (f === t.memoizedProps && U === t.memoizedState) ||
            (e.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (f === t.memoizedProps && U === t.memoizedState) ||
            (e.flags |= 1024),
          (l = !1));
    }
    return (
      (i = l),
      Ni(t, e),
      (l = (e.flags & 128) !== 0),
      i || l
        ? ((i = e.stateNode),
          (a =
            l && typeof a.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (e.flags |= 1),
          t !== null && l
            ? ((e.child = mn(e, t.child, null, n)),
              (e.child = mn(e, null, a, n)))
            : ge(t, e, a, n),
          (e.memoizedState = i.state),
          (t = e.child))
        : (t = Ua(t, e, n)),
      t
    );
  }
  function yd(t, e, a, l) {
    return (Kn(), (e.flags |= 256), ge(t, e, a, l), e.child);
  }
  var No = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Lo(t) {
    return { baseLanes: t, cachePool: as() };
  }
  function Ho(t, e, a) {
    return ((t = t !== null ? t.childLanes & ~a : 0), e && (t |= We), t);
  }
  function vd(t, e, a) {
    var l = e.pendingProps,
      n = !1,
      i = (e.flags & 128) !== 0,
      f;
    if (
      ((f = i) ||
        (f =
          t !== null && t.memoizedState === null ? !1 : (de.current & 2) !== 0),
      f && ((n = !0), (e.flags &= -129)),
      (f = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (Bt) {
        if ((n ? ka(e) : $a(), Bt)) {
          var h = ae,
            p;
          if ((p = h)) {
            t: {
              for (p = h, h = da; p.nodeType !== 8; ) {
                if (!h) {
                  h = null;
                  break t;
                }
                if (((p = ia(p.nextSibling)), p === null)) {
                  h = null;
                  break t;
                }
              }
              h = p;
            }
            h !== null
              ? ((e.memoizedState = {
                  dehydrated: h,
                  treeContext: xl !== null ? { id: Ma, overflow: Da } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (p = Le(18, null, null, 0)),
                (p.stateNode = h),
                (p.return = e),
                (e.child = p),
                (Re = e),
                (ae = null),
                (p = !0))
              : (p = !1);
          }
          p || Al(e);
        }
        if (
          ((h = e.memoizedState),
          h !== null && ((h = h.dehydrated), h !== null))
        )
          return (bc(h) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        Ca(e);
      }
      return (
        (h = l.children),
        (l = l.fallback),
        n
          ? ($a(),
            (n = e.mode),
            (h = Li({ mode: "hidden", children: h }, n)),
            (l = Rl(l, n, a, null)),
            (h.return = e),
            (l.return = e),
            (h.sibling = l),
            (e.child = h),
            (n = e.child),
            (n.memoizedState = Lo(a)),
            (n.childLanes = Ho(t, f, a)),
            (e.memoizedState = No),
            l)
          : (ka(e), Bo(e, h))
      );
    }
    if (
      ((p = t.memoizedState), p !== null && ((h = p.dehydrated), h !== null))
    ) {
      if (i)
        e.flags & 256
          ? (ka(e), (e.flags &= -257), (e = jo(t, e, a)))
          : e.memoizedState !== null
            ? ($a(), (e.child = t.child), (e.flags |= 128), (e = null))
            : ($a(),
              (n = l.fallback),
              (h = e.mode),
              (l = Li({ mode: "visible", children: l.children }, h)),
              (n = Rl(n, h, a, null)),
              (n.flags |= 2),
              (l.return = e),
              (n.return = e),
              (l.sibling = n),
              (e.child = l),
              mn(e, t.child, null, a),
              (l = e.child),
              (l.memoizedState = Lo(a)),
              (l.childLanes = Ho(t, f, a)),
              (e.memoizedState = No),
              (e = n));
      else if ((ka(e), bc(h))) {
        if (((f = h.nextSibling && h.nextSibling.dataset), f)) var D = f.dgst;
        ((f = D),
          (l = Error(c(419))),
          (l.stack = ""),
          (l.digest = f),
          Jn({ value: l, source: null, stack: null }),
          (e = jo(t, e, a)));
      } else if (
        (he || kn(t, e, a, !1), (f = (a & t.childLanes) !== 0), he || f)
      ) {
        if (
          ((f = kt),
          f !== null &&
            ((l = a & -a),
            (l = (l & 42) !== 0 ? 1 : Nn(l)),
            (l = (l & (f.suspendedLanes | a)) !== 0 ? 0 : l),
            l !== 0 && l !== p.retryLane))
        )
          throw ((p.retryLane = l), an(t, l), Ye(f, t, l), rd);
        (h.data === "$?" || ac(), (e = jo(t, e, a)));
      } else
        h.data === "$?"
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = p.treeContext),
            (ae = ia(h.nextSibling)),
            (Re = e),
            (Bt = !0),
            (Dl = null),
            (da = !1),
            t !== null &&
              ((ke[$e++] = Ma),
              (ke[$e++] = Da),
              (ke[$e++] = xl),
              (Ma = t.id),
              (Da = t.overflow),
              (xl = e)),
            (e = Bo(e, l.children)),
            (e.flags |= 4096));
      return e;
    }
    return n
      ? ($a(),
        (n = l.fallback),
        (h = e.mode),
        (p = t.child),
        (D = p.sibling),
        (l = xa(p, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = p.subtreeFlags & 65011712),
        D !== null ? (n = xa(D, n)) : ((n = Rl(n, h, a, null)), (n.flags |= 2)),
        (n.return = e),
        (l.return = e),
        (l.sibling = n),
        (e.child = l),
        (l = n),
        (n = e.child),
        (h = t.child.memoizedState),
        h === null
          ? (h = Lo(a))
          : ((p = h.cachePool),
            p !== null
              ? ((D = se._currentValue),
                (p = p.parent !== D ? { parent: D, pool: D } : p))
              : (p = as()),
            (h = { baseLanes: h.baseLanes | a, cachePool: p })),
        (n.memoizedState = h),
        (n.childLanes = Ho(t, f, a)),
        (e.memoizedState = No),
        l)
      : (ka(e),
        (a = t.child),
        (t = a.sibling),
        (a = xa(a, { mode: "visible", children: l.children })),
        (a.return = e),
        (a.sibling = null),
        t !== null &&
          ((f = e.deletions),
          f === null ? ((e.deletions = [t]), (e.flags |= 16)) : f.push(t)),
        (e.child = a),
        (e.memoizedState = null),
        a);
  }
  function Bo(t, e) {
    return (
      (e = Li({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Li(t, e) {
    return (
      (t = Le(22, t, null, e)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t
    );
  }
  function jo(t, e, a) {
    return (
      mn(e, t.child, null, a),
      (t = Bo(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function gd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    (l !== null && (l.lanes |= e), eo(t.return, e, a));
  }
  function qo(t, e, a, l, n) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: l,
          tail: a,
          tailMode: n,
        })
      : ((i.isBackwards = e),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = l),
        (i.tail = a),
        (i.tailMode = n));
  }
  function pd(t, e, a) {
    var l = e.pendingProps,
      n = l.revealOrder,
      i = l.tail;
    if ((ge(t, e, l.children, a), (l = de.current), (l & 2) !== 0))
      ((l = (l & 1) | 2), (e.flags |= 128));
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && gd(t, a, e);
          else if (t.tag === 19) gd(t, a, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      l &= 1;
    }
    switch ((W(de, l), n)) {
      case "forwards":
        for (a = e.child, n = null; a !== null; )
          ((t = a.alternate),
            t !== null && Ci(t) === null && (n = a),
            (a = a.sibling));
        ((a = n),
          a === null
            ? ((n = e.child), (e.child = null))
            : ((n = a.sibling), (a.sibling = null)),
          qo(e, !1, n, a, i));
        break;
      case "backwards":
        for (a = null, n = e.child, e.child = null; n !== null; ) {
          if (((t = n.alternate), t !== null && Ci(t) === null)) {
            e.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = a), (a = n), (n = t));
        }
        qo(e, !0, a, null, i);
        break;
      case "together":
        qo(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Ua(t, e, a) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (tl |= e.lanes),
      (a & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((kn(t, e, a, !1), (a & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(c(153));
    if (e.child !== null) {
      for (
        t = e.child, a = xa(t, t.pendingProps), e.child = a, a.return = e;
        t.sibling !== null;

      )
        ((t = t.sibling),
          (a = a.sibling = xa(t, t.pendingProps)),
          (a.return = e));
      a.sibling = null;
    }
    return e.child;
  }
  function Yo(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && yi(t)));
  }
  function n0(t, e, a) {
    switch (e.tag) {
      case 3:
        (Jt(e, e.stateNode.containerInfo),
          Qa(e, se, t.memoizedState.cache),
          Kn());
        break;
      case 27:
      case 5:
        ie(e);
        break;
      case 4:
        Jt(e, e.stateNode.containerInfo);
        break;
      case 10:
        Qa(e, e.type, e.memoizedProps.value);
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (ka(e), (e.flags |= 128), null)
            : (a & e.child.childLanes) !== 0
              ? vd(t, e, a)
              : (ka(e), (t = Ua(t, e, a)), t !== null ? t.sibling : null);
        ka(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (
          ((l = (a & e.childLanes) !== 0),
          l || (kn(t, e, a, !1), (l = (a & e.childLanes) !== 0)),
          n)
        ) {
          if (l) return pd(t, e, a);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          W(de, de.current),
          l)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((e.lanes = 0), sd(t, e, a));
      case 24:
        Qa(e, se, t.memoizedState.cache);
    }
    return Ua(t, e, a);
  }
  function bd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) he = !0;
      else {
        if (!Yo(t, a) && (e.flags & 128) === 0) return ((he = !1), n0(t, e, a));
        he = (t.flags & 131072) !== 0;
      }
    else ((he = !1), Bt && (e.flags & 1048576) !== 0 && $f(e, mi, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          t = e.pendingProps;
          var l = e.elementType,
            n = l._init;
          if (((l = n(l._payload)), (e.type = l), typeof l == "function"))
            kr(l)
              ? ((t = wl(l, t)), (e.tag = 1), (e = md(null, e, l, t, a)))
              : ((e.tag = 0), (e = wo(null, e, l, t, a)));
          else {
            if (l != null) {
              if (((n = l.$$typeof), n === I)) {
                ((e.tag = 11), (e = od(null, e, l, t, a)));
                break t;
              } else if (n === tt) {
                ((e.tag = 14), (e = cd(null, e, l, t, a)));
                break t;
              }
            }
            throw ((e = Ct(l) || l), Error(c(306, e, "")));
          }
        }
        return e;
      case 0:
        return wo(t, e, e.type, e.pendingProps, a);
      case 1:
        return ((l = e.type), (n = wl(l, e.pendingProps)), md(t, e, l, n, a));
      case 3:
        t: {
          if ((Jt(e, e.stateNode.containerInfo), t === null))
            throw Error(c(387));
          l = e.pendingProps;
          var i = e.memoizedState;
          ((n = i.element), oo(t, e), eu(e, l, null, a));
          var f = e.memoizedState;
          if (
            ((l = f.cache),
            Qa(e, se, l),
            l !== i.cache && ao(e, [se], a, !0),
            tu(),
            (l = f.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: l, isDehydrated: !1, cache: f.cache }),
              (e.updateQueue.baseState = i),
              (e.memoizedState = i),
              e.flags & 256)
            ) {
              e = yd(t, e, l, a);
              break t;
            } else if (l !== n) {
              ((n = Ke(Error(c(424)), e)), Jn(n), (e = yd(t, e, l, a)));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                ae = ia(t.firstChild),
                  Re = e,
                  Bt = !0,
                  Dl = null,
                  da = !0,
                  a = Ws(e, null, l, a),
                  e.child = a;
                a;

              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            }
          else {
            if ((Kn(), l === n)) {
              e = Ua(t, e, a);
              break t;
            }
            ge(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Ni(t, e),
          t === null
            ? (a = Eh(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = a)
              : Bt ||
                ((a = e.type),
                (t = e.pendingProps),
                (l = $i(yt.current).createElement(a)),
                (l[G] = e),
                (l[J] = t),
                be(l, a, t),
                pt(l),
                (e.stateNode = l))
            : (e.memoizedState = Eh(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ie(e),
          t === null &&
            Bt &&
            ((l = e.stateNode = _h(e.type, e.pendingProps, yt.current)),
            (Re = e),
            (da = !0),
            (n = ae),
            nl(e.type) ? ((_c = n), (ae = ia(l.firstChild))) : (ae = n)),
          ge(t, e, e.pendingProps.children, a),
          Ni(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            Bt &&
            ((n = l = ae) &&
              ((l = U0(l, e.type, e.pendingProps, da)),
              l !== null
                ? ((e.stateNode = l),
                  (Re = e),
                  (ae = ia(l.firstChild)),
                  (da = !1),
                  (n = !0))
                : (n = !1)),
            n || Al(e)),
          ie(e),
          (n = e.type),
          (i = e.pendingProps),
          (f = t !== null ? t.memoizedProps : null),
          (l = i.children),
          vc(n, i) ? (l = null) : f !== null && vc(n, f) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = yo(t, e, Fy, null, null, a)), (Eu._currentValue = n)),
          Ni(t, e),
          ge(t, e, l, a),
          e.child
        );
      case 6:
        return (
          t === null &&
            Bt &&
            ((t = a = ae) &&
              ((a = w0(a, e.pendingProps, da)),
              a !== null
                ? ((e.stateNode = a), (Re = e), (ae = null), (t = !0))
                : (t = !1)),
            t || Al(e)),
          null
        );
      case 13:
        return vd(t, e, a);
      case 4:
        return (
          Jt(e, e.stateNode.containerInfo),
          (l = e.pendingProps),
          t === null ? (e.child = mn(e, null, l, a)) : ge(t, e, l, a),
          e.child
        );
      case 11:
        return od(t, e, e.type, e.pendingProps, a);
      case 7:
        return (ge(t, e, e.pendingProps, a), e.child);
      case 8:
        return (ge(t, e, e.pendingProps.children, a), e.child);
      case 12:
        return (ge(t, e, e.pendingProps.children, a), e.child);
      case 10:
        return (
          (l = e.pendingProps),
          Qa(e, e.type, l.value),
          ge(t, e, l.children, a),
          e.child
        );
      case 9:
        return (
          (n = e.type._context),
          (l = e.pendingProps.children),
          Ol(e),
          (n = _e(n)),
          (l = l(n)),
          (e.flags |= 1),
          ge(t, e, l, a),
          e.child
        );
      case 14:
        return cd(t, e, e.type, e.pendingProps, a);
      case 15:
        return fd(t, e, e.type, e.pendingProps, a);
      case 19:
        return pd(t, e, a);
      case 31:
        return (
          (l = e.pendingProps),
          (a = e.mode),
          (l = { mode: l.mode, children: l.children }),
          t === null
            ? ((a = Li(l, a)),
              (a.ref = e.ref),
              (e.child = a),
              (a.return = e),
              (e = a))
            : ((a = xa(t.child, l)),
              (a.ref = e.ref),
              (e.child = a),
              (a.return = e),
              (e = a)),
          e
        );
      case 22:
        return sd(t, e, a);
      case 24:
        return (
          Ol(e),
          (l = _e(se)),
          t === null
            ? ((n = uo()),
              n === null &&
                ((n = kt),
                (i = lo()),
                (n.pooledCache = i),
                i.refCount++,
                i !== null && (n.pooledCacheLanes |= a),
                (n = i)),
              (e.memoizedState = { parent: l, cache: n }),
              ro(e),
              Qa(e, se, n))
            : ((t.lanes & a) !== 0 && (oo(t, e), eu(e, null, null, a), tu()),
              (n = t.memoizedState),
              (i = e.memoizedState),
              n.parent !== l
                ? ((n = { parent: l, cache: l }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  Qa(e, se, l))
                : ((l = i.cache),
                  Qa(e, se, l),
                  l !== n.cache && ao(e, [se], a, !0))),
          ge(t, e, e.pendingProps.children, a),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(c(156, e.tag));
  }
  function wa(t) {
    t.flags |= 4;
  }
  function _d(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Ah(e))) {
      if (
        ((e = Fe.current),
        e !== null &&
          ((Ot & 4194048) === Ot
            ? ha !== null
            : ((Ot & 62914560) !== Ot && (Ot & 536870912) === 0) || e !== ha))
      )
        throw ((Pn = io), ls);
      t.flags |= 8192;
    }
  }
  function Hi(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Fu() : 536870912), (t.lanes |= e), (pn |= e)));
  }
  function ou(t, e) {
    if (!Bt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var a = null; e !== null; )
            (e.alternate !== null && (a = e), (e = e.sibling));
          a === null ? (t.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = t.tail;
          for (var l = null; a !== null; )
            (a.alternate !== null && (l = a), (a = a.sibling));
          l === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function It(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      a = 0,
      l = 0;
    if (e)
      for (var n = t.child; n !== null; )
        ((a |= n.lanes | n.childLanes),
          (l |= n.subtreeFlags & 65011712),
          (l |= n.flags & 65011712),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null; )
        ((a |= n.lanes | n.childLanes),
          (l |= n.subtreeFlags),
          (l |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= l), (t.childLanes = a), e);
  }
  function u0(t, e, a) {
    var l = e.pendingProps;
    switch ((Pr(e), e.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (It(e), null);
      case 1:
        return (It(e), null);
      case 3:
        return (
          (a = e.stateNode),
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          za(se),
          oa(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (t === null || t.child === null) &&
            (Zn(e)
              ? wa(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Pf())),
          It(e),
          null
        );
      case 26:
        return (
          (a = e.memoizedState),
          t === null
            ? (wa(e),
              a !== null ? (It(e), _d(e, a)) : (It(e), (e.flags &= -16777217)))
            : a
              ? a !== t.memoizedState
                ? (wa(e), It(e), _d(e, a))
                : (It(e), (e.flags &= -16777217))
              : (t.memoizedProps !== l && wa(e), It(e), (e.flags &= -16777217)),
          null
        );
      case 27:
        (ea(e), (a = yt.current));
        var n = e.type;
        if (t !== null && e.stateNode != null) t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(c(166));
            return (It(e), null);
          }
          ((t = rt.current),
            Zn(e) ? Ff(e) : ((t = _h(n, l, a)), (e.stateNode = t), wa(e)));
        }
        return (It(e), null);
      case 5:
        if ((ea(e), (a = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(c(166));
            return (It(e), null);
          }
          if (((t = rt.current), Zn(e))) Ff(e);
          else {
            switch (((n = $i(yt.current)), t)) {
              case 1:
                t = n.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                t = n.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    t = n.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    t = n.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((t = n.createElement("div")),
                      (t.innerHTML = "<script><\/script>"),
                      (t = t.removeChild(t.firstChild)));
                    break;
                  case "select":
                    ((t =
                      typeof l.is == "string"
                        ? n.createElement("select", { is: l.is })
                        : n.createElement("select")),
                      l.multiple
                        ? (t.multiple = !0)
                        : l.size && (t.size = l.size));
                    break;
                  default:
                    t =
                      typeof l.is == "string"
                        ? n.createElement(a, { is: l.is })
                        : n.createElement(a);
                }
            }
            ((t[G] = e), (t[J] = l));
            t: for (n = e.child; n !== null; ) {
              if (n.tag === 5 || n.tag === 6) t.appendChild(n.stateNode);
              else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                ((n.child.return = n), (n = n.child));
                continue;
              }
              if (n === e) break t;
              for (; n.sibling === null; ) {
                if (n.return === null || n.return === e) break t;
                n = n.return;
              }
              ((n.sibling.return = n.return), (n = n.sibling));
            }
            e.stateNode = t;
            t: switch ((be(t, a, l), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!l.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && wa(e);
          }
        }
        return (It(e), (e.flags &= -16777217), null);
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== l && wa(e);
        else {
          if (typeof l != "string" && e.stateNode === null) throw Error(c(166));
          if (((t = yt.current), Zn(e))) {
            if (
              ((t = e.stateNode),
              (a = e.memoizedProps),
              (l = null),
              (n = Re),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            ((t[G] = e),
              (t = !!(
                t.nodeValue === a ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                hh(t.nodeValue, a)
              )),
              t || Al(e));
          } else ((t = $i(t).createTextNode(l)), (t[G] = e), (e.stateNode = t));
        }
        return (It(e), null);
      case 13:
        if (
          ((l = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = Zn(e)), l !== null && l.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(c(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(c(317));
              n[G] = e;
            } else
              (Kn(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (It(e), (n = !1));
          } else
            ((n = Pf()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return e.flags & 256 ? (Ca(e), e) : (Ca(e), null);
        }
        if ((Ca(e), (e.flags & 128) !== 0)) return ((e.lanes = a), e);
        if (
          ((a = l !== null), (t = t !== null && t.memoizedState !== null), a)
        ) {
          ((l = e.child),
            (n = null),
            l.alternate !== null &&
              l.alternate.memoizedState !== null &&
              l.alternate.memoizedState.cachePool !== null &&
              (n = l.alternate.memoizedState.cachePool.pool));
          var i = null;
          (l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (i = l.memoizedState.cachePool.pool),
            i !== n && (l.flags |= 2048));
        }
        return (
          a !== t && a && (e.child.flags |= 8192),
          Hi(e, e.updateQueue),
          It(e),
          null
        );
      case 4:
        return (oa(), t === null && sc(e.stateNode.containerInfo), It(e), null);
      case 10:
        return (za(e.type), It(e), null);
      case 19:
        if ((P(de), (n = e.memoizedState), n === null)) return (It(e), null);
        if (((l = (e.flags & 128) !== 0), (i = n.rendering), i === null))
          if (l) ou(n, !1);
          else {
            if (le !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((i = Ci(t)), i !== null)) {
                  for (
                    e.flags |= 128,
                      ou(n, !1),
                      t = i.updateQueue,
                      e.updateQueue = t,
                      Hi(e, t),
                      e.subtreeFlags = 0,
                      t = a,
                      a = e.child;
                    a !== null;

                  )
                    (kf(a, t), (a = a.sibling));
                  return (W(de, (de.current & 1) | 2), e.child);
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Ue() > qi &&
              ((e.flags |= 128), (l = !0), ou(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!l)
            if (((t = Ci(i)), t !== null)) {
              if (
                ((e.flags |= 128),
                (l = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Hi(e, t),
                ou(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !i.alternate &&
                  !Bt)
              )
                return (It(e), null);
            } else
              2 * Ue() - n.renderingStartTime > qi &&
                a !== 536870912 &&
                ((e.flags |= 128), (l = !0), ou(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((i.sibling = e.child), (e.child = i))
            : ((t = n.last),
              t !== null ? (t.sibling = i) : (e.child = i),
              (n.last = i));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = Ue()),
            (e.sibling = null),
            (t = de.current),
            W(de, l ? (t & 1) | 2 : t & 1),
            e)
          : (It(e), null);
      case 22:
      case 23:
        return (
          Ca(e),
          ho(),
          (l = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== l && (e.flags |= 8192)
            : l && (e.flags |= 8192),
          l
            ? (a & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (It(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : It(e),
          (a = e.updateQueue),
          a !== null && Hi(e, a.retryQueue),
          (a = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          (l = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          l !== a && (e.flags |= 2048),
          t !== null && P(Cl),
          null
        );
      case 24:
        return (
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          za(se),
          It(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(c(156, e.tag));
  }
  function i0(t, e) {
    switch ((Pr(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          za(se),
          oa(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (ea(e), null);
      case 13:
        if (
          (Ca(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(c(340));
          Kn();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (P(de), null);
      case 4:
        return (oa(), null);
      case 10:
        return (za(e.type), null);
      case 22:
      case 23:
        return (
          Ca(e),
          ho(),
          t !== null && P(Cl),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (za(se), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Sd(t, e) {
    switch ((Pr(e), e.tag)) {
      case 3:
        (za(se), oa());
        break;
      case 26:
      case 27:
      case 5:
        ea(e);
        break;
      case 4:
        oa();
        break;
      case 13:
        Ca(e);
        break;
      case 19:
        P(de);
        break;
      case 10:
        za(e.type);
        break;
      case 22:
      case 23:
        (Ca(e), ho(), t !== null && P(Cl));
        break;
      case 24:
        za(se);
    }
  }
  function cu(t, e) {
    try {
      var a = e.updateQueue,
        l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var i = a.create,
              f = a.inst;
            ((l = i()), (f.destroy = l));
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (h) {
      Kt(e, e.return, h);
    }
  }
  function Fa(t, e, a) {
    try {
      var l = e.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & t) === t) {
            var f = l.inst,
              h = f.destroy;
            if (h !== void 0) {
              ((f.destroy = void 0), (n = e));
              var p = a,
                D = h;
              try {
                D();
              } catch (B) {
                Kt(n, p, B);
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (B) {
      Kt(e, e.return, B);
    }
  }
  function Td(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        cs(e, a);
      } catch (l) {
        Kt(t, t.return, l);
      }
    }
  }
  function Ed(t, e, a) {
    ((a.props = wl(t.type, t.memoizedProps)), (a.state = t.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (l) {
      Kt(t, e, l);
    }
  }
  function fu(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? (t.refCleanup = a(l)) : (a.current = l);
      }
    } catch (n) {
      Kt(t, e, n);
    }
  }
  function ma(t, e) {
    var a = t.ref,
      l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Kt(t, e, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Kt(t, e, n);
        }
      else a.current = null;
  }
  function Rd(t) {
    var e = t.type,
      a = t.memoizedProps,
      l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? (l.src = a.src) : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Kt(t, t.return, n);
    }
  }
  function Xo(t, e, a) {
    try {
      var l = t.stateNode;
      (D0(l, t.type, a, e), (l[J] = e));
    } catch (n) {
      Kt(t, t.return, n);
    }
  }
  function xd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && nl(t.type)) ||
      t.tag === 4
    );
  }
  function Go(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || xd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && nl(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Qo(t, e, a) {
    var l = t.tag;
    if (l === 5 || l === 6)
      ((t = t.stateNode),
        e
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(t, e)
          : ((e =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            e.appendChild(t),
            (a = a._reactRootContainer),
            a != null || e.onclick !== null || (e.onclick = ki)));
    else if (
      l !== 4 &&
      (l === 27 && nl(t.type) && ((a = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (Qo(t, e, a), t = t.sibling; t !== null; )
        (Qo(t, e, a), (t = t.sibling));
  }
  function Bi(t, e, a) {
    var l = t.tag;
    if (l === 5 || l === 6)
      ((t = t.stateNode), e ? a.insertBefore(t, e) : a.appendChild(t));
    else if (
      l !== 4 &&
      (l === 27 && nl(t.type) && (a = t.stateNode), (t = t.child), t !== null)
    )
      for (Bi(t, e, a), t = t.sibling; t !== null; )
        (Bi(t, e, a), (t = t.sibling));
  }
  function Md(t) {
    var e = t.stateNode,
      a = t.memoizedProps;
    try {
      for (var l = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      (be(e, l, a), (e[G] = t), (e[J] = a));
    } catch (i) {
      Kt(t, t.return, i);
    }
  }
  var Na = !1,
    ue = !1,
    Vo = !1,
    Dd = typeof WeakSet == "function" ? WeakSet : Set,
    me = null;
  function r0(t, e) {
    if (((t = t.containerInfo), (mc = er), (t = jf(t)), Xr(t))) {
      if ("selectionStart" in t)
        var a = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          a = ((a = t.ownerDocument) && a.defaultView) || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var n = l.anchorOffset,
              i = l.focusNode;
            l = l.focusOffset;
            try {
              (a.nodeType, i.nodeType);
            } catch {
              a = null;
              break t;
            }
            var f = 0,
              h = -1,
              p = -1,
              D = 0,
              B = 0,
              X = t,
              U = null;
            e: for (;;) {
              for (
                var w;
                X !== a || (n !== 0 && X.nodeType !== 3) || (h = f + n),
                  X !== i || (l !== 0 && X.nodeType !== 3) || (p = f + l),
                  X.nodeType === 3 && (f += X.nodeValue.length),
                  (w = X.firstChild) !== null;

              )
                ((U = X), (X = w));
              for (;;) {
                if (X === t) break e;
                if (
                  (U === a && ++D === n && (h = f),
                  U === i && ++B === l && (p = f),
                  (w = X.nextSibling) !== null)
                )
                  break;
                ((X = U), (U = X.parentNode));
              }
              X = w;
            }
            a = h === -1 || p === -1 ? null : { start: h, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      yc = { focusedElem: t, selectionRange: a }, er = !1, me = e;
      me !== null;

    )
      if (
        ((e = me), (t = e.child), (e.subtreeFlags & 1024) !== 0 && t !== null)
      )
        ((t.return = e), (me = t));
      else
        for (; me !== null; ) {
          switch (((e = me), (i = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && i !== null) {
                ((t = void 0),
                  (a = e),
                  (n = i.memoizedProps),
                  (i = i.memoizedState),
                  (l = a.stateNode));
                try {
                  var gt = wl(a.type, n, a.elementType === a.type);
                  ((t = l.getSnapshotBeforeUpdate(gt, i)),
                    (l.__reactInternalSnapshotBeforeUpdate = t));
                } catch (mt) {
                  Kt(a, a.return, mt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (a = t.nodeType), a === 9)
                )
                  pc(t);
                else if (a === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      pc(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(c(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (me = t));
            break;
          }
          me = e.return;
        }
  }
  function Ad(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (Wa(t, a), l & 4 && cu(5, a));
        break;
      case 1:
        if ((Wa(t, a), l & 4))
          if (((t = a.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (f) {
              Kt(a, a.return, f);
            }
          else {
            var n = wl(a.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (f) {
              Kt(a, a.return, f);
            }
          }
        (l & 64 && Td(a), l & 512 && fu(a, a.return));
        break;
      case 3:
        if ((Wa(t, a), l & 64 && ((t = a.updateQueue), t !== null))) {
          if (((e = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            cs(t, e);
          } catch (f) {
            Kt(a, a.return, f);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Md(a);
      case 26:
      case 5:
        (Wa(t, a), e === null && l & 4 && Rd(a), l & 512 && fu(a, a.return));
        break;
      case 12:
        Wa(t, a);
        break;
      case 13:
        (Wa(t, a),
          l & 4 && Cd(t, a),
          l & 64 &&
            ((t = a.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((a = v0.bind(null, a)), N0(t, a)))));
        break;
      case 22:
        if (((l = a.memoizedState !== null || Na), !l)) {
          ((e = (e !== null && e.memoizedState !== null) || ue), (n = Na));
          var i = ue;
          ((Na = l),
            (ue = e) && !i ? Pa(t, a, (a.subtreeFlags & 8772) !== 0) : Wa(t, a),
            (Na = n),
            (ue = i));
        }
        break;
      case 30:
        break;
      default:
        Wa(t, a);
    }
  }
  function zd(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), zd(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && ct(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Ft = null,
    ze = !1;
  function La(t, e, a) {
    for (a = a.child; a !== null; ) (Od(t, e, a), (a = a.sibling));
  }
  function Od(t, e, a) {
    if (Wt && typeof Wt.onCommitFiberUnmount == "function")
      try {
        Wt.onCommitFiberUnmount(Me, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (ue || ma(a, e),
          La(t, e, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        ue || ma(a, e);
        var l = Ft,
          n = ze;
        (nl(a.type) && ((Ft = a.stateNode), (ze = !1)),
          La(t, e, a),
          bu(a.stateNode),
          (Ft = l),
          (ze = n));
        break;
      case 5:
        ue || ma(a, e);
      case 6:
        if (
          ((l = Ft),
          (n = ze),
          (Ft = null),
          La(t, e, a),
          (Ft = l),
          (ze = n),
          Ft !== null)
        )
          if (ze)
            try {
              (Ft.nodeType === 9
                ? Ft.body
                : Ft.nodeName === "HTML"
                  ? Ft.ownerDocument.body
                  : Ft
              ).removeChild(a.stateNode);
            } catch (i) {
              Kt(a, e, i);
            }
          else
            try {
              Ft.removeChild(a.stateNode);
            } catch (i) {
              Kt(a, e, i);
            }
        break;
      case 18:
        Ft !== null &&
          (ze
            ? ((t = Ft),
              ph(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                a.stateNode,
              ),
              Du(t))
            : ph(Ft, a.stateNode));
        break;
      case 4:
        ((l = Ft),
          (n = ze),
          (Ft = a.stateNode.containerInfo),
          (ze = !0),
          La(t, e, a),
          (Ft = l),
          (ze = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (ue || Fa(2, a, e), ue || Fa(4, a, e), La(t, e, a));
        break;
      case 1:
        (ue ||
          (ma(a, e),
          (l = a.stateNode),
          typeof l.componentWillUnmount == "function" && Ed(a, e, l)),
          La(t, e, a));
        break;
      case 21:
        La(t, e, a);
        break;
      case 22:
        ((ue = (l = ue) || a.memoizedState !== null), La(t, e, a), (ue = l));
        break;
      default:
        La(t, e, a);
    }
  }
  function Cd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Du(t);
      } catch (a) {
        Kt(e, e.return, a);
      }
  }
  function o0(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Dd()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Dd()),
          e
        );
      default:
        throw Error(c(435, t.tag));
    }
  }
  function Zo(t, e) {
    var a = o0(t);
    e.forEach(function (l) {
      var n = g0.bind(null, t, l);
      a.has(l) || (a.add(l), l.then(n, n));
    });
  }
  function He(t, e) {
    var a = e.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l],
          i = t,
          f = e,
          h = f;
        t: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (nl(h.type)) {
                ((Ft = h.stateNode), (ze = !1));
                break t;
              }
              break;
            case 5:
              ((Ft = h.stateNode), (ze = !1));
              break t;
            case 3:
            case 4:
              ((Ft = h.stateNode.containerInfo), (ze = !0));
              break t;
          }
          h = h.return;
        }
        if (Ft === null) throw Error(c(160));
        (Od(i, f, n),
          (Ft = null),
          (ze = !1),
          (i = n.alternate),
          i !== null && (i.return = null),
          (n.return = null));
      }
    if (e.subtreeFlags & 13878)
      for (e = e.child; e !== null; ) (Ud(e, t), (e = e.sibling));
  }
  var ua = null;
  function Ud(t, e) {
    var a = t.alternate,
      l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (He(e, t),
          Be(t),
          l & 4 && (Fa(3, t, t.return), cu(3, t), Fa(5, t, t.return)));
        break;
      case 1:
        (He(e, t),
          Be(t),
          l & 512 && (ue || a === null || ma(a, a.return)),
          l & 64 &&
            Na &&
            ((t = t.updateQueue),
            t !== null &&
              ((l = t.callbacks),
              l !== null &&
                ((a = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = a === null ? l : a.concat(l))))));
        break;
      case 26:
        var n = ua;
        if (
          (He(e, t),
          Be(t),
          l & 512 && (ue || a === null || ma(a, a.return)),
          l & 4)
        ) {
          var i = a !== null ? a.memoizedState : null;
          if (((l = t.memoizedState), a === null))
            if (l === null)
              if (t.stateNode === null) {
                t: {
                  ((l = t.type),
                    (a = t.memoizedProps),
                    (n = n.ownerDocument || n));
                  e: switch (l) {
                    case "title":
                      ((i = n.getElementsByTagName("title")[0]),
                        (!i ||
                          i[it] ||
                          i[G] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = n.createElement(l)),
                          n.head.insertBefore(
                            i,
                            n.querySelector("head > title"),
                          )),
                        be(i, l, a),
                        (i[G] = t),
                        pt(i),
                        (l = i));
                      break t;
                    case "link":
                      var f = Mh("link", "href", n).get(l + (a.href || ""));
                      if (f) {
                        for (var h = 0; h < f.length; h++)
                          if (
                            ((i = f[h]),
                            i.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              i.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              i.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              i.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            f.splice(h, 1);
                            break e;
                          }
                      }
                      ((i = n.createElement(l)),
                        be(i, l, a),
                        n.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (f = Mh("meta", "content", n).get(
                          l + (a.content || ""),
                        ))
                      ) {
                        for (h = 0; h < f.length; h++)
                          if (
                            ((i = f[h]),
                            i.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              i.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              i.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              i.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            f.splice(h, 1);
                            break e;
                          }
                      }
                      ((i = n.createElement(l)),
                        be(i, l, a),
                        n.head.appendChild(i));
                      break;
                    default:
                      throw Error(c(468, l));
                  }
                  ((i[G] = t), pt(i), (l = i));
                }
                t.stateNode = l;
              } else Dh(n, t.type, t.stateNode);
            else t.stateNode = xh(n, l, t.memoizedProps);
          else
            i !== l
              ? (i === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : i.count--,
                l === null
                  ? Dh(n, t.type, t.stateNode)
                  : xh(n, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Xo(t, t.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (He(e, t),
          Be(t),
          l & 512 && (ue || a === null || ma(a, a.return)),
          a !== null && l & 4 && Xo(t, t.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (He(e, t),
          Be(t),
          l & 512 && (ue || a === null || ma(a, a.return)),
          t.flags & 32)
        ) {
          n = t.stateNode;
          try {
            $l(n, "");
          } catch (w) {
            Kt(t, t.return, w);
          }
        }
        (l & 4 &&
          t.stateNode != null &&
          ((n = t.memoizedProps), Xo(t, n, a !== null ? a.memoizedProps : n)),
          l & 1024 && (Vo = !0));
        break;
      case 6:
        if ((He(e, t), Be(t), l & 4)) {
          if (t.stateNode === null) throw Error(c(162));
          ((l = t.memoizedProps), (a = t.stateNode));
          try {
            a.nodeValue = l;
          } catch (w) {
            Kt(t, t.return, w);
          }
        }
        break;
      case 3:
        if (
          ((Pi = null),
          (n = ua),
          (ua = Fi(e.containerInfo)),
          He(e, t),
          (ua = n),
          Be(t),
          l & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Du(e.containerInfo);
          } catch (w) {
            Kt(t, t.return, w);
          }
        Vo && ((Vo = !1), wd(t));
        break;
      case 4:
        ((l = ua),
          (ua = Fi(t.stateNode.containerInfo)),
          He(e, t),
          Be(t),
          (ua = l));
        break;
      case 12:
        (He(e, t), Be(t));
        break;
      case 13:
        (He(e, t),
          Be(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Wo = Ue()),
          l & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), Zo(t, l))));
        break;
      case 22:
        n = t.memoizedState !== null;
        var p = a !== null && a.memoizedState !== null,
          D = Na,
          B = ue;
        if (
          ((Na = D || n),
          (ue = B || p),
          He(e, t),
          (ue = B),
          (Na = D),
          Be(t),
          l & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = n ? e._visibility & -2 : e._visibility | 1,
              n && (a === null || p || Na || ue || Nl(t)),
              a = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (a === null) {
                p = a = e;
                try {
                  if (((i = p.stateNode), n))
                    ((f = i.style),
                      typeof f.setProperty == "function"
                        ? f.setProperty("display", "none", "important")
                        : (f.display = "none"));
                  else {
                    h = p.stateNode;
                    var X = p.memoizedProps.style,
                      U =
                        X != null && X.hasOwnProperty("display")
                          ? X.display
                          : null;
                    h.style.display =
                      U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (w) {
                  Kt(p, p.return, w);
                }
              }
            } else if (e.tag === 6) {
              if (a === null) {
                p = e;
                try {
                  p.stateNode.nodeValue = n ? "" : p.memoizedProps;
                } catch (w) {
                  Kt(p, p.return, w);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              (a === e && (a = null), (e = e.return));
            }
            (a === e && (a = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        l & 4 &&
          ((l = t.updateQueue),
          l !== null &&
            ((a = l.retryQueue),
            a !== null && ((l.retryQueue = null), Zo(t, a))));
        break;
      case 19:
        (He(e, t),
          Be(t),
          l & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), Zo(t, l))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (He(e, t), Be(t));
    }
  }
  function Be(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (xd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(c(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode,
              i = Go(t);
            Bi(t, i, n);
            break;
          case 5:
            var f = a.stateNode;
            a.flags & 32 && ($l(f, ""), (a.flags &= -33));
            var h = Go(t);
            Bi(t, h, f);
            break;
          case 3:
          case 4:
            var p = a.stateNode.containerInfo,
              D = Go(t);
            Qo(t, D, p);
            break;
          default:
            throw Error(c(161));
        }
      } catch (B) {
        Kt(t, t.return, B);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function wd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        (wd(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function Wa(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) (Ad(t, e.alternate, e), (e = e.sibling));
  }
  function Nl(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Fa(4, e, e.return), Nl(e));
          break;
        case 1:
          ma(e, e.return);
          var a = e.stateNode;
          (typeof a.componentWillUnmount == "function" && Ed(e, e.return, a),
            Nl(e));
          break;
        case 27:
          bu(e.stateNode);
        case 26:
        case 5:
          (ma(e, e.return), Nl(e));
          break;
        case 22:
          e.memoizedState === null && Nl(e);
          break;
        case 30:
          Nl(e);
          break;
        default:
          Nl(e);
      }
      t = t.sibling;
    }
  }
  function Pa(t, e, a) {
    for (a = a && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var l = e.alternate,
        n = t,
        i = e,
        f = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Pa(n, i, a), cu(4, i));
          break;
        case 1:
          if (
            (Pa(n, i, a),
            (l = i),
            (n = l.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (D) {
              Kt(l, l.return, D);
            }
          if (((l = i), (n = l.updateQueue), n !== null)) {
            var h = l.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  os(p[n], h);
            } catch (D) {
              Kt(l, l.return, D);
            }
          }
          (a && f & 64 && Td(i), fu(i, i.return));
          break;
        case 27:
          Md(i);
        case 26:
        case 5:
          (Pa(n, i, a), a && l === null && f & 4 && Rd(i), fu(i, i.return));
          break;
        case 12:
          Pa(n, i, a);
          break;
        case 13:
          (Pa(n, i, a), a && f & 4 && Cd(n, i));
          break;
        case 22:
          (i.memoizedState === null && Pa(n, i, a), fu(i, i.return));
          break;
        case 30:
          break;
        default:
          Pa(n, i, a);
      }
      e = e.sibling;
    }
  }
  function Ko(t, e) {
    var a = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (a = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== a && (t != null && t.refCount++, a != null && $n(a)));
  }
  function Jo(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && $n(t)));
  }
  function ya(t, e, a, l) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (Nd(t, e, a, l), (e = e.sibling));
  }
  function Nd(t, e, a, l) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (ya(t, e, a, l), n & 2048 && cu(9, e));
        break;
      case 1:
        ya(t, e, a, l);
        break;
      case 3:
        (ya(t, e, a, l),
          n & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && $n(t))));
        break;
      case 12:
        if (n & 2048) {
          (ya(t, e, a, l), (t = e.stateNode));
          try {
            var i = e.memoizedProps,
              f = i.id,
              h = i.onPostCommit;
            typeof h == "function" &&
              h(
                f,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (p) {
            Kt(e, e.return, p);
          }
        } else ya(t, e, a, l);
        break;
      case 13:
        ya(t, e, a, l);
        break;
      case 23:
        break;
      case 22:
        ((i = e.stateNode),
          (f = e.alternate),
          e.memoizedState !== null
            ? i._visibility & 2
              ? ya(t, e, a, l)
              : su(t, e)
            : i._visibility & 2
              ? ya(t, e, a, l)
              : ((i._visibility |= 2),
                yn(t, e, a, l, (e.subtreeFlags & 10256) !== 0)),
          n & 2048 && Ko(f, e));
        break;
      case 24:
        (ya(t, e, a, l), n & 2048 && Jo(e.alternate, e));
        break;
      default:
        ya(t, e, a, l);
    }
  }
  function yn(t, e, a, l, n) {
    for (n = n && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null; ) {
      var i = t,
        f = e,
        h = a,
        p = l,
        D = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          (yn(i, f, h, p, n), cu(8, f));
          break;
        case 23:
          break;
        case 22:
          var B = f.stateNode;
          (f.memoizedState !== null
            ? B._visibility & 2
              ? yn(i, f, h, p, n)
              : su(i, f)
            : ((B._visibility |= 2), yn(i, f, h, p, n)),
            n && D & 2048 && Ko(f.alternate, f));
          break;
        case 24:
          (yn(i, f, h, p, n), n && D & 2048 && Jo(f.alternate, f));
          break;
        default:
          yn(i, f, h, p, n);
      }
      e = e.sibling;
    }
  }
  function su(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t,
          l = e,
          n = l.flags;
        switch (l.tag) {
          case 22:
            (su(a, l), n & 2048 && Ko(l.alternate, l));
            break;
          case 24:
            (su(a, l), n & 2048 && Jo(l.alternate, l));
            break;
          default:
            su(a, l);
        }
        e = e.sibling;
      }
  }
  var du = 8192;
  function vn(t) {
    if (t.subtreeFlags & du)
      for (t = t.child; t !== null; ) (Ld(t), (t = t.sibling));
  }
  function Ld(t) {
    switch (t.tag) {
      case 26:
        (vn(t),
          t.flags & du &&
            t.memoizedState !== null &&
            J0(ua, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        vn(t);
        break;
      case 3:
      case 4:
        var e = ua;
        ((ua = Fi(t.stateNode.containerInfo)), vn(t), (ua = e));
        break;
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = du), (du = 16777216), vn(t), (du = e))
            : vn(t));
        break;
      default:
        vn(t);
    }
  }
  function Hd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function hu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          ((me = l), jd(l, t));
        }
      Hd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (Bd(t), (t = t.sibling));
  }
  function Bd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (hu(t), t.flags & 2048 && Fa(9, t, t.return));
        break;
      case 3:
        hu(t);
        break;
      case 12:
        hu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), ji(t))
          : hu(t);
        break;
      default:
        hu(t);
    }
  }
  function ji(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          ((me = l), jd(l, t));
        }
      Hd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Fa(8, e, e.return), ji(e));
          break;
        case 22:
          ((a = e.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), ji(e)));
          break;
        default:
          ji(e);
      }
      t = t.sibling;
    }
  }
  function jd(t, e) {
    for (; me !== null; ) {
      var a = me;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Fa(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          $n(a.memoizedState.cache);
      }
      if (((l = a.child), l !== null)) ((l.return = a), (me = l));
      else
        t: for (a = t; me !== null; ) {
          l = me;
          var n = l.sibling,
            i = l.return;
          if ((zd(l), l === a)) {
            me = null;
            break t;
          }
          if (n !== null) {
            ((n.return = i), (me = n));
            break t;
          }
          me = i;
        }
    }
  }
  var c0 = {
      getCacheForType: function (t) {
        var e = _e(se),
          a = e.data.get(t);
        return (a === void 0 && ((a = t()), e.data.set(t, a)), a);
      },
    },
    f0 = typeof WeakMap == "function" ? WeakMap : Map,
    Yt = 0,
    kt = null,
    Dt = null,
    Ot = 0,
    Xt = 0,
    je = null,
    Ia = !1,
    gn = !1,
    ko = !1,
    Ha = 0,
    le = 0,
    tl = 0,
    Ll = 0,
    $o = 0,
    We = 0,
    pn = 0,
    mu = null,
    Oe = null,
    Fo = !1,
    Wo = 0,
    qi = 1 / 0,
    Yi = null,
    el = null,
    pe = 0,
    al = null,
    bn = null,
    _n = 0,
    Po = 0,
    Io = null,
    qd = null,
    yu = 0,
    tc = null;
  function qe() {
    if ((Yt & 2) !== 0 && Ot !== 0) return Ot & -Ot;
    if (C.T !== null) {
      var t = rn;
      return t !== 0 ? t : rc();
    }
    return S();
  }
  function Yd() {
    We === 0 && (We = (Ot & 536870912) === 0 || Bt ? Zl() : 536870912);
    var t = Fe.current;
    return (t !== null && (t.flags |= 32), We);
  }
  function Ye(t, e, a) {
    (((t === kt && (Xt === 2 || Xt === 9)) || t.cancelPendingCommit !== null) &&
      (Sn(t, 0), ll(t, Ot, We, !1)),
      gl(t, a),
      ((Yt & 2) === 0 || t !== kt) &&
        (t === kt &&
          ((Yt & 2) === 0 && (Ll |= a), le === 4 && ll(t, Ot, We, !1)),
        va(t)));
  }
  function Xd(t, e, a) {
    if ((Yt & 6) !== 0) throw Error(c(327));
    var l = (!a && (e & 124) === 0 && (e & t.expiredLanes) === 0) || fa(t, e),
      n = l ? h0(t, e) : lc(t, e, !0),
      i = l;
    do {
      if (n === 0) {
        gn && !l && ll(t, e, 0, !1);
        break;
      } else {
        if (((a = t.current.alternate), i && !s0(a))) {
          ((n = lc(t, e, !1)), (i = !1));
          continue;
        }
        if (n === 2) {
          if (((i = e), t.errorRecoveryDisabledLanes & i)) var f = 0;
          else
            ((f = t.pendingLanes & -536870913),
              (f = f !== 0 ? f : f & 536870912 ? 536870912 : 0));
          if (f !== 0) {
            e = f;
            t: {
              var h = t;
              n = mu;
              var p = h.current.memoizedState.isDehydrated;
              if ((p && (Sn(h, f).flags |= 256), (f = lc(h, f, !1)), f !== 2)) {
                if (ko && !p) {
                  ((h.errorRecoveryDisabledLanes |= i), (Ll |= i), (n = 4));
                  break t;
                }
                ((i = Oe),
                  (Oe = n),
                  i !== null &&
                    (Oe === null ? (Oe = i) : Oe.push.apply(Oe, i)));
              }
              n = f;
            }
            if (((i = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Sn(t, 0), ll(t, e, 0, !0));
          break;
        }
        t: {
          switch (((l = t), (i = n), i)) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              ll(l, e, We, !Ia);
              break t;
            case 2:
              Oe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((e & 62914560) === e && ((n = Wo + 300 - Ue()), 10 < n)) {
            if ((ll(l, e, We, !Ia), vl(l, 0, !0) !== 0)) break t;
            l.timeoutHandle = vh(
              Gd.bind(null, l, a, Oe, Yi, Fo, e, We, Ll, pn, Ia, i, 2, -0, 0),
              n,
            );
            break t;
          }
          Gd(l, a, Oe, Yi, Fo, e, We, Ll, pn, Ia, i, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    va(t);
  }
  function Gd(t, e, a, l, n, i, f, h, p, D, B, X, U, w) {
    if (
      ((t.timeoutHandle = -1),
      (X = e.subtreeFlags),
      (X & 8192 || (X & 16785408) === 16785408) &&
        ((Tu = { stylesheets: null, count: 0, unsuspend: K0 }),
        Ld(e),
        (X = k0()),
        X !== null))
    ) {
      ((t.cancelPendingCommit = X(
        $d.bind(null, t, e, i, a, l, n, f, h, p, B, 1, U, w),
      )),
        ll(t, i, f, !D));
      return;
    }
    $d(t, e, i, a, l, n, f, h, p);
  }
  function s0(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        e.flags & 16384 &&
        ((a = e.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var l = 0; l < a.length; l++) {
          var n = a[l],
            i = n.getSnapshot;
          n = n.value;
          try {
            if (!Ne(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = e.child), e.subtreeFlags & 16384 && a !== null))
        ((a.return = e), (e = a));
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function ll(t, e, a, l) {
    ((e &= ~$o),
      (e &= ~Ll),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      l && (t.warmLanes |= e),
      (l = t.expirationTimes));
    for (var n = e; 0 < n; ) {
      var i = 31 - ve(n),
        f = 1 << i;
      ((l[i] = -1), (n &= ~f));
    }
    a !== 0 && pl(t, a, e);
  }
  function Xi() {
    return (Yt & 6) === 0 ? (vu(0), !1) : !0;
  }
  function ec() {
    if (Dt !== null) {
      if (Xt === 0) var t = Dt.return;
      else ((t = Dt), (Aa = zl = null), po(t), (hn = null), (iu = 0), (t = Dt));
      for (; t !== null; ) (Sd(t.alternate, t), (t = t.return));
      Dt = null;
    }
  }
  function Sn(t, e) {
    var a = t.timeoutHandle;
    (a !== -1 && ((t.timeoutHandle = -1), z0(a)),
      (a = t.cancelPendingCommit),
      a !== null && ((t.cancelPendingCommit = null), a()),
      ec(),
      (kt = t),
      (Dt = a = xa(t.current, null)),
      (Ot = e),
      (Xt = 0),
      (je = null),
      (Ia = !1),
      (gn = fa(t, e)),
      (ko = !1),
      (pn = We = $o = Ll = tl = le = 0),
      (Oe = mu = null),
      (Fo = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - ve(l),
          i = 1 << n;
        ((e |= t[n]), (l &= ~i));
      }
    return ((Ha = e), ci(), a);
  }
  function Qd(t, e) {
    ((Tt = null),
      (C.H = Ai),
      e === Wn || e === pi
        ? ((e = is()), (Xt = 3))
        : e === ls
          ? ((e = is()), (Xt = 4))
          : (Xt =
              e === rd
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (je = e),
      Dt === null && ((le = 1), wi(t, Ke(e, t.current))));
  }
  function Vd() {
    var t = C.H;
    return ((C.H = Ai), t === null ? Ai : t);
  }
  function Zd() {
    var t = C.A;
    return ((C.A = c0), t);
  }
  function ac() {
    ((le = 4),
      Ia || ((Ot & 4194048) !== Ot && Fe.current !== null) || (gn = !0),
      ((tl & 134217727) === 0 && (Ll & 134217727) === 0) ||
        kt === null ||
        ll(kt, Ot, We, !1));
  }
  function lc(t, e, a) {
    var l = Yt;
    Yt |= 2;
    var n = Vd(),
      i = Zd();
    ((kt !== t || Ot !== e) && ((Yi = null), Sn(t, e)), (e = !1));
    var f = le;
    t: do
      try {
        if (Xt !== 0 && Dt !== null) {
          var h = Dt,
            p = je;
          switch (Xt) {
            case 8:
              (ec(), (f = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Fe.current === null && (e = !0);
              var D = Xt;
              if (((Xt = 0), (je = null), Tn(t, h, p, D), a && gn)) {
                f = 0;
                break t;
              }
              break;
            default:
              ((D = Xt), (Xt = 0), (je = null), Tn(t, h, p, D));
          }
        }
        (d0(), (f = le));
        break;
      } catch (B) {
        Qd(t, B);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (Aa = zl = null),
      (Yt = l),
      (C.H = n),
      (C.A = i),
      Dt === null && ((kt = null), (Ot = 0), ci()),
      f
    );
  }
  function d0() {
    for (; Dt !== null; ) Kd(Dt);
  }
  function h0(t, e) {
    var a = Yt;
    Yt |= 2;
    var l = Vd(),
      n = Zd();
    kt !== t || Ot !== e
      ? ((Yi = null), (qi = Ue() + 500), Sn(t, e))
      : (gn = fa(t, e));
    t: do
      try {
        if (Xt !== 0 && Dt !== null) {
          e = Dt;
          var i = je;
          e: switch (Xt) {
            case 1:
              ((Xt = 0), (je = null), Tn(t, e, i, 1));
              break;
            case 2:
            case 9:
              if (ns(i)) {
                ((Xt = 0), (je = null), Jd(e));
                break;
              }
              ((e = function () {
                ((Xt !== 2 && Xt !== 9) || kt !== t || (Xt = 7), va(t));
              }),
                i.then(e, e));
              break t;
            case 3:
              Xt = 7;
              break t;
            case 4:
              Xt = 5;
              break t;
            case 7:
              ns(i)
                ? ((Xt = 0), (je = null), Jd(e))
                : ((Xt = 0), (je = null), Tn(t, e, i, 7));
              break;
            case 5:
              var f = null;
              switch (Dt.tag) {
                case 26:
                  f = Dt.memoizedState;
                case 5:
                case 27:
                  var h = Dt;
                  if (!f || Ah(f)) {
                    ((Xt = 0), (je = null));
                    var p = h.sibling;
                    if (p !== null) Dt = p;
                    else {
                      var D = h.return;
                      D !== null ? ((Dt = D), Gi(D)) : (Dt = null);
                    }
                    break e;
                  }
              }
              ((Xt = 0), (je = null), Tn(t, e, i, 5));
              break;
            case 6:
              ((Xt = 0), (je = null), Tn(t, e, i, 6));
              break;
            case 8:
              (ec(), (le = 6));
              break t;
            default:
              throw Error(c(462));
          }
        }
        m0();
        break;
      } catch (B) {
        Qd(t, B);
      }
    while (!0);
    return (
      (Aa = zl = null),
      (C.H = l),
      (C.A = n),
      (Yt = a),
      Dt !== null ? 0 : ((kt = null), (Ot = 0), ci(), le)
    );
  }
  function m0() {
    for (; Dt !== null && !Tr(); ) Kd(Dt);
  }
  function Kd(t) {
    var e = bd(t.alternate, t, Ha);
    ((t.memoizedProps = t.pendingProps), e === null ? Gi(t) : (Dt = e));
  }
  function Jd(t) {
    var e = t,
      a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = hd(a, e, e.pendingProps, e.type, void 0, Ot);
        break;
      case 11:
        e = hd(a, e, e.pendingProps, e.type.render, e.ref, Ot);
        break;
      case 5:
        po(e);
      default:
        (Sd(a, e), (e = Dt = kf(e, Ha)), (e = bd(a, e, Ha)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Gi(t) : (Dt = e));
  }
  function Tn(t, e, a, l) {
    ((Aa = zl = null), po(e), (hn = null), (iu = 0));
    var n = e.return;
    try {
      if (l0(t, n, e, a, Ot)) {
        ((le = 1), wi(t, Ke(a, t.current)), (Dt = null));
        return;
      }
    } catch (i) {
      if (n !== null) throw ((Dt = n), i);
      ((le = 1), wi(t, Ke(a, t.current)), (Dt = null));
      return;
    }
    e.flags & 32768
      ? (Bt || l === 1
          ? (t = !0)
          : gn || (Ot & 536870912) !== 0
            ? (t = !1)
            : ((Ia = t = !0),
              (l === 2 || l === 9 || l === 3 || l === 6) &&
                ((l = Fe.current),
                l !== null && l.tag === 13 && (l.flags |= 16384))),
        kd(e, t))
      : Gi(e);
  }
  function Gi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        kd(e, Ia);
        return;
      }
      t = e.return;
      var a = u0(e.alternate, e, Ha);
      if (a !== null) {
        Dt = a;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        Dt = e;
        return;
      }
      Dt = e = t;
    } while (e !== null);
    le === 0 && (le = 5);
  }
  function kd(t, e) {
    do {
      var a = i0(t.alternate, t);
      if (a !== null) {
        ((a.flags &= 32767), (Dt = a));
        return;
      }
      if (
        ((a = t.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        Dt = t;
        return;
      }
      Dt = t = a;
    } while (t !== null);
    ((le = 6), (Dt = null));
  }
  function $d(t, e, a, l, n, i, f, h, p) {
    t.cancelPendingCommit = null;
    do Qi();
    while (pe !== 0);
    if ((Yt & 6) !== 0) throw Error(c(327));
    if (e !== null) {
      if (e === t.current) throw Error(c(177));
      if (
        ((i = e.lanes | e.childLanes),
        (i |= Kr),
        Wu(t, a, i, f, h, p),
        t === kt && ((Dt = kt = null), (Ot = 0)),
        (bn = e),
        (al = t),
        (_n = a),
        (Po = i),
        (Io = n),
        (qd = l),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            p0(Vl, function () {
              return (th(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (l = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || l)
      ) {
        ((l = C.T), (C.T = null), (n = $.p), ($.p = 2), (f = Yt), (Yt |= 4));
        try {
          r0(t, e, a);
        } finally {
          ((Yt = f), ($.p = n), (C.T = l));
        }
      }
      ((pe = 1), Fd(), Wd(), Pd());
    }
  }
  function Fd() {
    if (pe === 1) {
      pe = 0;
      var t = al,
        e = bn,
        a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        ((a = C.T), (C.T = null));
        var l = $.p;
        $.p = 2;
        var n = Yt;
        Yt |= 4;
        try {
          Ud(e, t);
          var i = yc,
            f = jf(t.containerInfo),
            h = i.focusedElem,
            p = i.selectionRange;
          if (
            f !== h &&
            h &&
            h.ownerDocument &&
            Bf(h.ownerDocument.documentElement, h)
          ) {
            if (p !== null && Xr(h)) {
              var D = p.start,
                B = p.end;
              if ((B === void 0 && (B = D), "selectionStart" in h))
                ((h.selectionStart = D),
                  (h.selectionEnd = Math.min(B, h.value.length)));
              else {
                var X = h.ownerDocument || document,
                  U = (X && X.defaultView) || window;
                if (U.getSelection) {
                  var w = U.getSelection(),
                    gt = h.textContent.length,
                    mt = Math.min(p.start, gt),
                    Zt = p.end === void 0 ? mt : Math.min(p.end, gt);
                  !w.extend && mt > Zt && ((f = Zt), (Zt = mt), (mt = f));
                  var E = Hf(h, mt),
                    T = Hf(h, Zt);
                  if (
                    E &&
                    T &&
                    (w.rangeCount !== 1 ||
                      w.anchorNode !== E.node ||
                      w.anchorOffset !== E.offset ||
                      w.focusNode !== T.node ||
                      w.focusOffset !== T.offset)
                  ) {
                    var M = X.createRange();
                    (M.setStart(E.node, E.offset),
                      w.removeAllRanges(),
                      mt > Zt
                        ? (w.addRange(M), w.extend(T.node, T.offset))
                        : (M.setEnd(T.node, T.offset), w.addRange(M)));
                  }
                }
              }
            }
            for (X = [], w = h; (w = w.parentNode); )
              w.nodeType === 1 &&
                X.push({ element: w, left: w.scrollLeft, top: w.scrollTop });
            for (
              typeof h.focus == "function" && h.focus(), h = 0;
              h < X.length;
              h++
            ) {
              var j = X[h];
              ((j.element.scrollLeft = j.left), (j.element.scrollTop = j.top));
            }
          }
          ((er = !!mc), (yc = mc = null));
        } finally {
          ((Yt = n), ($.p = l), (C.T = a));
        }
      }
      ((t.current = e), (pe = 2));
    }
  }
  function Wd() {
    if (pe === 2) {
      pe = 0;
      var t = al,
        e = bn,
        a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        ((a = C.T), (C.T = null));
        var l = $.p;
        $.p = 2;
        var n = Yt;
        Yt |= 4;
        try {
          Ad(t, e.alternate, e);
        } finally {
          ((Yt = n), ($.p = l), (C.T = a));
        }
      }
      pe = 3;
    }
  }
  function Pd() {
    if (pe === 4 || pe === 3) {
      ((pe = 0), Er());
      var t = al,
        e = bn,
        a = _n,
        l = qd;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (pe = 5)
        : ((pe = 0), (bn = al = null), Id(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (
        (n === 0 && (el = null),
        Ln(a),
        (e = e.stateNode),
        Wt && typeof Wt.onCommitFiberRoot == "function")
      )
        try {
          Wt.onCommitFiberRoot(Me, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        ((e = C.T), (n = $.p), ($.p = 2), (C.T = null));
        try {
          for (var i = t.onRecoverableError, f = 0; f < l.length; f++) {
            var h = l[f];
            i(h.value, { componentStack: h.stack });
          }
        } finally {
          ((C.T = e), ($.p = n));
        }
      }
      ((_n & 3) !== 0 && Qi(),
        va(t),
        (n = t.pendingLanes),
        (a & 4194090) !== 0 && (n & 42) !== 0
          ? t === tc
            ? yu++
            : ((yu = 0), (tc = t))
          : (yu = 0),
        vu(0));
    }
  }
  function Id(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), $n(e)));
  }
  function Qi(t) {
    return (Fd(), Wd(), Pd(), th());
  }
  function th() {
    if (pe !== 5) return !1;
    var t = al,
      e = Po;
    Po = 0;
    var a = Ln(_n),
      l = C.T,
      n = $.p;
    try {
      (($.p = 32 > a ? 32 : a), (C.T = null), (a = Io), (Io = null));
      var i = al,
        f = _n;
      if (((pe = 0), (bn = al = null), (_n = 0), (Yt & 6) !== 0))
        throw Error(c(331));
      var h = Yt;
      if (
        ((Yt |= 4),
        Bd(i.current),
        Nd(i, i.current, f, a),
        (Yt = h),
        vu(0, !1),
        Wt && typeof Wt.onPostCommitFiberRoot == "function")
      )
        try {
          Wt.onPostCommitFiberRoot(Me, i);
        } catch {}
      return !0;
    } finally {
      (($.p = n), (C.T = l), Id(t, e));
    }
  }
  function eh(t, e, a) {
    ((e = Ke(a, e)),
      (e = Uo(t.stateNode, e, 2)),
      (t = Ka(t, e, 2)),
      t !== null && (gl(t, 2), va(t)));
  }
  function Kt(t, e, a) {
    if (t.tag === 3) eh(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          eh(e, t, a);
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (el === null || !el.has(l)))
          ) {
            ((t = Ke(a, t)),
              (a = ud(2)),
              (l = Ka(e, a, 2)),
              l !== null && (id(a, l, e, t), gl(l, 2), va(l)));
            break;
          }
        }
        e = e.return;
      }
  }
  function nc(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new f0();
      var n = new Set();
      l.set(e, n);
    } else ((n = l.get(e)), n === void 0 && ((n = new Set()), l.set(e, n)));
    n.has(a) ||
      ((ko = !0), n.add(a), (t = y0.bind(null, t, e, a)), e.then(t, t));
  }
  function y0(t, e, a) {
    var l = t.pingCache;
    (l !== null && l.delete(e),
      (t.pingedLanes |= t.suspendedLanes & a),
      (t.warmLanes &= ~a),
      kt === t &&
        (Ot & a) === a &&
        (le === 4 || (le === 3 && (Ot & 62914560) === Ot && 300 > Ue() - Wo)
          ? (Yt & 2) === 0 && Sn(t, 0)
          : ($o |= a),
        pn === Ot && (pn = 0)),
      va(t));
  }
  function ah(t, e) {
    (e === 0 && (e = Fu()), (t = an(t, e)), t !== null && (gl(t, e), va(t)));
  }
  function v0(t) {
    var e = t.memoizedState,
      a = 0;
    (e !== null && (a = e.retryLane), ah(t, a));
  }
  function g0(t, e) {
    var a = 0;
    switch (t.tag) {
      case 13:
        var l = t.stateNode,
          n = t.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    (l !== null && l.delete(e), ah(t, a));
  }
  function p0(t, e) {
    return Un(t, e);
  }
  var Vi = null,
    En = null,
    uc = !1,
    Zi = !1,
    ic = !1,
    Hl = 0;
  function va(t) {
    (t !== En &&
      t.next === null &&
      (En === null ? (Vi = En = t) : (En = En.next = t)),
      (Zi = !0),
      uc || ((uc = !0), _0()));
  }
  function vu(t, e) {
    if (!ic && Zi) {
      ic = !0;
      do
        for (var a = !1, l = Vi; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var f = l.suspendedLanes,
                h = l.pingedLanes;
              ((i = (1 << (31 - ve(42 | t) + 1)) - 1),
                (i &= n & ~(f & ~h)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((a = !0), ih(l, i));
          } else
            ((i = Ot),
              (i = vl(
                l,
                l === kt ? i : 0,
                l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || fa(l, i) || ((a = !0), ih(l, i)));
          l = l.next;
        }
      while (a);
      ic = !1;
    }
  }
  function b0() {
    lh();
  }
  function lh() {
    Zi = uc = !1;
    var t = 0;
    Hl !== 0 && (A0() && (t = Hl), (Hl = 0));
    for (var e = Ue(), a = null, l = Vi; l !== null; ) {
      var n = l.next,
        i = nh(l, e);
      (i === 0
        ? ((l.next = null),
          a === null ? (Vi = n) : (a.next = n),
          n === null && (En = a))
        : ((a = l), (t !== 0 || (i & 3) !== 0) && (Zi = !0)),
        (l = n));
    }
    vu(t);
  }
  function nh(t, e) {
    for (
      var a = t.suspendedLanes,
        l = t.pingedLanes,
        n = t.expirationTimes,
        i = t.pendingLanes & -62914561;
      0 < i;

    ) {
      var f = 31 - ve(i),
        h = 1 << f,
        p = n[f];
      (p === -1
        ? ((h & a) === 0 || (h & l) !== 0) && (n[f] = $u(h, e))
        : p <= e && (t.expiredLanes |= h),
        (i &= ~h));
    }
    if (
      ((e = kt),
      (a = Ot),
      (a = vl(
        t,
        t === e ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (l = t.callbackNode),
      a === 0 ||
        (t === e && (Xt === 2 || Xt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && aa(l),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((a & 3) === 0 || fa(t, a)) {
      if (((e = a & -a), e === t.callbackPriority)) return e;
      switch ((l !== null && aa(l), Ln(a))) {
        case 2:
        case 8:
          a = Ku;
          break;
        case 32:
          a = Vl;
          break;
        case 268435456:
          a = qa;
          break;
        default:
          a = Vl;
      }
      return (
        (l = uh.bind(null, t)),
        (a = Un(a, l)),
        (t.callbackPriority = e),
        (t.callbackNode = a),
        e
      );
    }
    return (
      l !== null && l !== null && aa(l),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function uh(t, e) {
    if (pe !== 0 && pe !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var a = t.callbackNode;
    if (Qi() && t.callbackNode !== a) return null;
    var l = Ot;
    return (
      (l = vl(
        t,
        t === kt ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      l === 0
        ? null
        : (Xd(t, l, e),
          nh(t, Ue()),
          t.callbackNode != null && t.callbackNode === a
            ? uh.bind(null, t)
            : null)
    );
  }
  function ih(t, e) {
    if (Qi()) return null;
    Xd(t, e, !0);
  }
  function _0() {
    O0(function () {
      (Yt & 6) !== 0 ? Un(Zu, b0) : lh();
    });
  }
  function rc() {
    return (Hl === 0 && (Hl = Zl()), Hl);
  }
  function rh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : ai("" + t);
  }
  function oh(t, e) {
    var a = e.ownerDocument.createElement("input");
    return (
      (a.name = e.name),
      (a.value = e.value),
      t.id && a.setAttribute("form", t.id),
      e.parentNode.insertBefore(a, e),
      (t = new FormData(t)),
      a.parentNode.removeChild(a),
      t
    );
  }
  function S0(t, e, a, l, n) {
    if (e === "submit" && a && a.stateNode === n) {
      var i = rh((n[J] || null).action),
        f = l.submitter;
      f &&
        ((e = (e = f[J] || null)
          ? rh(e.formAction)
          : f.getAttribute("formAction")),
        e !== null && ((i = e), (f = null)));
      var h = new ii("action", "action", null, l, n);
      t.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (Hl !== 0) {
                  var p = f ? oh(n, f) : new FormData(n);
                  Do(
                    a,
                    { pending: !0, data: p, method: n.method, action: i },
                    null,
                    p,
                  );
                }
              } else
                typeof i == "function" &&
                  (h.preventDefault(),
                  (p = f ? oh(n, f) : new FormData(n)),
                  Do(
                    a,
                    { pending: !0, data: p, method: n.method, action: i },
                    i,
                    p,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var oc = 0; oc < Zr.length; oc++) {
    var cc = Zr[oc],
      T0 = cc.toLowerCase(),
      E0 = cc[0].toUpperCase() + cc.slice(1);
    na(T0, "on" + E0);
  }
  (na(Xf, "onAnimationEnd"),
    na(Gf, "onAnimationIteration"),
    na(Qf, "onAnimationStart"),
    na("dblclick", "onDoubleClick"),
    na("focusin", "onFocus"),
    na("focusout", "onBlur"),
    na(Yy, "onTransitionRun"),
    na(Xy, "onTransitionStart"),
    na(Gy, "onTransitionCancel"),
    na(Vf, "onTransitionEnd"),
    Ee("onMouseEnter", ["mouseout", "mouseover"]),
    Ee("onMouseLeave", ["mouseout", "mouseover"]),
    Ee("onPointerEnter", ["pointerout", "pointerover"]),
    Ee("onPointerLeave", ["pointerout", "pointerover"]),
    we(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    we(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    we("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    we(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    we(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    we(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var gu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    R0 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(gu),
    );
  function ch(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a],
        n = l.event;
      l = l.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var f = l.length - 1; 0 <= f; f--) {
            var h = l[f],
              p = h.instance,
              D = h.currentTarget;
            if (((h = h.listener), p !== i && n.isPropagationStopped()))
              break t;
            ((i = h), (n.currentTarget = D));
            try {
              i(n);
            } catch (B) {
              Ui(B);
            }
            ((n.currentTarget = null), (i = p));
          }
        else
          for (f = 0; f < l.length; f++) {
            if (
              ((h = l[f]),
              (p = h.instance),
              (D = h.currentTarget),
              (h = h.listener),
              p !== i && n.isPropagationStopped())
            )
              break t;
            ((i = h), (n.currentTarget = D));
            try {
              i(n);
            } catch (B) {
              Ui(B);
            }
            ((n.currentTarget = null), (i = p));
          }
      }
    }
  }
  function At(t, e) {
    var a = e[ot];
    a === void 0 && (a = e[ot] = new Set());
    var l = t + "__bubble";
    a.has(l) || (fh(e, t, 2, !1), a.add(l));
  }
  function fc(t, e, a) {
    var l = 0;
    (e && (l |= 4), fh(a, t, l, e));
  }
  var Ki = "_reactListening" + Math.random().toString(36).slice(2);
  function sc(t) {
    if (!t[Ki]) {
      ((t[Ki] = !0),
        Gt.forEach(function (a) {
          a !== "selectionchange" && (R0.has(a) || fc(a, !1, t), fc(a, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ki] || ((e[Ki] = !0), fc("selectionchange", !1, e));
    }
  }
  function fh(t, e, a, l) {
    switch (Nh(e)) {
      case 2:
        var n = W0;
        break;
      case 8:
        n = P0;
        break;
      default:
        n = xc;
    }
    ((a = n.bind(null, e, a, t)),
      (n = void 0),
      !Ur ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      l
        ? n !== void 0
          ? t.addEventListener(e, a, { capture: !0, passive: n })
          : t.addEventListener(e, a, !0)
        : n !== void 0
          ? t.addEventListener(e, a, { passive: n })
          : t.addEventListener(e, a, !1));
  }
  function dc(t, e, a, l, n) {
    var i = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (;;) {
        if (l === null) return;
        var f = l.tag;
        if (f === 3 || f === 4) {
          var h = l.stateNode.containerInfo;
          if (h === n) break;
          if (f === 4)
            for (f = l.return; f !== null; ) {
              var p = f.tag;
              if ((p === 3 || p === 4) && f.stateNode.containerInfo === n)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (((f = _t(h)), f === null)) return;
            if (((p = f.tag), p === 5 || p === 6 || p === 26 || p === 27)) {
              l = i = f;
              continue t;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    gf(function () {
      var D = i,
        B = Or(a),
        X = [];
      t: {
        var U = Zf.get(t);
        if (U !== void 0) {
          var w = ii,
            gt = t;
          switch (t) {
            case "keypress":
              if (ni(a) === 0) break t;
            case "keydown":
            case "keyup":
              w = py;
              break;
            case "focusin":
              ((gt = "focus"), (w = Hr));
              break;
            case "focusout":
              ((gt = "blur"), (w = Hr));
              break;
            case "beforeblur":
            case "afterblur":
              w = Hr;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              w = _f;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = iy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = Sy;
              break;
            case Xf:
            case Gf:
            case Qf:
              w = cy;
              break;
            case Vf:
              w = Ey;
              break;
            case "scroll":
            case "scrollend":
              w = ny;
              break;
            case "wheel":
              w = xy;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = sy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = Tf;
              break;
            case "toggle":
            case "beforetoggle":
              w = Dy;
          }
          var mt = (e & 4) !== 0,
            Zt = !mt && (t === "scroll" || t === "scrollend"),
            E = mt ? (U !== null ? U + "Capture" : null) : U;
          mt = [];
          for (var T = D, M; T !== null; ) {
            var j = T;
            if (
              ((M = j.stateNode),
              (j = j.tag),
              (j !== 5 && j !== 26 && j !== 27) ||
                M === null ||
                E === null ||
                ((j = Hn(T, E)), j != null && mt.push(pu(T, j, M))),
              Zt)
            )
              break;
            T = T.return;
          }
          0 < mt.length &&
            ((U = new w(U, gt, null, a, B)),
            X.push({ event: U, listeners: mt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((U = t === "mouseover" || t === "pointerover"),
            (w = t === "mouseout" || t === "pointerout"),
            U &&
              a !== zr &&
              (gt = a.relatedTarget || a.fromElement) &&
              (_t(gt) || gt[nt]))
          )
            break t;
          if (
            (w || U) &&
            ((U =
              B.window === B
                ? B
                : (U = B.ownerDocument)
                  ? U.defaultView || U.parentWindow
                  : window),
            w
              ? ((gt = a.relatedTarget || a.toElement),
                (w = D),
                (gt = gt ? _t(gt) : null),
                gt !== null &&
                  ((Zt = d(gt)),
                  (mt = gt.tag),
                  gt !== Zt || (mt !== 5 && mt !== 27 && mt !== 6)) &&
                  (gt = null))
              : ((w = null), (gt = D)),
            w !== gt)
          ) {
            if (
              ((mt = _f),
              (j = "onMouseLeave"),
              (E = "onMouseEnter"),
              (T = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((mt = Tf),
                (j = "onPointerLeave"),
                (E = "onPointerEnter"),
                (T = "pointer")),
              (Zt = w == null ? U : te(w)),
              (M = gt == null ? U : te(gt)),
              (U = new mt(j, T + "leave", w, a, B)),
              (U.target = Zt),
              (U.relatedTarget = M),
              (j = null),
              _t(B) === D &&
                ((mt = new mt(E, T + "enter", gt, a, B)),
                (mt.target = M),
                (mt.relatedTarget = Zt),
                (j = mt)),
              (Zt = j),
              w && gt)
            )
              e: {
                for (mt = w, E = gt, T = 0, M = mt; M; M = Rn(M)) T++;
                for (M = 0, j = E; j; j = Rn(j)) M++;
                for (; 0 < T - M; ) ((mt = Rn(mt)), T--);
                for (; 0 < M - T; ) ((E = Rn(E)), M--);
                for (; T--; ) {
                  if (mt === E || (E !== null && mt === E.alternate)) break e;
                  ((mt = Rn(mt)), (E = Rn(E)));
                }
                mt = null;
              }
            else mt = null;
            (w !== null && sh(X, U, w, mt, !1),
              gt !== null && Zt !== null && sh(X, Zt, gt, mt, !0));
          }
        }
        t: {
          if (
            ((U = D ? te(D) : window),
            (w = U.nodeName && U.nodeName.toLowerCase()),
            w === "select" || (w === "input" && U.type === "file"))
          )
            var at = Of;
          else if (Af(U))
            if (Cf) at = By;
            else {
              at = Ly;
              var xt = Ny;
            }
          else
            ((w = U.nodeName),
              !w ||
              w.toLowerCase() !== "input" ||
              (U.type !== "checkbox" && U.type !== "radio")
                ? D && Ar(D.elementType) && (at = Of)
                : (at = Hy));
          if (at && (at = at(t, D))) {
            zf(X, at, a, B);
            break t;
          }
          (xt && xt(t, U, D),
            t === "focusout" &&
              D &&
              U.type === "number" &&
              D.memoizedProps.value != null &&
              Dr(U, "number", U.value));
        }
        switch (((xt = D ? te(D) : window), t)) {
          case "focusin":
            (Af(xt) || xt.contentEditable === "true") &&
              ((Il = xt), (Gr = D), (Vn = null));
            break;
          case "focusout":
            Vn = Gr = Il = null;
            break;
          case "mousedown":
            Qr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Qr = !1), qf(X, a, B));
            break;
          case "selectionchange":
            if (qy) break;
          case "keydown":
          case "keyup":
            qf(X, a, B);
        }
        var ft;
        if (jr)
          t: {
            switch (t) {
              case "compositionstart":
                var vt = "onCompositionStart";
                break t;
              case "compositionend":
                vt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                vt = "onCompositionUpdate";
                break t;
            }
            vt = void 0;
          }
        else
          Pl
            ? Mf(t, a) && (vt = "onCompositionEnd")
            : t === "keydown" &&
              a.keyCode === 229 &&
              (vt = "onCompositionStart");
        (vt &&
          (Ef &&
            a.locale !== "ko" &&
            (Pl || vt !== "onCompositionStart"
              ? vt === "onCompositionEnd" && Pl && (ft = pf())
              : ((Ga = B),
                (wr = "value" in Ga ? Ga.value : Ga.textContent),
                (Pl = !0))),
          (xt = Ji(D, vt)),
          0 < xt.length &&
            ((vt = new Sf(vt, t, null, a, B)),
            X.push({ event: vt, listeners: xt }),
            ft
              ? (vt.data = ft)
              : ((ft = Df(a)), ft !== null && (vt.data = ft)))),
          (ft = zy ? Oy(t, a) : Cy(t, a)) &&
            ((vt = Ji(D, "onBeforeInput")),
            0 < vt.length &&
              ((xt = new Sf("onBeforeInput", "beforeinput", null, a, B)),
              X.push({ event: xt, listeners: vt }),
              (xt.data = ft))),
          S0(X, t, D, a, B));
      }
      ch(X, e);
    });
  }
  function pu(t, e, a) {
    return { instance: t, listener: e, currentTarget: a };
  }
  function Ji(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var n = t,
        i = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          i === null ||
          ((n = Hn(t, a)),
          n != null && l.unshift(pu(t, n, i)),
          (n = Hn(t, e)),
          n != null && l.push(pu(t, n, i))),
        t.tag === 3)
      )
        return l;
      t = t.return;
    }
    return [];
  }
  function Rn(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function sh(t, e, a, l, n) {
    for (var i = e._reactName, f = []; a !== null && a !== l; ) {
      var h = a,
        p = h.alternate,
        D = h.stateNode;
      if (((h = h.tag), p !== null && p === l)) break;
      ((h !== 5 && h !== 26 && h !== 27) ||
        D === null ||
        ((p = D),
        n
          ? ((D = Hn(a, i)), D != null && f.unshift(pu(a, D, p)))
          : n || ((D = Hn(a, i)), D != null && f.push(pu(a, D, p)))),
        (a = a.return));
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var x0 = /\r\n?/g,
    M0 = /\u0000|\uFFFD/g;
  function dh(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        x0,
        `
`,
      )
      .replace(M0, "");
  }
  function hh(t, e) {
    return ((e = dh(e)), dh(t) === e);
  }
  function ki() {}
  function Vt(t, e, a, l, n, i) {
    switch (a) {
      case "children":
        typeof l == "string"
          ? e === "body" || (e === "textarea" && l === "") || $l(t, l)
          : (typeof l == "number" || typeof l == "bigint") &&
            e !== "body" &&
            $l(t, "" + l);
        break;
      case "className":
        Ea(t, "class", l);
        break;
      case "tabIndex":
        Ea(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ea(t, a, l);
        break;
      case "style":
        yf(t, l, i);
        break;
      case "data":
        if (e !== "object") {
          Ea(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          t.removeAttribute(a);
          break;
        }
        ((l = ai("" + l)), t.setAttribute(a, l));
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (a === "formAction"
              ? (e !== "input" && Vt(t, e, "name", n.name, n, null),
                Vt(t, e, "formEncType", n.formEncType, n, null),
                Vt(t, e, "formMethod", n.formMethod, n, null),
                Vt(t, e, "formTarget", n.formTarget, n, null))
              : (Vt(t, e, "encType", n.encType, n, null),
                Vt(t, e, "method", n.method, n, null),
                Vt(t, e, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        ((l = ai("" + l)), t.setAttribute(a, l));
        break;
      case "onClick":
        l != null && (t.onclick = ki);
        break;
      case "onScroll":
        l != null && At("scroll", t);
        break;
      case "onScrollEnd":
        l != null && At("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(c(61));
          if (((a = l.__html), a != null)) {
            if (n.children != null) throw Error(c(60));
            t.innerHTML = a;
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((a = ai("" + l)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(a, "" + l)
          : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(a, "")
          : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0
          ? t.setAttribute(a, "")
          : l !== !1 &&
              l != null &&
              typeof l != "function" &&
              typeof l != "symbol"
            ? t.setAttribute(a, l)
            : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        !isNaN(l) &&
        1 <= l
          ? t.setAttribute(a, l)
          : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? t.removeAttribute(a)
          : t.setAttribute(a, l);
        break;
      case "popover":
        (At("beforetoggle", t), At("toggle", t), Ta(t, "popover", l));
        break;
      case "xlinkActuate":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        Rt(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        Rt(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        Rt(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        Rt(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        Ta(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = ay.get(a) || a), Ta(t, a, l));
    }
  }
  function hc(t, e, a, l, n, i) {
    switch (a) {
      case "style":
        yf(t, l, i);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(c(61));
          if (((a = l.__html), a != null)) {
            if (n.children != null) throw Error(c(60));
            t.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? $l(t, l)
          : (typeof l == "number" || typeof l == "bigint") && $l(t, "" + l);
        break;
      case "onScroll":
        l != null && At("scroll", t);
        break;
      case "onScrollEnd":
        l != null && At("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = ki);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!sa.hasOwnProperty(a))
          t: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((n = a.endsWith("Capture")),
              (e = a.slice(2, n ? a.length - 7 : void 0)),
              (i = t[J] || null),
              (i = i != null ? i[a] : null),
              typeof i == "function" && t.removeEventListener(e, i, n),
              typeof l == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (a in t
                  ? (t[a] = null)
                  : t.hasAttribute(a) && t.removeAttribute(a)),
                t.addEventListener(e, l, n));
              break t;
            }
            a in t
              ? (t[a] = l)
              : l === !0
                ? t.setAttribute(a, "")
                : Ta(t, a, l);
          }
    }
  }
  function be(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (At("error", t), At("load", t));
        var l = !1,
          n = !1,
          i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var f = a[i];
            if (f != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, e));
                default:
                  Vt(t, e, i, f, a, null);
              }
          }
        (n && Vt(t, e, "srcSet", a.srcSet, a, null),
          l && Vt(t, e, "src", a.src, a, null));
        return;
      case "input":
        At("invalid", t);
        var h = (i = f = n = null),
          p = null,
          D = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var B = a[l];
            if (B != null)
              switch (l) {
                case "name":
                  n = B;
                  break;
                case "type":
                  f = B;
                  break;
                case "checked":
                  p = B;
                  break;
                case "defaultChecked":
                  D = B;
                  break;
                case "value":
                  i = B;
                  break;
                case "defaultValue":
                  h = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null) throw Error(c(137, e));
                  break;
                default:
                  Vt(t, e, l, B, a, null);
              }
          }
        (sf(t, i, h, p, D, f, n, !1), ti(t));
        return;
      case "select":
        (At("invalid", t), (l = f = i = null));
        for (n in a)
          if (a.hasOwnProperty(n) && ((h = a[n]), h != null))
            switch (n) {
              case "value":
                i = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                l = h;
              default:
                Vt(t, e, n, h, a, null);
            }
        ((e = i),
          (a = f),
          (t.multiple = !!l),
          e != null ? kl(t, !!l, e, !1) : a != null && kl(t, !!l, a, !0));
        return;
      case "textarea":
        (At("invalid", t), (i = n = l = null));
        for (f in a)
          if (a.hasOwnProperty(f) && ((h = a[f]), h != null))
            switch (f) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                n = h;
                break;
              case "children":
                i = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(c(91));
                break;
              default:
                Vt(t, e, f, h, a, null);
            }
        (hf(t, l, n, i), ti(t));
        return;
      case "option":
        for (p in a)
          if (a.hasOwnProperty(p) && ((l = a[p]), l != null))
            switch (p) {
              case "selected":
                t.selected =
                  l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Vt(t, e, p, l, a, null);
            }
        return;
      case "dialog":
        (At("beforetoggle", t),
          At("toggle", t),
          At("cancel", t),
          At("close", t));
        break;
      case "iframe":
      case "object":
        At("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < gu.length; l++) At(gu[l], t);
        break;
      case "image":
        (At("error", t), At("load", t));
        break;
      case "details":
        At("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (At("error", t), At("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in a)
          if (a.hasOwnProperty(D) && ((l = a[D]), l != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, e));
              default:
                Vt(t, e, D, l, a, null);
            }
        return;
      default:
        if (Ar(e)) {
          for (B in a)
            a.hasOwnProperty(B) &&
              ((l = a[B]), l !== void 0 && hc(t, e, B, l, a, void 0));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && ((l = a[h]), l != null && Vt(t, e, h, l, a, null));
  }
  function D0(t, e, a, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          i = null,
          f = null,
          h = null,
          p = null,
          D = null,
          B = null;
        for (w in a) {
          var X = a[w];
          if (a.hasOwnProperty(w) && X != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = X;
              default:
                l.hasOwnProperty(w) || Vt(t, e, w, null, l, X);
            }
        }
        for (var U in l) {
          var w = l[U];
          if (((X = a[U]), l.hasOwnProperty(U) && (w != null || X != null)))
            switch (U) {
              case "type":
                i = w;
                break;
              case "name":
                n = w;
                break;
              case "checked":
                D = w;
                break;
              case "defaultChecked":
                B = w;
                break;
              case "value":
                f = w;
                break;
              case "defaultValue":
                h = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null) throw Error(c(137, e));
                break;
              default:
                w !== X && Vt(t, e, U, w, l, X);
            }
        }
        Mr(t, f, h, p, D, B, i, n);
        return;
      case "select":
        w = f = h = U = null;
        for (i in a)
          if (((p = a[i]), a.hasOwnProperty(i) && p != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                w = p;
              default:
                l.hasOwnProperty(i) || Vt(t, e, i, null, l, p);
            }
        for (n in l)
          if (
            ((i = l[n]),
            (p = a[n]),
            l.hasOwnProperty(n) && (i != null || p != null))
          )
            switch (n) {
              case "value":
                U = i;
                break;
              case "defaultValue":
                h = i;
                break;
              case "multiple":
                f = i;
              default:
                i !== p && Vt(t, e, n, i, l, p);
            }
        ((e = h),
          (a = f),
          (l = w),
          U != null
            ? kl(t, !!a, U, !1)
            : !!l != !!a &&
              (e != null ? kl(t, !!a, e, !0) : kl(t, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        w = U = null;
        for (h in a)
          if (
            ((n = a[h]),
            a.hasOwnProperty(h) && n != null && !l.hasOwnProperty(h))
          )
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Vt(t, e, h, null, l, n);
            }
        for (f in l)
          if (
            ((n = l[f]),
            (i = a[f]),
            l.hasOwnProperty(f) && (n != null || i != null))
          )
            switch (f) {
              case "value":
                U = n;
                break;
              case "defaultValue":
                w = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== i && Vt(t, e, f, n, l, i);
            }
        df(t, U, w);
        return;
      case "option":
        for (var gt in a)
          if (
            ((U = a[gt]),
            a.hasOwnProperty(gt) && U != null && !l.hasOwnProperty(gt))
          )
            switch (gt) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Vt(t, e, gt, null, l, U);
            }
        for (p in l)
          if (
            ((U = l[p]),
            (w = a[p]),
            l.hasOwnProperty(p) && U !== w && (U != null || w != null))
          )
            switch (p) {
              case "selected":
                t.selected =
                  U && typeof U != "function" && typeof U != "symbol";
                break;
              default:
                Vt(t, e, p, U, l, w);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var mt in a)
          ((U = a[mt]),
            a.hasOwnProperty(mt) &&
              U != null &&
              !l.hasOwnProperty(mt) &&
              Vt(t, e, mt, null, l, U));
        for (D in l)
          if (
            ((U = l[D]),
            (w = a[D]),
            l.hasOwnProperty(D) && U !== w && (U != null || w != null))
          )
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null) throw Error(c(137, e));
                break;
              default:
                Vt(t, e, D, U, l, w);
            }
        return;
      default:
        if (Ar(e)) {
          for (var Zt in a)
            ((U = a[Zt]),
              a.hasOwnProperty(Zt) &&
                U !== void 0 &&
                !l.hasOwnProperty(Zt) &&
                hc(t, e, Zt, void 0, l, U));
          for (B in l)
            ((U = l[B]),
              (w = a[B]),
              !l.hasOwnProperty(B) ||
                U === w ||
                (U === void 0 && w === void 0) ||
                hc(t, e, B, U, l, w));
          return;
        }
    }
    for (var E in a)
      ((U = a[E]),
        a.hasOwnProperty(E) &&
          U != null &&
          !l.hasOwnProperty(E) &&
          Vt(t, e, E, null, l, U));
    for (X in l)
      ((U = l[X]),
        (w = a[X]),
        !l.hasOwnProperty(X) ||
          U === w ||
          (U == null && w == null) ||
          Vt(t, e, X, U, l, w));
  }
  var mc = null,
    yc = null;
  function $i(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function mh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function yh(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function vc(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var gc = null;
  function A0() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === gc
        ? !1
        : ((gc = t), !0)
      : ((gc = null), !1);
  }
  var vh = typeof setTimeout == "function" ? setTimeout : void 0,
    z0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    gh = typeof Promise == "function" ? Promise : void 0,
    O0 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof gh < "u"
          ? function (t) {
              return gh.resolve(null).then(t).catch(C0);
            }
          : vh;
  function C0(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function nl(t) {
    return t === "head";
  }
  function ph(t, e) {
    var a = e,
      l = 0,
      n = 0;
    do {
      var i = a.nextSibling;
      if ((t.removeChild(a), i && i.nodeType === 8))
        if (((a = i.data), a === "/$")) {
          if (0 < l && 8 > l) {
            a = l;
            var f = t.ownerDocument;
            if ((a & 1 && bu(f.documentElement), a & 2 && bu(f.body), a & 4))
              for (a = f.head, bu(a), f = a.firstChild; f; ) {
                var h = f.nextSibling,
                  p = f.nodeName;
                (f[it] ||
                  p === "SCRIPT" ||
                  p === "STYLE" ||
                  (p === "LINK" && f.rel.toLowerCase() === "stylesheet") ||
                  a.removeChild(f),
                  (f = h));
              }
          }
          if (n === 0) {
            (t.removeChild(i), Du(e));
            return;
          }
          n--;
        } else
          a === "$" || a === "$?" || a === "$!"
            ? n++
            : (l = a.charCodeAt(0) - 48);
      else l = 0;
      a = i;
    } while (a);
    Du(e);
  }
  function pc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (((e = e.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (pc(a), ct(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function U0(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var n = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (l) {
        if (!t[it])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((i = t.getAttribute("rel")),
                i === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((i = t.getAttribute("src")),
                (i !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  i &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i) return t;
      } else return t;
      if (((t = ia(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function w0(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !a) ||
        ((t = ia(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function bc(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState === "complete")
    );
  }
  function N0(t, e) {
    var a = t.ownerDocument;
    if (t.data !== "$?" || a.readyState === "complete") e();
    else {
      var l = function () {
        (e(), a.removeEventListener("DOMContentLoaded", l));
      };
      (a.addEventListener("DOMContentLoaded", l), (t._reactRetry = l));
    }
  }
  function ia(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F")
        )
          break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  var _c = null;
  function bh(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (e === 0) return t;
          e--;
        } else a === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function _h(t, e, a) {
    switch (((e = $i(a)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(c(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(c(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function bu(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    ct(t);
  }
  var Pe = new Map(),
    Sh = new Set();
  function Fi(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var Ba = $.d;
  $.d = { f: L0, r: H0, D: B0, C: j0, L: q0, m: Y0, X: G0, S: X0, M: Q0 };
  function L0() {
    var t = Ba.f(),
      e = Xi();
    return t || e;
  }
  function H0(t) {
    var e = qt(t);
    e !== null && e.tag === 5 && e.type === "form" ? Xs(e) : Ba.r(t);
  }
  var xn = typeof document > "u" ? null : document;
  function Th(t, e, a) {
    var l = xn;
    if (l && typeof e == "string" && e) {
      var n = Ze(e);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof a == "string" && (n += '[crossorigin="' + a + '"]'),
        Sh.has(n) ||
          (Sh.add(n),
          (t = { rel: t, crossOrigin: a, href: e }),
          l.querySelector(n) === null &&
            ((e = l.createElement("link")),
            be(e, "link", t),
            pt(e),
            l.head.appendChild(e))));
    }
  }
  function B0(t) {
    (Ba.D(t), Th("dns-prefetch", t, null));
  }
  function j0(t, e) {
    (Ba.C(t, e), Th("preconnect", t, e));
  }
  function q0(t, e, a) {
    Ba.L(t, e, a);
    var l = xn;
    if (l && t && e) {
      var n = 'link[rel="preload"][as="' + Ze(e) + '"]';
      e === "image" && a && a.imageSrcSet
        ? ((n += '[imagesrcset="' + Ze(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (n += '[imagesizes="' + Ze(a.imageSizes) + '"]'))
        : (n += '[href="' + Ze(t) + '"]');
      var i = n;
      switch (e) {
        case "style":
          i = Mn(t);
          break;
        case "script":
          i = Dn(t);
      }
      Pe.has(i) ||
        ((t = b(
          {
            rel: "preload",
            href: e === "image" && a && a.imageSrcSet ? void 0 : t,
            as: e,
          },
          a,
        )),
        Pe.set(i, t),
        l.querySelector(n) !== null ||
          (e === "style" && l.querySelector(_u(i))) ||
          (e === "script" && l.querySelector(Su(i))) ||
          ((e = l.createElement("link")),
          be(e, "link", t),
          pt(e),
          l.head.appendChild(e)));
    }
  }
  function Y0(t, e) {
    Ba.m(t, e);
    var a = xn;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + Ze(l) + '"][href="' + Ze(t) + '"]',
        i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Dn(t);
      }
      if (
        !Pe.has(i) &&
        ((t = b({ rel: "modulepreload", href: t }, e)),
        Pe.set(i, t),
        a.querySelector(n) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Su(i))) return;
        }
        ((l = a.createElement("link")),
          be(l, "link", t),
          pt(l),
          a.head.appendChild(l));
      }
    }
  }
  function X0(t, e, a) {
    Ba.S(t, e, a);
    var l = xn;
    if (l && t) {
      var n = ee(l).hoistableStyles,
        i = Mn(t);
      e = e || "default";
      var f = n.get(i);
      if (!f) {
        var h = { loading: 0, preload: null };
        if ((f = l.querySelector(_u(i)))) h.loading = 5;
        else {
          ((t = b({ rel: "stylesheet", href: t, "data-precedence": e }, a)),
            (a = Pe.get(i)) && Sc(t, a));
          var p = (f = l.createElement("link"));
          (pt(p),
            be(p, "link", t),
            (p._p = new Promise(function (D, B) {
              ((p.onload = D), (p.onerror = B));
            })),
            p.addEventListener("load", function () {
              h.loading |= 1;
            }),
            p.addEventListener("error", function () {
              h.loading |= 2;
            }),
            (h.loading |= 4),
            Wi(f, e, l));
        }
        ((f = { type: "stylesheet", instance: f, count: 1, state: h }),
          n.set(i, f));
      }
    }
  }
  function G0(t, e) {
    Ba.X(t, e);
    var a = xn;
    if (a && t) {
      var l = ee(a).hoistableScripts,
        n = Dn(t),
        i = l.get(n);
      i ||
        ((i = a.querySelector(Su(n))),
        i ||
          ((t = b({ src: t, async: !0 }, e)),
          (e = Pe.get(n)) && Tc(t, e),
          (i = a.createElement("script")),
          pt(i),
          be(i, "link", t),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        l.set(n, i));
    }
  }
  function Q0(t, e) {
    Ba.M(t, e);
    var a = xn;
    if (a && t) {
      var l = ee(a).hoistableScripts,
        n = Dn(t),
        i = l.get(n);
      i ||
        ((i = a.querySelector(Su(n))),
        i ||
          ((t = b({ src: t, async: !0, type: "module" }, e)),
          (e = Pe.get(n)) && Tc(t, e),
          (i = a.createElement("script")),
          pt(i),
          be(i, "link", t),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        l.set(n, i));
    }
  }
  function Eh(t, e, a, l) {
    var n = (n = yt.current) ? Fi(n) : null;
    if (!n) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((e = Mn(a.href)),
            (a = ee(n).hoistableStyles),
            (l = a.get(e)),
            l ||
              ((l = { type: "style", instance: null, count: 0, state: null }),
              a.set(e, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          t = Mn(a.href);
          var i = ee(n).hoistableStyles,
            f = i.get(t);
          if (
            (f ||
              ((n = n.ownerDocument || n),
              (f = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(t, f),
              (i = n.querySelector(_u(t))) &&
                !i._p &&
                ((f.instance = i), (f.state.loading = 5)),
              Pe.has(t) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Pe.set(t, a),
                i || V0(n, t, a, f.state))),
            e && l === null)
          )
            throw Error(c(528, ""));
          return f;
        }
        if (e && l !== null) throw Error(c(529, ""));
        return null;
      case "script":
        return (
          (e = a.async),
          (a = a.src),
          typeof a == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Dn(a)),
              (a = ee(n).hoistableScripts),
              (l = a.get(e)),
              l ||
                ((l = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(e, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(c(444, t));
    }
  }
  function Mn(t) {
    return 'href="' + Ze(t) + '"';
  }
  function _u(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Rh(t) {
    return b({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function V0(t, e, a, l) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (l.loading = 1)
      : ((e = t.createElement("link")),
        (l.preload = e),
        e.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        be(e, "link", a),
        pt(e),
        t.head.appendChild(e));
  }
  function Dn(t) {
    return '[src="' + Ze(t) + '"]';
  }
  function Su(t) {
    return "script[async]" + t;
  }
  function xh(t, e, a) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var l = t.querySelector('style[data-href~="' + Ze(a.href) + '"]');
          if (l) return ((e.instance = l), pt(l), l);
          var n = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (t.ownerDocument || t).createElement("style")),
            pt(l),
            be(l, "style", n),
            Wi(l, a.precedence, t),
            (e.instance = l)
          );
        case "stylesheet":
          n = Mn(a.href);
          var i = t.querySelector(_u(n));
          if (i) return ((e.state.loading |= 4), (e.instance = i), pt(i), i);
          ((l = Rh(a)),
            (n = Pe.get(n)) && Sc(l, n),
            (i = (t.ownerDocument || t).createElement("link")),
            pt(i));
          var f = i;
          return (
            (f._p = new Promise(function (h, p) {
              ((f.onload = h), (f.onerror = p));
            })),
            be(i, "link", l),
            (e.state.loading |= 4),
            Wi(i, a.precedence, t),
            (e.instance = i)
          );
        case "script":
          return (
            (i = Dn(a.src)),
            (n = t.querySelector(Su(i)))
              ? ((e.instance = n), pt(n), n)
              : ((l = a),
                (n = Pe.get(i)) && ((l = b({}, a)), Tc(l, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                pt(n),
                be(n, "link", l),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(c(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((l = e.instance), (e.state.loading |= 4), Wi(l, a.precedence, t));
    return e.instance;
  }
  function Wi(t, e, a) {
    for (
      var l = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = l.length ? l[l.length - 1] : null,
        i = n,
        f = 0;
      f < l.length;
      f++
    ) {
      var h = l[f];
      if (h.dataset.precedence === e) i = h;
      else if (i !== n) break;
    }
    i
      ? i.parentNode.insertBefore(t, i.nextSibling)
      : ((e = a.nodeType === 9 ? a.head : a), e.insertBefore(t, e.firstChild));
  }
  function Sc(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function Tc(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Pi = null;
  function Mh(t, e, a) {
    if (Pi === null) {
      var l = new Map(),
        n = (Pi = new Map());
      n.set(a, l);
    } else ((n = Pi), (l = n.get(a)), l || ((l = new Map()), n.set(a, l)));
    if (l.has(t)) return l;
    for (
      l.set(t, null), a = a.getElementsByTagName(t), n = 0;
      n < a.length;
      n++
    ) {
      var i = a[n];
      if (
        !(
          i[it] ||
          i[G] ||
          (t === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var f = i.getAttribute(e) || "";
        f = t + f;
        var h = l.get(f);
        h ? h.push(i) : l.set(f, [i]);
      }
    }
    return l;
  }
  function Dh(t, e, a) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        a,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Z0(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled),
              typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Ah(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var Tu = null;
  function K0() {}
  function J0(t, e, a) {
    if (Tu === null) throw Error(c(475));
    var l = Tu;
    if (
      e.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var n = Mn(a.href),
          i = t.querySelector(_u(n));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (l.count++, (l = Ii.bind(l)), t.then(l, l)),
            (e.state.loading |= 4),
            (e.instance = i),
            pt(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (a = Rh(a)),
          (n = Pe.get(n)) && Sc(a, n),
          (i = i.createElement("link")),
          pt(i));
        var f = i;
        ((f._p = new Promise(function (h, p) {
          ((f.onload = h), (f.onerror = p));
        })),
          be(i, "link", a),
          (e.instance = i));
      }
      (l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (l.count++,
          (e = Ii.bind(l)),
          t.addEventListener("load", e),
          t.addEventListener("error", e)));
    }
  }
  function k0() {
    if (Tu === null) throw Error(c(475));
    var t = Tu;
    return (
      t.stylesheets && t.count === 0 && Ec(t, t.stylesheets),
      0 < t.count
        ? function (e) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Ec(t, t.stylesheets), t.unsuspend)) {
                var l = t.unsuspend;
                ((t.unsuspend = null), l());
              }
            }, 6e4);
            return (
              (t.unsuspend = e),
              function () {
                ((t.unsuspend = null), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function Ii() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) Ec(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var tr = null;
  function Ec(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (tr = new Map()),
        e.forEach($0, t),
        (tr = null),
        Ii.call(t)));
  }
  function $0(t, e) {
    if (!(e.state.loading & 4)) {
      var a = tr.get(t);
      if (a) var l = a.get(null);
      else {
        ((a = new Map()), tr.set(t, a));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < n.length;
          i++
        ) {
          var f = n[i];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") &&
            (a.set(f.dataset.precedence, f), (l = f));
        }
        l && a.set(null, l);
      }
      ((n = e.instance),
        (f = n.getAttribute("data-precedence")),
        (i = a.get(f) || l),
        i === l && a.set(null, n),
        a.set(f, n),
        this.count++,
        (l = Ii.bind(this)),
        n.addEventListener("load", l),
        n.addEventListener("error", l),
        i
          ? i.parentNode.insertBefore(n, i.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var Eu = {
    $$typeof: q,
    Provider: null,
    Consumer: null,
    _currentValue: et,
    _currentValue2: et,
    _threadCount: 0,
  };
  function F0(t, e, a, l, n, i, f, h) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Kl(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Kl(0)),
      (this.hiddenUpdates = Kl(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = n),
      (this.onCaughtError = i),
      (this.onRecoverableError = f),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = h),
      (this.incompleteTransitions = new Map()));
  }
  function zh(t, e, a, l, n, i, f, h, p, D, B, X) {
    return (
      (t = new F0(t, e, a, f, h, p, D, X)),
      (e = 1),
      i === !0 && (e |= 24),
      (i = Le(3, null, null, e)),
      (t.current = i),
      (i.stateNode = t),
      (e = lo()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (i.memoizedState = { element: l, isDehydrated: a, cache: e }),
      ro(i),
      t
    );
  }
  function Oh(t) {
    return t ? ((t = ln), t) : ln;
  }
  function Ch(t, e, a, l, n, i) {
    ((n = Oh(n)),
      l.context === null ? (l.context = n) : (l.pendingContext = n),
      (l = Za(e)),
      (l.payload = { element: a }),
      (i = i === void 0 ? null : i),
      i !== null && (l.callback = i),
      (a = Ka(t, l, e)),
      a !== null && (Ye(a, t, e), In(a, t, e)));
  }
  function Uh(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Rc(t, e) {
    (Uh(t, e), (t = t.alternate) && Uh(t, e));
  }
  function wh(t) {
    if (t.tag === 13) {
      var e = an(t, 67108864);
      (e !== null && Ye(e, t, 67108864), Rc(t, 67108864));
    }
  }
  var er = !0;
  function W0(t, e, a, l) {
    var n = C.T;
    C.T = null;
    var i = $.p;
    try {
      (($.p = 2), xc(t, e, a, l));
    } finally {
      (($.p = i), (C.T = n));
    }
  }
  function P0(t, e, a, l) {
    var n = C.T;
    C.T = null;
    var i = $.p;
    try {
      (($.p = 8), xc(t, e, a, l));
    } finally {
      (($.p = i), (C.T = n));
    }
  }
  function xc(t, e, a, l) {
    if (er) {
      var n = Mc(l);
      if (n === null) (dc(t, e, l, ar, a), Lh(t, l));
      else if (tv(n, t, e, a, l)) l.stopPropagation();
      else if ((Lh(t, l), e & 4 && -1 < I0.indexOf(t))) {
        for (; n !== null; ) {
          var i = qt(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var f = _a(i.pendingLanes);
                  if (f !== 0) {
                    var h = i;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var p = 1 << (31 - ve(f));
                      ((h.entanglements[1] |= p), (f &= ~p));
                    }
                    (va(i), (Yt & 6) === 0 && ((qi = Ue() + 500), vu(0)));
                  }
                }
                break;
              case 13:
                ((h = an(i, 2)), h !== null && Ye(h, i, 2), Xi(), Rc(i, 2));
            }
          if (((i = Mc(l)), i === null && dc(t, e, l, ar, a), i === n)) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else dc(t, e, l, null, a);
    }
  }
  function Mc(t) {
    return ((t = Or(t)), Dc(t));
  }
  var ar = null;
  function Dc(t) {
    if (((ar = null), (t = _t(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (((t = y(e)), t !== null)) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((ar = t), null);
  }
  function Nh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Rr()) {
          case Zu:
            return 2;
          case Ku:
            return 8;
          case Vl:
          case ba:
            return 32;
          case qa:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ac = !1,
    ul = null,
    il = null,
    rl = null,
    Ru = new Map(),
    xu = new Map(),
    ol = [],
    I0 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Lh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ul = null;
        break;
      case "dragenter":
      case "dragleave":
        il = null;
        break;
      case "mouseover":
      case "mouseout":
        rl = null;
        break;
      case "pointerover":
      case "pointerout":
        Ru.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xu.delete(e.pointerId);
    }
  }
  function Mu(t, e, a, l, n, i) {
    return t === null || t.nativeEvent !== i
      ? ((t = {
          blockedOn: e,
          domEventName: a,
          eventSystemFlags: l,
          nativeEvent: i,
          targetContainers: [n],
        }),
        e !== null && ((e = qt(e)), e !== null && wh(e)),
        t)
      : ((t.eventSystemFlags |= l),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function tv(t, e, a, l, n) {
    switch (e) {
      case "focusin":
        return ((ul = Mu(ul, t, e, a, l, n)), !0);
      case "dragenter":
        return ((il = Mu(il, t, e, a, l, n)), !0);
      case "mouseover":
        return ((rl = Mu(rl, t, e, a, l, n)), !0);
      case "pointerover":
        var i = n.pointerId;
        return (Ru.set(i, Mu(Ru.get(i) || null, t, e, a, l, n)), !0);
      case "gotpointercapture":
        return (
          (i = n.pointerId),
          xu.set(i, Mu(xu.get(i) || null, t, e, a, l, n)),
          !0
        );
    }
    return !1;
  }
  function Hh(t) {
    var e = _t(t.target);
    if (e !== null) {
      var a = d(e);
      if (a !== null) {
        if (((e = a.tag), e === 13)) {
          if (((e = y(a)), e !== null)) {
            ((t.blockedOn = e),
              R(t.priority, function () {
                if (a.tag === 13) {
                  var l = qe();
                  l = Nn(l);
                  var n = an(a, l);
                  (n !== null && Ye(n, a, l), Rc(a, l));
                }
              }));
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function lr(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = Mc(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(a.type, a);
        ((zr = l), a.target.dispatchEvent(l), (zr = null));
      } else return ((e = qt(a)), e !== null && wh(e), (t.blockedOn = a), !1);
      e.shift();
    }
    return !0;
  }
  function Bh(t, e, a) {
    lr(t) && a.delete(e);
  }
  function ev() {
    ((Ac = !1),
      ul !== null && lr(ul) && (ul = null),
      il !== null && lr(il) && (il = null),
      rl !== null && lr(rl) && (rl = null),
      Ru.forEach(Bh),
      xu.forEach(Bh));
  }
  function nr(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Ac ||
        ((Ac = !0),
        u.unstable_scheduleCallback(u.unstable_NormalPriority, ev)));
  }
  var ur = null;
  function jh(t) {
    ur !== t &&
      ((ur = t),
      u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
        ur === t && (ur = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e],
            l = t[e + 1],
            n = t[e + 2];
          if (typeof l != "function") {
            if (Dc(l || a) === null) continue;
            break;
          }
          var i = qt(a);
          i !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Do(i, { pending: !0, data: n, method: a.method, action: l }, l, n));
        }
      }));
  }
  function Du(t) {
    function e(p) {
      return nr(p, t);
    }
    (ul !== null && nr(ul, t),
      il !== null && nr(il, t),
      rl !== null && nr(rl, t),
      Ru.forEach(e),
      xu.forEach(e));
    for (var a = 0; a < ol.length; a++) {
      var l = ol[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < ol.length && ((a = ol[0]), a.blockedOn === null); )
      (Hh(a), a.blockedOn === null && ol.shift());
    if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
      for (l = 0; l < a.length; l += 3) {
        var n = a[l],
          i = a[l + 1],
          f = n[J] || null;
        if (typeof i == "function") f || jh(a);
        else if (f) {
          var h = null;
          if (i && i.hasAttribute("formAction")) {
            if (((n = i), (f = i[J] || null))) h = f.formAction;
            else if (Dc(n) !== null) continue;
          } else h = f.action;
          (typeof h == "function" ? (a[l + 1] = h) : (a.splice(l, 3), (l -= 3)),
            jh(a));
        }
      }
  }
  function zc(t) {
    this._internalRoot = t;
  }
  ((ir.prototype.render = zc.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(c(409));
      var a = e.current,
        l = qe();
      Ch(a, l, t, e, null, null);
    }),
    (ir.prototype.unmount = zc.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (Ch(t.current, 2, null, t, null, null), Xi(), (e[nt] = null));
        }
      }));
  function ir(t) {
    this._internalRoot = t;
  }
  ir.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = S();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < ol.length && e !== 0 && e < ol[a].priority; a++);
      (ol.splice(a, 0, t), a === 0 && Hh(t));
    }
  };
  var qh = r.version;
  if (qh !== "19.1.1") throw Error(c(527, qh, "19.1.1"));
  $.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(c(188))
        : ((t = Object.keys(t).join(",")), Error(c(268, t)));
    return (
      (t = v(e)),
      (t = t !== null ? m(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var av = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.1.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var rr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!rr.isDisabled && rr.supportsFiber)
      try {
        ((Me = rr.inject(av)), (Wt = rr));
      } catch {}
  }
  return (
    (zu.createRoot = function (t, e) {
      if (!s(t)) throw Error(c(299));
      var a = !1,
        l = "",
        n = ed,
        i = ad,
        f = ld,
        h = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (f = e.onRecoverableError),
          e.unstable_transitionCallbacks !== void 0 &&
            (h = e.unstable_transitionCallbacks)),
        (e = zh(t, 1, !1, null, null, a, l, n, i, f, h, null)),
        (t[nt] = e.current),
        sc(t),
        new zc(e)
      );
    }),
    (zu.hydrateRoot = function (t, e, a) {
      if (!s(t)) throw Error(c(299));
      var l = !1,
        n = "",
        i = ed,
        f = ad,
        h = ld,
        p = null,
        D = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (l = !0),
          a.identifierPrefix !== void 0 && (n = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (i = a.onUncaughtError),
          a.onCaughtError !== void 0 && (f = a.onCaughtError),
          a.onRecoverableError !== void 0 && (h = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 &&
            (p = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (D = a.formState)),
        (e = zh(t, 1, !0, e, a ?? null, l, n, i, f, h, p, D)),
        (e.context = Oh(null)),
        (a = e.current),
        (l = qe()),
        (l = Nn(l)),
        (n = Za(l)),
        (n.callback = null),
        Ka(a, n, l),
        (a = l),
        (e.current.lanes = a),
        gl(e, a),
        va(e),
        (t[nt] = e.current),
        sc(t),
        new ir(e)
      );
    }),
    (zu.version = "19.1.1"),
    zu
  );
}
var $h;
function dv() {
  if ($h) return Uc.exports;
  $h = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (Uc.exports = sv()), Uc.exports);
}
var hv = dv();
/**
 * react-router v7.7.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var Sm = (u) => {
    throw TypeError(u);
  },
  mv = (u, r, o) => r.has(u) || Sm("Cannot " + o),
  Hc = (u, r, o) => (
    mv(u, r, "read from private field"),
    o ? o.call(u) : r.get(u)
  ),
  yv = (u, r, o) =>
    r.has(u)
      ? Sm("Cannot add the same private member more than once")
      : r instanceof WeakSet
        ? r.add(u)
        : r.set(u, o),
  Fh = "popstate";
function vv(u = {}) {
  function r(c, s) {
    let { pathname: d, search: y, hash: g } = c.location;
    return Lu(
      "",
      { pathname: d, search: y, hash: g },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || "default",
    );
  }
  function o(c, s) {
    return typeof s == "string" ? s : dl(s);
  }
  return pv(r, o, null, u);
}
function zt(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function fe(u, r) {
  if (!u) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function gv() {
  return Math.random().toString(36).substring(2, 10);
}
function Wh(u, r) {
  return { usr: u.state, key: u.key, idx: r };
}
function Lu(u, r, o = null, c) {
  return {
    pathname: typeof u == "string" ? u : u.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? hl(r) : r),
    state: o,
    key: (r && r.key) || c || gv(),
  };
}
function dl({ pathname: u = "/", search: r = "", hash: o = "" }) {
  return (
    r && r !== "?" && (u += r.charAt(0) === "?" ? r : "?" + r),
    o && o !== "#" && (u += o.charAt(0) === "#" ? o : "#" + o),
    u
  );
}
function hl(u) {
  let r = {};
  if (u) {
    let o = u.indexOf("#");
    o >= 0 && ((r.hash = u.substring(o)), (u = u.substring(0, o)));
    let c = u.indexOf("?");
    (c >= 0 && ((r.search = u.substring(c)), (u = u.substring(0, c))),
      u && (r.pathname = u));
  }
  return r;
}
function pv(u, r, o, c = {}) {
  let { window: s = document.defaultView, v5Compat: d = !1 } = c,
    y = s.history,
    g = "POP",
    v = null,
    m = b();
  m == null && ((m = 0), y.replaceState({ ...y.state, idx: m }, ""));
  function b() {
    return (y.state || { idx: null }).idx;
  }
  function z() {
    g = "POP";
    let V = b(),
      H = V == null ? null : V - m;
    ((m = V), v && v({ action: g, location: Z.location, delta: H }));
  }
  function O(V, H) {
    g = "PUSH";
    let K = Lu(Z.location, V, H);
    m = b() + 1;
    let q = Wh(K, m),
      I = Z.createHref(K);
    try {
      y.pushState(q, "", I);
    } catch (F) {
      if (F instanceof DOMException && F.name === "DataCloneError") throw F;
      s.location.assign(I);
    }
    d && v && v({ action: g, location: Z.location, delta: 1 });
  }
  function L(V, H) {
    g = "REPLACE";
    let K = Lu(Z.location, V, H);
    m = b();
    let q = Wh(K, m),
      I = Z.createHref(K);
    (y.replaceState(q, "", I),
      d && v && v({ action: g, location: Z.location, delta: 0 }));
  }
  function Q(V) {
    return Tm(V);
  }
  let Z = {
    get action() {
      return g;
    },
    get location() {
      return u(s, y);
    },
    listen(V) {
      if (v) throw new Error("A history only accepts one active listener");
      return (
        s.addEventListener(Fh, z),
        (v = V),
        () => {
          (s.removeEventListener(Fh, z), (v = null));
        }
      );
    },
    createHref(V) {
      return r(s, V);
    },
    createURL: Q,
    encodeLocation(V) {
      let H = Q(V);
      return { pathname: H.pathname, search: H.search, hash: H.hash };
    },
    push: O,
    replace: L,
    go(V) {
      return y.go(V);
    },
  };
  return Z;
}
function Tm(u, r = !1) {
  let o = "http://localhost";
  (typeof window < "u" &&
    (o =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    zt(o, "No window.location.(origin|href) available to create URL"));
  let c = typeof u == "string" ? u : dl(u);
  return (
    (c = c.replace(/ $/, "%20")),
    !r && c.startsWith("//") && (c = o + c),
    new URL(c, o)
  );
}
var Nu,
  Ph = class {
    constructor(u) {
      if ((yv(this, Nu, new Map()), u)) for (let [r, o] of u) this.set(r, o);
    }
    get(u) {
      if (Hc(this, Nu).has(u)) return Hc(this, Nu).get(u);
      if (u.defaultValue !== void 0) return u.defaultValue;
      throw new Error("No value found for context");
    }
    set(u, r) {
      Hc(this, Nu).set(u, r);
    }
  };
Nu = new WeakMap();
var bv = new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function _v(u) {
  return bv.has(u);
}
var Sv = new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "unstable_middleware",
  "children",
]);
function Tv(u) {
  return Sv.has(u);
}
function Ev(u) {
  return u.index === !0;
}
function Hu(u, r, o = [], c = {}, s = !1) {
  return u.map((d, y) => {
    let g = [...o, String(y)],
      v = typeof d.id == "string" ? d.id : g.join("-");
    if (
      (zt(
        d.index !== !0 || !d.children,
        "Cannot specify children on an index route",
      ),
      zt(
        s || !c[v],
        `Found a route id collision on id "${v}".  Route id's must be globally unique within Data Router usages`,
      ),
      Ev(d))
    ) {
      let m = { ...d, ...r(d), id: v };
      return ((c[v] = m), m);
    } else {
      let m = { ...d, ...r(d), id: v, children: void 0 };
      return (
        (c[v] = m),
        d.children && (m.children = Hu(d.children, r, g, c, s)),
        m
      );
    }
  });
}
function sl(u, r, o = "/") {
  return fr(u, r, o, !1);
}
function fr(u, r, o, c) {
  let s = typeof r == "string" ? hl(r) : r,
    d = ta(s.pathname || "/", o);
  if (d == null) return null;
  let y = Em(u);
  xv(y);
  let g = null;
  for (let v = 0; g == null && v < y.length; ++v) {
    let m = Hv(d);
    g = Nv(y[v], m, c);
  }
  return g;
}
function Rv(u, r) {
  let { route: o, pathname: c, params: s } = u;
  return { id: o.id, pathname: c, params: s, data: r[o.id], handle: o.handle };
}
function Em(u, r = [], o = [], c = "") {
  let s = (d, y, g) => {
    let v = {
      relativePath: g === void 0 ? d.path || "" : g,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: y,
      route: d,
    };
    v.relativePath.startsWith("/") &&
      (zt(
        v.relativePath.startsWith(c),
        `Absolute route path "${v.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
      (v.relativePath = v.relativePath.slice(c.length)));
    let m = ga([c, v.relativePath]),
      b = o.concat(v);
    (d.children &&
      d.children.length > 0 &&
      (zt(
        d.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${m}".`,
      ),
      Em(d.children, r, b, m)),
      !(d.path == null && !d.index) &&
        r.push({ path: m, score: Uv(m, d.index), routesMeta: b }));
  };
  return (
    u.forEach((d, y) => {
      if (d.path === "" || !d.path?.includes("?")) s(d, y);
      else for (let g of Rm(d.path)) s(d, y, g);
    }),
    r
  );
}
function Rm(u) {
  let r = u.split("/");
  if (r.length === 0) return [];
  let [o, ...c] = r,
    s = o.endsWith("?"),
    d = o.replace(/\?$/, "");
  if (c.length === 0) return s ? [d, ""] : [d];
  let y = Rm(c.join("/")),
    g = [];
  return (
    g.push(...y.map((v) => (v === "" ? d : [d, v].join("/")))),
    s && g.push(...y),
    g.map((v) => (u.startsWith("/") && v === "" ? "/" : v))
  );
}
function xv(u) {
  u.sort((r, o) =>
    r.score !== o.score
      ? o.score - r.score
      : wv(
          r.routesMeta.map((c) => c.childrenIndex),
          o.routesMeta.map((c) => c.childrenIndex),
        ),
  );
}
var Mv = /^:[\w-]+$/,
  Dv = 3,
  Av = 2,
  zv = 1,
  Ov = 10,
  Cv = -2,
  Ih = (u) => u === "*";
function Uv(u, r) {
  let o = u.split("/"),
    c = o.length;
  return (
    o.some(Ih) && (c += Cv),
    r && (c += Av),
    o
      .filter((s) => !Ih(s))
      .reduce((s, d) => s + (Mv.test(d) ? Dv : d === "" ? zv : Ov), c)
  );
}
function wv(u, r) {
  return u.length === r.length && u.slice(0, -1).every((c, s) => c === r[s])
    ? u[u.length - 1] - r[r.length - 1]
    : 0;
}
function Nv(u, r, o = !1) {
  let { routesMeta: c } = u,
    s = {},
    d = "/",
    y = [];
  for (let g = 0; g < c.length; ++g) {
    let v = c[g],
      m = g === c.length - 1,
      b = d === "/" ? r : r.slice(d.length) || "/",
      z = mr(
        { path: v.relativePath, caseSensitive: v.caseSensitive, end: m },
        b,
      ),
      O = v.route;
    if (
      (!z &&
        m &&
        o &&
        !c[c.length - 1].route.index &&
        (z = mr(
          { path: v.relativePath, caseSensitive: v.caseSensitive, end: !1 },
          b,
        )),
      !z)
    )
      return null;
    (Object.assign(s, z.params),
      y.push({
        params: s,
        pathname: ga([d, z.pathname]),
        pathnameBase: Yv(ga([d, z.pathnameBase])),
        route: O,
      }),
      z.pathnameBase !== "/" && (d = ga([d, z.pathnameBase])));
  }
  return y;
}
function mr(u, r) {
  typeof u == "string" && (u = { path: u, caseSensitive: !1, end: !0 });
  let [o, c] = Lv(u.path, u.caseSensitive, u.end),
    s = r.match(o);
  if (!s) return null;
  let d = s[0],
    y = d.replace(/(.)\/+$/, "$1"),
    g = s.slice(1);
  return {
    params: c.reduce((m, { paramName: b, isOptional: z }, O) => {
      if (b === "*") {
        let Q = g[O] || "";
        y = d.slice(0, d.length - Q.length).replace(/(.)\/+$/, "$1");
      }
      const L = g[O];
      return (
        z && !L ? (m[b] = void 0) : (m[b] = (L || "").replace(/%2F/g, "/")),
        m
      );
    }, {}),
    pathname: d,
    pathnameBase: y,
    pattern: u,
  };
}
function Lv(u, r = !1, o = !0) {
  fe(
    u === "*" || !u.endsWith("*") || u.endsWith("/*"),
    `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`,
  );
  let c = [],
    s =
      "^" +
      u
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (y, g, v) => (
            c.push({ paramName: g, isOptional: v != null }),
            v ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    u.endsWith("*")
      ? (c.push({ paramName: "*" }),
        (s += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : o
        ? (s += "\\/*$")
        : u !== "" && u !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s, r ? void 0 : "i"), c]
  );
}
function Hv(u) {
  try {
    return u
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      fe(
        !1,
        `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`,
      ),
      u
    );
  }
}
function ta(u, r) {
  if (r === "/") return u;
  if (!u.toLowerCase().startsWith(r.toLowerCase())) return null;
  let o = r.endsWith("/") ? r.length - 1 : r.length,
    c = u.charAt(o);
  return c && c !== "/" ? null : u.slice(o) || "/";
}
function Bv({ basename: u, pathname: r }) {
  return r === "/" ? u : ga([u, r]);
}
function jv(u, r = "/") {
  let {
    pathname: o,
    search: c = "",
    hash: s = "",
  } = typeof u == "string" ? hl(u) : u;
  return {
    pathname: o ? (o.startsWith("/") ? o : qv(o, r)) : r,
    search: Xv(c),
    hash: Gv(s),
  };
}
function qv(u, r) {
  let o = r.replace(/\/+$/, "").split("/");
  return (
    u.split("/").forEach((s) => {
      s === ".." ? o.length > 1 && o.pop() : s !== "." && o.push(s);
    }),
    o.length > 1 ? o.join("/") : "/"
  );
}
function Bc(u, r, o, c) {
  return `Cannot include a '${u}' character in a manually specified \`to.${r}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function xm(u) {
  return u.filter(
    (r, o) => o === 0 || (r.route.path && r.route.path.length > 0),
  );
}
function Pc(u) {
  let r = xm(u);
  return r.map((o, c) => (c === r.length - 1 ? o.pathname : o.pathnameBase));
}
function Ic(u, r, o, c = !1) {
  let s;
  typeof u == "string"
    ? (s = hl(u))
    : ((s = { ...u }),
      zt(
        !s.pathname || !s.pathname.includes("?"),
        Bc("?", "pathname", "search", s),
      ),
      zt(
        !s.pathname || !s.pathname.includes("#"),
        Bc("#", "pathname", "hash", s),
      ),
      zt(!s.search || !s.search.includes("#"), Bc("#", "search", "hash", s)));
  let d = u === "" || s.pathname === "",
    y = d ? "/" : s.pathname,
    g;
  if (y == null) g = o;
  else {
    let z = r.length - 1;
    if (!c && y.startsWith("..")) {
      let O = y.split("/");
      for (; O[0] === ".."; ) (O.shift(), (z -= 1));
      s.pathname = O.join("/");
    }
    g = z >= 0 ? r[z] : "/";
  }
  let v = jv(s, g),
    m = y && y !== "/" && y.endsWith("/"),
    b = (d || y === ".") && o.endsWith("/");
  return (!v.pathname.endsWith("/") && (m || b) && (v.pathname += "/"), v);
}
var ga = (u) => u.join("/").replace(/\/\/+/g, "/"),
  Yv = (u) => u.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Xv = (u) => (!u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u),
  Gv = (u) => (!u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u),
  yr = class {
    constructor(u, r, o, c = !1) {
      ((this.status = u),
        (this.statusText = r || ""),
        (this.internal = c),
        o instanceof Error
          ? ((this.data = o.toString()), (this.error = o))
          : (this.data = o));
    }
  };
function Bu(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.internal == "boolean" &&
    "data" in u
  );
}
var Mm = ["POST", "PUT", "PATCH", "DELETE"],
  Qv = new Set(Mm),
  Vv = ["GET", ...Mm],
  Zv = new Set(Vv),
  Kv = new Set([301, 302, 303, 307, 308]),
  Jv = new Set([307, 308]),
  jc = {
    state: "idle",
    location: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  kv = {
    state: "idle",
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Ou = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 },
  $v = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  tf = (u) => $v.test(u),
  Fv = (u) => ({ hasErrorBoundary: !!u.hasErrorBoundary }),
  Dm = "remix-router-transitions",
  Am = Symbol("ResetLoaderData");
function Wv(u) {
  const r = u.window ? u.window : typeof window < "u" ? window : void 0,
    o =
      typeof r < "u" &&
      typeof r.document < "u" &&
      typeof r.document.createElement < "u";
  zt(
    u.routes.length > 0,
    "You must provide a non-empty routes array to createRouter",
  );
  let c = u.hydrationRouteProperties || [],
    s = u.mapRouteProperties || Fv,
    d = {},
    y = Hu(u.routes, s, void 0, d),
    g,
    v = u.basename || "/",
    m = u.dataStrategy || ag,
    b = { unstable_middleware: !1, ...u.future },
    z = null,
    O = new Set(),
    L = null,
    Q = null,
    Z = null,
    V = u.hydrationData != null,
    H = sl(y, u.history.location, v),
    K = !1,
    q = null,
    I;
  if (H == null && !u.patchRoutesOnNavigation) {
    let S = Ie(404, { pathname: u.history.location.pathname }),
      { matches: R, route: N } = sm(y);
    ((I = !0), (H = R), (q = { [N.id]: S }));
  } else if (
    (H &&
      !u.hydrationData &&
      pl(H, y, u.history.location.pathname).active &&
      (H = null),
    H)
  )
    if (H.some((S) => S.route.lazy)) I = !1;
    else if (!H.some((S) => S.route.loader)) I = !0;
    else {
      let S = u.hydrationData ? u.hydrationData.loaderData : null,
        R = u.hydrationData ? u.hydrationData.errors : null;
      if (R) {
        let N = H.findIndex((G) => R[G.route.id] !== void 0);
        I = H.slice(0, N + 1).every((G) => !Vc(G.route, S, R));
      } else I = H.every((N) => !Vc(N.route, S, R));
    }
  else {
    ((I = !1), (H = []));
    let S = pl(null, y, u.history.location.pathname);
    S.active && S.matches && ((K = !0), (H = S.matches));
  }
  let F,
    A = {
      historyAction: u.history.action,
      location: u.history.location,
      matches: H,
      initialized: I,
      navigation: jc,
      restoreScrollPosition: u.hydrationData != null ? !1 : null,
      preventScrollReset: !1,
      revalidation: "idle",
      loaderData: (u.hydrationData && u.hydrationData.loaderData) || {},
      actionData: (u.hydrationData && u.hydrationData.actionData) || null,
      errors: (u.hydrationData && u.hydrationData.errors) || q,
      fetchers: new Map(),
      blockers: new Map(),
    },
    tt = "POP",
    lt = !1,
    st,
    Ut = !1,
    Ht = new Map(),
    wt = null,
    Et = !1,
    Ct = !1,
    Nt = new Set(),
    C = new Map(),
    $ = 0,
    et = -1,
    St = new Map(),
    _ = new Set(),
    Y = new Map(),
    P = new Map(),
    W = new Set(),
    rt = new Map(),
    Mt,
    yt = null;
  function Te() {
    if (
      ((z = u.history.listen(({ action: S, location: R, delta: N }) => {
        if (Mt) {
          (Mt(), (Mt = void 0));
          return;
        }
        fe(
          rt.size === 0 || N != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
        );
        let G = $u({
          currentLocation: A.location,
          nextLocation: R,
          historyAction: S,
        });
        if (G && N != null) {
          let J = new Promise((nt) => {
            Mt = nt;
          });
          (u.history.go(N * -1),
            fa(G, {
              state: "blocked",
              location: R,
              proceed() {
                (fa(G, {
                  state: "proceeding",
                  proceed: void 0,
                  reset: void 0,
                  location: R,
                }),
                  J.then(() => u.history.go(N)));
              },
              reset() {
                let nt = new Map(A.blockers);
                (nt.set(G, Ou), ie({ blockers: nt }));
              },
            }));
          return;
        }
        return aa(S, R);
      })),
      o)
    ) {
      hg(r, Ht);
      let S = () => mg(r, Ht);
      (r.addEventListener("pagehide", S),
        (wt = () => r.removeEventListener("pagehide", S)));
    }
    return (
      A.initialized || aa("POP", A.location, { initialHydration: !0 }),
      F
    );
  }
  function Jt() {
    (z && z(),
      wt && wt(),
      O.clear(),
      st && st.abort(),
      A.fetchers.forEach((S, R) => ve(R)),
      A.blockers.forEach((S, R) => vl(R)));
  }
  function oa(S) {
    return (O.add(S), () => O.delete(S));
  }
  function ie(S, R = {}) {
    (S.matches &&
      (S.matches = S.matches.map((J) => {
        let nt = d[J.route.id],
          ot = J.route;
        return ot.element !== nt.element ||
          ot.errorElement !== nt.errorElement ||
          ot.hydrateFallbackElement !== nt.hydrateFallbackElement
          ? { ...J, route: nt }
          : J;
      })),
      (A = { ...A, ...S }));
    let N = [],
      G = [];
    (A.fetchers.forEach((J, nt) => {
      J.state === "idle" && (W.has(nt) ? N.push(nt) : G.push(nt));
    }),
      W.forEach((J) => {
        !A.fetchers.has(J) && !C.has(J) && N.push(J);
      }),
      [...O].forEach((J) =>
        J(A, {
          deletedFetchers: N,
          viewTransitionOpts: R.viewTransitionOpts,
          flushSync: R.flushSync === !0,
        }),
      ),
      N.forEach((J) => ve(J)),
      G.forEach((J) => A.fetchers.delete(J)));
  }
  function ea(S, R, { flushSync: N } = {}) {
    let G =
        A.actionData != null &&
        A.navigation.formMethod != null &&
        Ce(A.navigation.formMethod) &&
        A.navigation.state === "loading" &&
        S.state?._isRedirect !== !0,
      J;
    R.actionData
      ? Object.keys(R.actionData).length > 0
        ? (J = R.actionData)
        : (J = null)
      : G
        ? (J = A.actionData)
        : (J = null);
    let nt = R.loaderData
        ? cm(A.loaderData, R.loaderData, R.matches || [], R.errors)
        : A.loaderData,
      ot = A.blockers;
    ot.size > 0 && ((ot = new Map(ot)), ot.forEach((it, ct) => ot.set(ct, Ou)));
    let ut = Et ? !1 : Wu(S, R.matches || A.matches),
      dt =
        lt === !0 ||
        (A.navigation.formMethod != null &&
          Ce(A.navigation.formMethod) &&
          S.state?._isRedirect !== !0);
    (g && ((y = g), (g = void 0)),
      Et ||
        tt === "POP" ||
        (tt === "PUSH"
          ? u.history.push(S, S.state)
          : tt === "REPLACE" && u.history.replace(S, S.state)));
    let ht;
    if (tt === "POP") {
      let it = Ht.get(A.location.pathname);
      it && it.has(S.pathname)
        ? (ht = { currentLocation: A.location, nextLocation: S })
        : Ht.has(S.pathname) &&
          (ht = { currentLocation: S, nextLocation: A.location });
    } else if (Ut) {
      let it = Ht.get(A.location.pathname);
      (it
        ? it.add(S.pathname)
        : ((it = new Set([S.pathname])), Ht.set(A.location.pathname, it)),
        (ht = { currentLocation: A.location, nextLocation: S }));
    }
    (ie(
      {
        ...R,
        actionData: J,
        loaderData: nt,
        historyAction: tt,
        location: S,
        initialized: !0,
        navigation: jc,
        revalidation: "idle",
        restoreScrollPosition: ut,
        preventScrollReset: dt,
        blockers: ot,
      },
      { viewTransitionOpts: ht, flushSync: N === !0 },
    ),
      (tt = "POP"),
      (lt = !1),
      (Ut = !1),
      (Et = !1),
      (Ct = !1),
      yt?.resolve(),
      (yt = null));
  }
  async function Ql(S, R) {
    if (typeof S == "number") {
      u.history.go(S);
      return;
    }
    let N = Qc(A.location, A.matches, v, S, R?.fromRouteId, R?.relative),
      { path: G, submission: J, error: nt } = tm(!1, N, R),
      ot = A.location,
      ut = Lu(A.location, G, R && R.state);
    ut = { ...ut, ...u.history.encodeLocation(ut) };
    let dt = R && R.replace != null ? R.replace : void 0,
      ht = "PUSH";
    dt === !0
      ? (ht = "REPLACE")
      : dt === !1 ||
        (J != null &&
          Ce(J.formMethod) &&
          J.formAction === A.location.pathname + A.location.search &&
          (ht = "REPLACE"));
    let it =
        R && "preventScrollReset" in R ? R.preventScrollReset === !0 : void 0,
      ct = (R && R.flushSync) === !0,
      _t = $u({ currentLocation: ot, nextLocation: ut, historyAction: ht });
    if (_t) {
      fa(_t, {
        state: "blocked",
        location: ut,
        proceed() {
          (fa(_t, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: ut,
          }),
            Ql(S, R));
        },
        reset() {
          let qt = new Map(A.blockers);
          (qt.set(_t, Ou), ie({ blockers: qt }));
        },
      });
      return;
    }
    await aa(ht, ut, {
      submission: J,
      pendingError: nt,
      preventScrollReset: it,
      replace: R && R.replace,
      enableViewTransition: R && R.viewTransition,
      flushSync: ct,
    });
  }
  function Un() {
    (yt || (yt = yg()), wn(), ie({ revalidation: "loading" }));
    let S = yt.promise;
    return A.navigation.state === "submitting"
      ? S
      : A.navigation.state === "idle"
        ? (aa(A.historyAction, A.location, {
            startUninterruptedRevalidation: !0,
          }),
          S)
        : (aa(tt || A.historyAction, A.navigation.location, {
            overrideNavigation: A.navigation,
            enableViewTransition: Ut === !0,
          }),
          S);
  }
  async function aa(S, R, N) {
    (st && st.abort(),
      (st = null),
      (tt = S),
      (Et = (N && N.startUninterruptedRevalidation) === !0),
      gl(A.location, A.matches),
      (lt = (N && N.preventScrollReset) === !0),
      (Ut = (N && N.enableViewTransition) === !0));
    let G = g || y,
      J = N && N.overrideNavigation,
      nt =
        N?.initialHydration && A.matches && A.matches.length > 0 && !K
          ? A.matches
          : sl(G, R, v),
      ot = (N && N.flushSync) === !0;
    if (
      nt &&
      A.initialized &&
      !Ct &&
      og(A.location, R) &&
      !(N && N.submission && Ce(N.submission.formMethod))
    ) {
      ea(R, { matches: nt }, { flushSync: ot });
      return;
    }
    let ut = pl(nt, G, R.pathname);
    if ((ut.active && ut.matches && (nt = ut.matches), !nt)) {
      let { error: ee, notFoundMatches: pt, route: Gt } = Zl(R.pathname);
      ea(
        R,
        { matches: pt, loaderData: {}, errors: { [Gt.id]: ee } },
        { flushSync: ot },
      );
      return;
    }
    st = new AbortController();
    let dt = zn(u.history, R, st.signal, N && N.submission),
      ht = new Ph(
        u.unstable_getContext ? await u.unstable_getContext() : void 0,
      ),
      it;
    if (N && N.pendingError)
      it = [Bl(nt).route.id, { type: "error", error: N.pendingError }];
    else if (N && N.submission && Ce(N.submission.formMethod)) {
      let ee = await Tr(
        dt,
        R,
        N.submission,
        nt,
        ht,
        ut.active,
        N && N.initialHydration === !0,
        { replace: N.replace, flushSync: ot },
      );
      if (ee.shortCircuited) return;
      if (ee.pendingActionResult) {
        let [pt, Gt] = ee.pendingActionResult;
        if (Xe(Gt) && Bu(Gt.error) && Gt.error.status === 404) {
          ((st = null),
            ea(R, {
              matches: ee.matches,
              loaderData: {},
              errors: { [pt]: Gt.error },
            }));
          return;
        }
      }
      ((nt = ee.matches || nt),
        (it = ee.pendingActionResult),
        (J = qc(R, N.submission)),
        (ot = !1),
        (ut.active = !1),
        (dt = zn(u.history, dt.url, dt.signal)));
    }
    let {
      shortCircuited: ct,
      matches: _t,
      loaderData: qt,
      errors: te,
    } = await Er(
      dt,
      R,
      nt,
      ht,
      ut.active,
      J,
      N && N.submission,
      N && N.fetcherSubmission,
      N && N.replace,
      N && N.initialHydration === !0,
      ot,
      it,
    );
    ct ||
      ((st = null),
      ea(R, { matches: _t || nt, ...fm(it), loaderData: qt, errors: te }));
  }
  async function Tr(S, R, N, G, J, nt, ot, ut = {}) {
    wn();
    let dt = sg(R, N);
    if ((ie({ navigation: dt }, { flushSync: ut.flushSync === !0 }), nt)) {
      let ct = await bl(G, R.pathname, S.signal);
      if (ct.type === "aborted") return { shortCircuited: !0 };
      if (ct.type === "error") {
        let _t = Bl(ct.partialMatches).route.id;
        return {
          matches: ct.partialMatches,
          pendingActionResult: [_t, { type: "error", error: ct.error }],
        };
      } else if (ct.matches) G = ct.matches;
      else {
        let { notFoundMatches: _t, error: qt, route: te } = Zl(R.pathname);
        return {
          matches: _t,
          pendingActionResult: [te.id, { type: "error", error: qt }],
        };
      }
    }
    let ht,
      it = sr(G, R);
    if (!it.route.action && !it.route.lazy)
      ht = {
        type: "error",
        error: Ie(405, {
          method: S.method,
          pathname: R.pathname,
          routeId: it.route.id,
        }),
      };
    else {
      let ct = On(s, d, S, G, it, ot ? [] : c, J),
        _t = await qa(S, ct, J, null);
      if (((ht = _t[it.route.id]), !ht)) {
        for (let qt of G)
          if (_t[qt.route.id]) {
            ht = _t[qt.route.id];
            break;
          }
      }
      if (S.signal.aborted) return { shortCircuited: !0 };
    }
    if (jl(ht)) {
      let ct;
      return (
        ut && ut.replace != null
          ? (ct = ut.replace)
          : (ct =
              im(ht.response.headers.get("Location"), new URL(S.url), v) ===
              A.location.pathname + A.location.search),
        await ba(S, ht, !0, { submission: N, replace: ct }),
        { shortCircuited: !0 }
      );
    }
    if (Xe(ht)) {
      let ct = Bl(G, it.route.id);
      return (
        (ut && ut.replace) !== !0 && (tt = "PUSH"),
        { matches: G, pendingActionResult: [ct.route.id, ht, it.route.id] }
      );
    }
    return { matches: G, pendingActionResult: [it.route.id, ht] };
  }
  async function Er(S, R, N, G, J, nt, ot, ut, dt, ht, it, ct) {
    let _t = nt || qc(R, ot),
      qt = ot || ut || hm(_t),
      te = !Et && !ht;
    if (J) {
      if (te) {
        let re = Ue(ct);
        ie(
          { navigation: _t, ...(re !== void 0 ? { actionData: re } : {}) },
          { flushSync: it },
        );
      }
      let Rt = await bl(N, R.pathname, S.signal);
      if (Rt.type === "aborted") return { shortCircuited: !0 };
      if (Rt.type === "error") {
        let re = Bl(Rt.partialMatches).route.id;
        return {
          matches: Rt.partialMatches,
          loaderData: {},
          errors: { [re]: Rt.error },
        };
      } else if (Rt.matches) N = Rt.matches;
      else {
        let { error: re, notFoundMatches: _l, route: Qe } = Zl(R.pathname);
        return { matches: _l, loaderData: {}, errors: { [Qe.id]: re } };
      }
    }
    let ee = g || y,
      { dsMatches: pt, revalidatingFetchers: Gt } = em(
        S,
        G,
        s,
        d,
        u.history,
        A,
        N,
        qt,
        R,
        ht ? [] : c,
        ht === !0,
        Ct,
        Nt,
        W,
        Y,
        _,
        ee,
        v,
        u.patchRoutesOnNavigation != null,
        ct,
      );
    if (
      ((et = ++$),
      !u.dataStrategy && !pt.some((Rt) => Rt.shouldLoad) && Gt.length === 0)
    ) {
      let Rt = ml();
      return (
        ea(
          R,
          {
            matches: N,
            loaderData: {},
            errors: ct && Xe(ct[1]) ? { [ct[0]]: ct[1].error } : null,
            ...fm(ct),
            ...(Rt ? { fetchers: new Map(A.fetchers) } : {}),
          },
          { flushSync: it },
        ),
        { shortCircuited: !0 }
      );
    }
    if (te) {
      let Rt = {};
      if (!J) {
        Rt.navigation = _t;
        let re = Ue(ct);
        re !== void 0 && (Rt.actionData = re);
      }
      (Gt.length > 0 && (Rt.fetchers = Rr(Gt)), ie(Rt, { flushSync: it }));
    }
    Gt.forEach((Rt) => {
      (ca(Rt.key), Rt.controller && C.set(Rt.key, Rt.controller));
    });
    let sa = () => Gt.forEach((Rt) => ca(Rt.key));
    st && st.signal.addEventListener("abort", sa);
    let { loaderResults: we, fetcherResults: Ee } = await Ju(pt, Gt, S, G);
    if (S.signal.aborted) return { shortCircuited: !0 };
    (st && st.signal.removeEventListener("abort", sa),
      Gt.forEach((Rt) => C.delete(Rt.key)));
    let Ge = or(we);
    if (Ge)
      return (
        await ba(S, Ge.result, !0, { replace: dt }),
        { shortCircuited: !0 }
      );
    if (((Ge = or(Ee)), Ge))
      return (
        _.add(Ge.key),
        await ba(S, Ge.result, !0, { replace: dt }),
        { shortCircuited: !0 }
      );
    let { loaderData: Jl, errors: Ya } = om(A, N, we, ct, Gt, Ee);
    ht && A.errors && (Ya = { ...A.errors, ...Ya });
    let Sa = ml(),
      Ta = yl(et),
      Ea = Sa || Ta || Gt.length > 0;
    return {
      matches: N,
      loaderData: Jl,
      errors: Ya,
      ...(Ea ? { fetchers: new Map(A.fetchers) } : {}),
    };
  }
  function Ue(S) {
    if (S && !Xe(S[1])) return { [S[0]]: S[1].data };
    if (A.actionData)
      return Object.keys(A.actionData).length === 0 ? null : A.actionData;
  }
  function Rr(S) {
    return (
      S.forEach((R) => {
        let N = A.fetchers.get(R.key),
          G = Cu(void 0, N ? N.data : void 0);
        A.fetchers.set(R.key, G);
      }),
      new Map(A.fetchers)
    );
  }
  async function Zu(S, R, N, G) {
    ca(S);
    let J = (G && G.flushSync) === !0,
      nt = g || y,
      ot = Qc(A.location, A.matches, v, N, R, G?.relative),
      ut = sl(nt, ot, v),
      dt = pl(ut, nt, ot);
    if ((dt.active && dt.matches && (ut = dt.matches), !ut)) {
      Wt(S, R, Ie(404, { pathname: ot }), { flushSync: J });
      return;
    }
    let { path: ht, submission: it, error: ct } = tm(!0, ot, G);
    if (ct) {
      Wt(S, R, ct, { flushSync: J });
      return;
    }
    let _t = new Ph(
        u.unstable_getContext ? await u.unstable_getContext() : void 0,
      ),
      qt = (G && G.preventScrollReset) === !0;
    if (it && Ce(it.formMethod)) {
      await Ku(S, R, ht, ut, _t, dt.active, J, qt, it);
      return;
    }
    (Y.set(S, { routeId: R, path: ht }),
      await Vl(S, R, ht, ut, _t, dt.active, J, qt, it));
  }
  async function Ku(S, R, N, G, J, nt, ot, ut, dt) {
    (wn(), Y.delete(S));
    let ht = A.fetchers.get(S);
    Me(S, dg(dt, ht), { flushSync: ot });
    let it = new AbortController(),
      ct = zn(u.history, N, it.signal, dt);
    if (nt) {
      let Pt = await bl(G, new URL(ct.url).pathname, ct.signal, S);
      if (Pt.type === "aborted") return;
      if (Pt.type === "error") {
        Wt(S, R, Pt.error, { flushSync: ot });
        return;
      } else if (Pt.matches) G = Pt.matches;
      else {
        Wt(S, R, Ie(404, { pathname: N }), { flushSync: ot });
        return;
      }
    }
    let _t = sr(G, N);
    if (!_t.route.action && !_t.route.lazy) {
      let Pt = Ie(405, { method: dt.formMethod, pathname: N, routeId: R });
      Wt(S, R, Pt, { flushSync: ot });
      return;
    }
    C.set(S, it);
    let qt = $,
      te = On(s, d, ct, G, _t, c, J),
      pt = (await qa(ct, te, J, S))[_t.route.id];
    if (ct.signal.aborted) {
      C.get(S) === it && C.delete(S);
      return;
    }
    if (W.has(S)) {
      if (jl(pt) || Xe(pt)) {
        Me(S, fl(void 0));
        return;
      }
    } else {
      if (jl(pt))
        if ((C.delete(S), et > qt)) {
          Me(S, fl(void 0));
          return;
        } else
          return (
            _.add(S),
            Me(S, Cu(dt)),
            ba(ct, pt, !1, { fetcherSubmission: dt, preventScrollReset: ut })
          );
      if (Xe(pt)) {
        Wt(S, R, pt.error);
        return;
      }
    }
    let Gt = A.navigation.location || A.location,
      sa = zn(u.history, Gt, it.signal),
      we = g || y,
      Ee =
        A.navigation.state !== "idle"
          ? sl(we, A.navigation.location, v)
          : A.matches;
    zt(Ee, "Didn't find any matches after fetcher action");
    let Ge = ++$;
    St.set(S, Ge);
    let Jl = Cu(dt, pt.data);
    A.fetchers.set(S, Jl);
    let { dsMatches: Ya, revalidatingFetchers: Sa } = em(
      sa,
      J,
      s,
      d,
      u.history,
      A,
      Ee,
      dt,
      Gt,
      c,
      !1,
      Ct,
      Nt,
      W,
      Y,
      _,
      we,
      v,
      u.patchRoutesOnNavigation != null,
      [_t.route.id, pt],
    );
    (Sa.filter((Pt) => Pt.key !== S).forEach((Pt) => {
      let Xa = Pt.key,
        Pu = A.fetchers.get(Xa),
        Iu = Cu(void 0, Pu ? Pu.data : void 0);
      (A.fetchers.set(Xa, Iu),
        ca(Xa),
        Pt.controller && C.set(Xa, Pt.controller));
    }),
      ie({ fetchers: new Map(A.fetchers) }));
    let Ta = () => Sa.forEach((Pt) => ca(Pt.key));
    it.signal.addEventListener("abort", Ta);
    let { loaderResults: Ea, fetcherResults: Rt } = await Ju(Ya, Sa, sa, J);
    if (it.signal.aborted) return;
    if (
      (it.signal.removeEventListener("abort", Ta),
      St.delete(S),
      C.delete(S),
      Sa.forEach((Pt) => C.delete(Pt.key)),
      A.fetchers.has(S))
    ) {
      let Pt = fl(pt.data);
      A.fetchers.set(S, Pt);
    }
    let re = or(Ea);
    if (re) return ba(sa, re.result, !1, { preventScrollReset: ut });
    if (((re = or(Rt)), re))
      return (_.add(re.key), ba(sa, re.result, !1, { preventScrollReset: ut }));
    let { loaderData: _l, errors: Qe } = om(A, Ee, Ea, void 0, Sa, Rt);
    (yl(Ge),
      A.navigation.state === "loading" && Ge > et
        ? (zt(tt, "Expected pending action"),
          st && st.abort(),
          ea(A.navigation.location, {
            matches: Ee,
            loaderData: _l,
            errors: Qe,
            fetchers: new Map(A.fetchers),
          }))
        : (ie({
            errors: Qe,
            loaderData: cm(A.loaderData, _l, Ee, Qe),
            fetchers: new Map(A.fetchers),
          }),
          (Ct = !1)));
  }
  async function Vl(S, R, N, G, J, nt, ot, ut, dt) {
    let ht = A.fetchers.get(S);
    Me(S, Cu(dt, ht ? ht.data : void 0), { flushSync: ot });
    let it = new AbortController(),
      ct = zn(u.history, N, it.signal);
    if (nt) {
      let Gt = await bl(G, new URL(ct.url).pathname, ct.signal, S);
      if (Gt.type === "aborted") return;
      if (Gt.type === "error") {
        Wt(S, R, Gt.error, { flushSync: ot });
        return;
      } else if (Gt.matches) G = Gt.matches;
      else {
        Wt(S, R, Ie(404, { pathname: N }), { flushSync: ot });
        return;
      }
    }
    let _t = sr(G, N);
    C.set(S, it);
    let qt = $,
      te = On(s, d, ct, G, _t, c, J),
      pt = (await qa(ct, te, J, S))[_t.route.id];
    if ((C.get(S) === it && C.delete(S), !ct.signal.aborted)) {
      if (W.has(S)) {
        Me(S, fl(void 0));
        return;
      }
      if (jl(pt))
        if (et > qt) {
          Me(S, fl(void 0));
          return;
        } else {
          (_.add(S), await ba(ct, pt, !1, { preventScrollReset: ut }));
          return;
        }
      if (Xe(pt)) {
        Wt(S, R, pt.error);
        return;
      }
      Me(S, fl(pt.data));
    }
  }
  async function ba(
    S,
    R,
    N,
    {
      submission: G,
      fetcherSubmission: J,
      preventScrollReset: nt,
      replace: ot,
    } = {},
  ) {
    R.response.headers.has("X-Remix-Revalidate") && (Ct = !0);
    let ut = R.response.headers.get("Location");
    (zt(ut, "Expected a Location header on the redirect Response"),
      (ut = im(ut, new URL(S.url), v)));
    let dt = Lu(A.location, ut, { _isRedirect: !0 });
    if (o) {
      let te = !1;
      if (R.response.headers.has("X-Remix-Reload-Document")) te = !0;
      else if (tf(ut)) {
        const ee = Tm(ut, !0);
        te = ee.origin !== r.location.origin || ta(ee.pathname, v) == null;
      }
      if (te) {
        ot ? r.location.replace(ut) : r.location.assign(ut);
        return;
      }
    }
    st = null;
    let ht =
        ot === !0 || R.response.headers.has("X-Remix-Replace")
          ? "REPLACE"
          : "PUSH",
      { formMethod: it, formAction: ct, formEncType: _t } = A.navigation;
    !G && !J && it && ct && _t && (G = hm(A.navigation));
    let qt = G || J;
    if (Jv.has(R.response.status) && qt && Ce(qt.formMethod))
      await aa(ht, dt, {
        submission: { ...qt, formAction: ut },
        preventScrollReset: nt || lt,
        enableViewTransition: N ? Ut : void 0,
      });
    else {
      let te = qc(dt, G);
      await aa(ht, dt, {
        overrideNavigation: te,
        fetcherSubmission: J,
        preventScrollReset: nt || lt,
        enableViewTransition: N ? Ut : void 0,
      });
    }
  }
  async function qa(S, R, N, G) {
    let J,
      nt = {};
    try {
      J = await lg(m, S, R, G, N, !1);
    } catch (ot) {
      return (
        R.filter((ut) => ut.shouldLoad).forEach((ut) => {
          nt[ut.route.id] = { type: "error", error: ot };
        }),
        nt
      );
    }
    if (S.signal.aborted) return nt;
    for (let [ot, ut] of Object.entries(J))
      if (cg(ut)) {
        let dt = ut.result;
        nt[ot] = { type: "redirect", response: ig(dt, S, ot, R, v) };
      } else nt[ot] = await ug(ut);
    return nt;
  }
  async function Ju(S, R, N, G) {
    let J = qa(N, S, G, null),
      nt = Promise.all(
        R.map(async (dt) => {
          if (dt.matches && dt.match && dt.request && dt.controller) {
            let it = (await qa(dt.request, dt.matches, G, dt.key))[
              dt.match.route.id
            ];
            return { [dt.key]: it };
          } else
            return Promise.resolve({
              [dt.key]: {
                type: "error",
                error: Ie(404, { pathname: dt.path }),
              },
            });
        }),
      ),
      ot = await J,
      ut = (await nt).reduce((dt, ht) => Object.assign(dt, ht), {});
    return { loaderResults: ot, fetcherResults: ut };
  }
  function wn() {
    ((Ct = !0),
      Y.forEach((S, R) => {
        (C.has(R) && Nt.add(R), ca(R));
      }));
  }
  function Me(S, R, N = {}) {
    (A.fetchers.set(S, R),
      ie(
        { fetchers: new Map(A.fetchers) },
        { flushSync: (N && N.flushSync) === !0 },
      ));
  }
  function Wt(S, R, N, G = {}) {
    let J = Bl(A.matches, R);
    (ve(S),
      ie(
        { errors: { [J.route.id]: N }, fetchers: new Map(A.fetchers) },
        { flushSync: (G && G.flushSync) === !0 },
      ));
  }
  function la(S) {
    return (
      P.set(S, (P.get(S) || 0) + 1),
      W.has(S) && W.delete(S),
      A.fetchers.get(S) || kv
    );
  }
  function ve(S) {
    let R = A.fetchers.get(S);
    (C.has(S) && !(R && R.state === "loading" && St.has(S)) && ca(S),
      Y.delete(S),
      St.delete(S),
      _.delete(S),
      W.delete(S),
      Nt.delete(S),
      A.fetchers.delete(S));
  }
  function xr(S) {
    let R = (P.get(S) || 0) - 1;
    (R <= 0 ? (P.delete(S), W.add(S)) : P.set(S, R),
      ie({ fetchers: new Map(A.fetchers) }));
  }
  function ca(S) {
    let R = C.get(S);
    R && (R.abort(), C.delete(S));
  }
  function ku(S) {
    for (let R of S) {
      let N = la(R),
        G = fl(N.data);
      A.fetchers.set(R, G);
    }
  }
  function ml() {
    let S = [],
      R = !1;
    for (let N of _) {
      let G = A.fetchers.get(N);
      (zt(G, `Expected fetcher: ${N}`),
        G.state === "loading" && (_.delete(N), S.push(N), (R = !0)));
    }
    return (ku(S), R);
  }
  function yl(S) {
    let R = [];
    for (let [N, G] of St)
      if (G < S) {
        let J = A.fetchers.get(N);
        (zt(J, `Expected fetcher: ${N}`),
          J.state === "loading" && (ca(N), St.delete(N), R.push(N)));
      }
    return (ku(R), R.length > 0);
  }
  function _a(S, R) {
    let N = A.blockers.get(S) || Ou;
    return (rt.get(S) !== R && rt.set(S, R), N);
  }
  function vl(S) {
    (A.blockers.delete(S), rt.delete(S));
  }
  function fa(S, R) {
    let N = A.blockers.get(S) || Ou;
    zt(
      (N.state === "unblocked" && R.state === "blocked") ||
        (N.state === "blocked" && R.state === "blocked") ||
        (N.state === "blocked" && R.state === "proceeding") ||
        (N.state === "blocked" && R.state === "unblocked") ||
        (N.state === "proceeding" && R.state === "unblocked"),
      `Invalid blocker state transition: ${N.state} -> ${R.state}`,
    );
    let G = new Map(A.blockers);
    (G.set(S, R), ie({ blockers: G }));
  }
  function $u({ currentLocation: S, nextLocation: R, historyAction: N }) {
    if (rt.size === 0) return;
    rt.size > 1 && fe(!1, "A router only supports one blocker at a time");
    let G = Array.from(rt.entries()),
      [J, nt] = G[G.length - 1],
      ot = A.blockers.get(J);
    if (
      !(ot && ot.state === "proceeding") &&
      nt({ currentLocation: S, nextLocation: R, historyAction: N })
    )
      return J;
  }
  function Zl(S) {
    let R = Ie(404, { pathname: S }),
      N = g || y,
      { matches: G, route: J } = sm(N);
    return { notFoundMatches: G, route: J, error: R };
  }
  function Fu(S, R, N) {
    if (((L = S), (Z = R), (Q = N || null), !V && A.navigation === jc)) {
      V = !0;
      let G = Wu(A.location, A.matches);
      G != null && ie({ restoreScrollPosition: G });
    }
    return () => {
      ((L = null), (Z = null), (Q = null));
    };
  }
  function Kl(S, R) {
    return (
      (Q &&
        Q(
          S,
          R.map((G) => Rv(G, A.loaderData)),
        )) ||
      S.key
    );
  }
  function gl(S, R) {
    if (L && Z) {
      let N = Kl(S, R);
      L[N] = Z();
    }
  }
  function Wu(S, R) {
    if (L) {
      let N = Kl(S, R),
        G = L[N];
      if (typeof G == "number") return G;
    }
    return null;
  }
  function pl(S, R, N) {
    if (u.patchRoutesOnNavigation)
      if (S) {
        if (Object.keys(S[0].params).length > 0)
          return { active: !0, matches: fr(R, N, v, !0) };
      } else return { active: !0, matches: fr(R, N, v, !0) || [] };
    return { active: !1, matches: null };
  }
  async function bl(S, R, N, G) {
    if (!u.patchRoutesOnNavigation) return { type: "success", matches: S };
    let J = S;
    for (;;) {
      let nt = g == null,
        ot = g || y,
        ut = d;
      try {
        await u.patchRoutesOnNavigation({
          signal: N,
          path: R,
          matches: J,
          fetcherKey: G,
          patch: (it, ct) => {
            N.aborted || am(it, ct, ot, ut, s, !1);
          },
        });
      } catch (it) {
        return { type: "error", error: it, partialMatches: J };
      } finally {
        nt && !N.aborted && (y = [...y]);
      }
      if (N.aborted) return { type: "aborted" };
      let dt = sl(ot, R, v);
      if (dt) return { type: "success", matches: dt };
      let ht = fr(ot, R, v, !0);
      if (
        !ht ||
        (J.length === ht.length &&
          J.every((it, ct) => it.route.id === ht[ct].route.id))
      )
        return { type: "success", matches: null };
      J = ht;
    }
  }
  function Nn(S) {
    ((d = {}), (g = Hu(S, s, void 0, d)));
  }
  function Ln(S, R, N = !1) {
    let G = g == null;
    (am(S, R, g || y, d, s, N), G && ((y = [...y]), ie({})));
  }
  return (
    (F = {
      get basename() {
        return v;
      },
      get future() {
        return b;
      },
      get state() {
        return A;
      },
      get routes() {
        return y;
      },
      get window() {
        return r;
      },
      initialize: Te,
      subscribe: oa,
      enableScrollRestoration: Fu,
      navigate: Ql,
      fetch: Zu,
      revalidate: Un,
      createHref: (S) => u.history.createHref(S),
      encodeLocation: (S) => u.history.encodeLocation(S),
      getFetcher: la,
      deleteFetcher: xr,
      dispose: Jt,
      getBlocker: _a,
      deleteBlocker: vl,
      patchRoutes: Ln,
      _internalFetchControllers: C,
      _internalSetRoutes: Nn,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(S) {
        ie(S);
      },
    }),
    F
  );
}
function Pv(u) {
  return (
    u != null &&
    (("formData" in u && u.formData != null) ||
      ("body" in u && u.body !== void 0))
  );
}
function Qc(u, r, o, c, s, d) {
  let y, g;
  if (s) {
    y = [];
    for (let m of r)
      if ((y.push(m), m.route.id === s)) {
        g = m;
        break;
      }
  } else ((y = r), (g = r[r.length - 1]));
  let v = Ic(c || ".", Pc(y), ta(u.pathname, o) || u.pathname, d === "path");
  if (
    (c == null && ((v.search = u.search), (v.hash = u.hash)),
    (c == null || c === "" || c === ".") && g)
  ) {
    let m = ef(v.search);
    if (g.route.index && !m)
      v.search = v.search ? v.search.replace(/^\?/, "?index&") : "?index";
    else if (!g.route.index && m) {
      let b = new URLSearchParams(v.search),
        z = b.getAll("index");
      (b.delete("index"),
        z.filter((L) => L).forEach((L) => b.append("index", L)));
      let O = b.toString();
      v.search = O ? `?${O}` : "";
    }
  }
  return (
    o !== "/" && (v.pathname = Bv({ basename: o, pathname: v.pathname })),
    dl(v)
  );
}
function tm(u, r, o) {
  if (!o || !Pv(o)) return { path: r };
  if (o.formMethod && !fg(o.formMethod))
    return { path: r, error: Ie(405, { method: o.formMethod }) };
  let c = () => ({ path: r, error: Ie(400, { type: "invalid-body" }) }),
    d = (o.formMethod || "get").toUpperCase(),
    y = Nm(r);
  if (o.body !== void 0) {
    if (o.formEncType === "text/plain") {
      if (!Ce(d)) return c();
      let z =
        typeof o.body == "string"
          ? o.body
          : o.body instanceof FormData || o.body instanceof URLSearchParams
            ? Array.from(o.body.entries()).reduce(
                (O, [L, Q]) => `${O}${L}=${Q}
`,
                "",
              )
            : String(o.body);
      return {
        path: r,
        submission: {
          formMethod: d,
          formAction: y,
          formEncType: o.formEncType,
          formData: void 0,
          json: void 0,
          text: z,
        },
      };
    } else if (o.formEncType === "application/json") {
      if (!Ce(d)) return c();
      try {
        let z = typeof o.body == "string" ? JSON.parse(o.body) : o.body;
        return {
          path: r,
          submission: {
            formMethod: d,
            formAction: y,
            formEncType: o.formEncType,
            formData: void 0,
            json: z,
            text: void 0,
          },
        };
      } catch {
        return c();
      }
    }
  }
  zt(
    typeof FormData == "function",
    "FormData is not available in this environment",
  );
  let g, v;
  if (o.formData) ((g = Kc(o.formData)), (v = o.formData));
  else if (o.body instanceof FormData) ((g = Kc(o.body)), (v = o.body));
  else if (o.body instanceof URLSearchParams) ((g = o.body), (v = rm(g)));
  else if (o.body == null) ((g = new URLSearchParams()), (v = new FormData()));
  else
    try {
      ((g = new URLSearchParams(o.body)), (v = rm(g)));
    } catch {
      return c();
    }
  let m = {
    formMethod: d,
    formAction: y,
    formEncType: (o && o.formEncType) || "application/x-www-form-urlencoded",
    formData: v,
    json: void 0,
    text: void 0,
  };
  if (Ce(m.formMethod)) return { path: r, submission: m };
  let b = hl(r);
  return (
    u && b.search && ef(b.search) && g.append("index", ""),
    (b.search = `?${g}`),
    { path: dl(b), submission: m }
  );
}
function em(u, r, o, c, s, d, y, g, v, m, b, z, O, L, Q, Z, V, H, K, q) {
  let I = q ? (Xe(q[1]) ? q[1].error : q[1].data) : void 0,
    F = s.createURL(d.location),
    A = s.createURL(v),
    tt;
  if (b && d.errors) {
    let Et = Object.keys(d.errors)[0];
    tt = y.findIndex((Ct) => Ct.route.id === Et);
  } else if (q && Xe(q[1])) {
    let Et = q[0];
    tt = y.findIndex((Ct) => Ct.route.id === Et) - 1;
  }
  let lt = q ? q[1].statusCode : void 0,
    st = lt && lt >= 400,
    Ut = {
      currentUrl: F,
      currentParams: d.matches[0]?.params || {},
      nextUrl: A,
      nextParams: y[0].params,
      ...g,
      actionResult: I,
      actionStatus: lt,
    },
    Ht = y.map((Et, Ct) => {
      let { route: Nt } = Et,
        C = null;
      if (
        (tt != null && Ct > tt
          ? (C = !1)
          : Nt.lazy
            ? (C = !0)
            : Nt.loader == null
              ? (C = !1)
              : b
                ? (C = Vc(Nt, d.loaderData, d.errors))
                : Iv(d.loaderData, d.matches[Ct], Et) && (C = !0),
        C !== null)
      )
        return Zc(o, c, u, Et, m, r, C);
      let $ = st
          ? !1
          : z ||
            F.pathname + F.search === A.pathname + A.search ||
            F.search !== A.search ||
            tg(d.matches[Ct], Et),
        et = { ...Ut, defaultShouldRevalidate: $ },
        St = vr(Et, et);
      return Zc(o, c, u, Et, m, r, St, et);
    }),
    wt = [];
  return (
    Q.forEach((Et, Ct) => {
      if (b || !y.some((P) => P.route.id === Et.routeId) || L.has(Ct)) return;
      let Nt = d.fetchers.get(Ct),
        C = Nt && Nt.state !== "idle" && Nt.data === void 0,
        $ = sl(V, Et.path, H);
      if (!$) {
        if (K && C) return;
        wt.push({
          key: Ct,
          routeId: Et.routeId,
          path: Et.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (Z.has(Ct)) return;
      let et = sr($, Et.path),
        St = new AbortController(),
        _ = zn(s, Et.path, St.signal),
        Y = null;
      if (O.has(Ct)) (O.delete(Ct), (Y = On(o, c, _, $, et, m, r)));
      else if (C) z && (Y = On(o, c, _, $, et, m, r));
      else {
        let P = { ...Ut, defaultShouldRevalidate: st ? !1 : z };
        vr(et, P) && (Y = On(o, c, _, $, et, m, r, P));
      }
      Y &&
        wt.push({
          key: Ct,
          routeId: Et.routeId,
          path: Et.path,
          matches: Y,
          match: et,
          request: _,
          controller: St,
        });
    }),
    { dsMatches: Ht, revalidatingFetchers: wt }
  );
}
function Vc(u, r, o) {
  if (u.lazy) return !0;
  if (!u.loader) return !1;
  let c = r != null && u.id in r,
    s = o != null && o[u.id] !== void 0;
  return !c && s
    ? !1
    : typeof u.loader == "function" && u.loader.hydrate === !0
      ? !0
      : !c && !s;
}
function Iv(u, r, o) {
  let c = !r || o.route.id !== r.route.id,
    s = !u.hasOwnProperty(o.route.id);
  return c || s;
}
function tg(u, r) {
  let o = u.route.path;
  return (
    u.pathname !== r.pathname ||
    (o != null && o.endsWith("*") && u.params["*"] !== r.params["*"])
  );
}
function vr(u, r) {
  if (u.route.shouldRevalidate) {
    let o = u.route.shouldRevalidate(r);
    if (typeof o == "boolean") return o;
  }
  return r.defaultShouldRevalidate;
}
function am(u, r, o, c, s, d) {
  let y;
  if (u) {
    let m = c[u];
    (zt(m, `No route found to patch children into: routeId = ${u}`),
      m.children || (m.children = []),
      (y = m.children));
  } else y = o;
  let g = [],
    v = [];
  if (
    (r.forEach((m) => {
      let b = y.find((z) => zm(m, z));
      b ? v.push({ existingRoute: b, newRoute: m }) : g.push(m);
    }),
    g.length > 0)
  ) {
    let m = Hu(g, s, [u || "_", "patch", String(y?.length || "0")], c);
    y.push(...m);
  }
  if (d && v.length > 0)
    for (let m = 0; m < v.length; m++) {
      let { existingRoute: b, newRoute: z } = v[m],
        O = b,
        [L] = Hu([z], s, [], {}, !0);
      Object.assign(O, {
        element: L.element ? L.element : O.element,
        errorElement: L.errorElement ? L.errorElement : O.errorElement,
        hydrateFallbackElement: L.hydrateFallbackElement
          ? L.hydrateFallbackElement
          : O.hydrateFallbackElement,
      });
    }
}
function zm(u, r) {
  return "id" in u && "id" in r && u.id === r.id
    ? !0
    : u.index === r.index &&
        u.path === r.path &&
        u.caseSensitive === r.caseSensitive
      ? (!u.children || u.children.length === 0) &&
        (!r.children || r.children.length === 0)
        ? !0
        : u.children.every((o, c) => r.children?.some((s) => zm(o, s)))
      : !1;
}
var lm = new WeakMap(),
  Om = ({ key: u, route: r, manifest: o, mapRouteProperties: c }) => {
    let s = o[r.id];
    if (
      (zt(s, "No route found in manifest"),
      !s.lazy || typeof s.lazy != "object")
    )
      return;
    let d = s.lazy[u];
    if (!d) return;
    let y = lm.get(s);
    y || ((y = {}), lm.set(s, y));
    let g = y[u];
    if (g) return g;
    let v = (async () => {
      let m = _v(u),
        z = s[u] !== void 0 && u !== "hasErrorBoundary";
      if (m)
        (fe(
          !m,
          "Route property " +
            u +
            " is not a supported lazy route property. This property will be ignored.",
        ),
          (y[u] = Promise.resolve()));
      else if (z)
        fe(
          !1,
          `Route "${s.id}" has a static property "${u}" defined. The lazy property will be ignored.`,
        );
      else {
        let O = await d();
        O != null && (Object.assign(s, { [u]: O }), Object.assign(s, c(s)));
      }
      typeof s.lazy == "object" &&
        ((s.lazy[u] = void 0),
        Object.values(s.lazy).every((O) => O === void 0) && (s.lazy = void 0));
    })();
    return ((y[u] = v), v);
  },
  nm = new WeakMap();
function eg(u, r, o, c, s) {
  let d = o[u.id];
  if ((zt(d, "No route found in manifest"), !u.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof u.lazy == "function") {
    let b = nm.get(d);
    if (b) return { lazyRoutePromise: b, lazyHandlerPromise: b };
    let z = (async () => {
      zt(typeof u.lazy == "function", "No lazy route function found");
      let O = await u.lazy(),
        L = {};
      for (let Q in O) {
        let Z = O[Q];
        if (Z === void 0) continue;
        let V = Tv(Q),
          K = d[Q] !== void 0 && Q !== "hasErrorBoundary";
        V
          ? fe(
              !V,
              "Route property " +
                Q +
                " is not a supported property to be returned from a lazy route function. This property will be ignored.",
            )
          : K
            ? fe(
                !K,
                `Route "${d.id}" has a static property "${Q}" defined but its lazy function is also returning a value for this property. The lazy route property "${Q}" will be ignored.`,
              )
            : (L[Q] = Z);
      }
      (Object.assign(d, L), Object.assign(d, { ...c(d), lazy: void 0 }));
    })();
    return (
      nm.set(d, z),
      z.catch(() => {}),
      { lazyRoutePromise: z, lazyHandlerPromise: z }
    );
  }
  let y = Object.keys(u.lazy),
    g = [],
    v;
  for (let b of y) {
    if (s && s.includes(b)) continue;
    let z = Om({ key: b, route: u, manifest: o, mapRouteProperties: c });
    z && (g.push(z), b === r && (v = z));
  }
  let m = g.length > 0 ? Promise.all(g).then(() => {}) : void 0;
  return (
    m?.catch(() => {}),
    v?.catch(() => {}),
    { lazyRoutePromise: m, lazyHandlerPromise: v }
  );
}
async function um(u) {
  let r = u.matches.filter((s) => s.shouldLoad),
    o = {};
  return (
    (await Promise.all(r.map((s) => s.resolve()))).forEach((s, d) => {
      o[r[d].route.id] = s;
    }),
    o
  );
}
async function ag(u) {
  return u.matches.some((r) => r.route.unstable_middleware)
    ? Cm(
        u,
        !1,
        () => um(u),
        (r, o) => ({ [o]: { type: "error", result: r } }),
      )
    : um(u);
}
async function Cm(u, r, o, c) {
  let { matches: s, request: d, params: y, context: g } = u,
    v = { handlerResult: void 0 };
  try {
    let m = s.flatMap((z) =>
        z.route.unstable_middleware
          ? z.route.unstable_middleware.map((O) => [z.route.id, O])
          : [],
      ),
      b = await Um({ request: d, params: y, context: g }, m, r, v, o);
    return r ? b : v.handlerResult;
  } catch (m) {
    if (!v.middlewareError) throw m;
    let b = await c(v.middlewareError.error, v.middlewareError.routeId);
    return v.handlerResult ? Object.assign(v.handlerResult, b) : b;
  }
}
async function Um(u, r, o, c, s, d = 0) {
  let { request: y } = u;
  if (y.signal.aborted)
    throw y.signal.reason
      ? y.signal.reason
      : new Error(
          `Request aborted without an \`AbortSignal.reason\`: ${y.method} ${y.url}`,
        );
  let g = r[d];
  if (!g) return ((c.handlerResult = await s()), c.handlerResult);
  let [v, m] = g,
    b = !1,
    z,
    O = async () => {
      if (b) throw new Error("You may only call `next()` once per middleware");
      ((b = !0), await Um(u, r, o, c, s, d + 1));
    };
  try {
    let L = await m(
      { request: u.request, params: u.params, context: u.context },
      O,
    );
    return b ? (L === void 0 ? z : L) : O();
  } catch (L) {
    throw (
      c.middlewareError
        ? c.middlewareError.error !== L &&
          (c.middlewareError = { routeId: v, error: L })
        : (c.middlewareError = { routeId: v, error: L }),
      L
    );
  }
}
function wm(u, r, o, c, s) {
  let d = Om({
      key: "unstable_middleware",
      route: c.route,
      manifest: r,
      mapRouteProperties: u,
    }),
    y = eg(c.route, Ce(o.method) ? "action" : "loader", r, u, s);
  return {
    middleware: d,
    route: y.lazyRoutePromise,
    handler: y.lazyHandlerPromise,
  };
}
function Zc(u, r, o, c, s, d, y, g = null) {
  let v = !1,
    m = wm(u, r, o, c, s);
  return {
    ...c,
    _lazyPromises: m,
    shouldLoad: y,
    unstable_shouldRevalidateArgs: g,
    unstable_shouldCallHandler(b) {
      return (
        (v = !0),
        g
          ? typeof b == "boolean"
            ? vr(c, { ...g, defaultShouldRevalidate: b })
            : vr(c, g)
          : y
      );
    },
    resolve(b) {
      return v || y || (b && !Ce(o.method) && (c.route.lazy || c.route.loader))
        ? ng({
            request: o,
            match: c,
            lazyHandlerPromise: m?.handler,
            lazyRoutePromise: m?.route,
            handlerOverride: b,
            scopedContext: d,
          })
        : Promise.resolve({ type: "data", result: void 0 });
    },
  };
}
function On(u, r, o, c, s, d, y, g = null) {
  return c.map((v) =>
    v.route.id !== s.route.id
      ? {
          ...v,
          shouldLoad: !1,
          unstable_shouldRevalidateArgs: g,
          unstable_shouldCallHandler: () => !1,
          _lazyPromises: wm(u, r, o, v, d),
          resolve: () => Promise.resolve({ type: "data", result: void 0 }),
        }
      : Zc(u, r, o, v, d, y, !0, g),
  );
}
async function lg(u, r, o, c, s, d) {
  o.some((m) => m._lazyPromises?.middleware) &&
    (await Promise.all(o.map((m) => m._lazyPromises?.middleware)));
  let y = { request: r, params: o[0].params, context: s, matches: o },
    v = await u({
      ...y,
      fetcherKey: c,
      unstable_runClientMiddleware: (m) => {
        let b = y;
        return Cm(
          b,
          !1,
          () =>
            m({
              ...b,
              fetcherKey: c,
              unstable_runClientMiddleware: () => {
                throw new Error(
                  "Cannot call `unstable_runClientMiddleware()` from within an `unstable_runClientMiddleware` handler",
                );
              },
            }),
          (z, O) => ({ [O]: { type: "error", result: z } }),
        );
      },
    });
  try {
    await Promise.all(
      o.flatMap((m) => [m._lazyPromises?.handler, m._lazyPromises?.route]),
    );
  } catch {}
  return v;
}
async function ng({
  request: u,
  match: r,
  lazyHandlerPromise: o,
  lazyRoutePromise: c,
  handlerOverride: s,
  scopedContext: d,
}) {
  let y,
    g,
    v = Ce(u.method),
    m = v ? "action" : "loader",
    b = (z) => {
      let O,
        L = new Promise((V, H) => (O = H));
      ((g = () => O()), u.signal.addEventListener("abort", g));
      let Q = (V) =>
          typeof z != "function"
            ? Promise.reject(
                new Error(
                  `You cannot call the handler for a route which defines a boolean "${m}" [routeId: ${r.route.id}]`,
                ),
              )
            : z(
                { request: u, params: r.params, context: d },
                ...(V !== void 0 ? [V] : []),
              ),
        Z = (async () => {
          try {
            return { type: "data", result: await (s ? s((H) => Q(H)) : Q()) };
          } catch (V) {
            return { type: "error", result: V };
          }
        })();
      return Promise.race([Z, L]);
    };
  try {
    let z = v ? r.route.action : r.route.loader;
    if (o || c)
      if (z) {
        let O,
          [L] = await Promise.all([
            b(z).catch((Q) => {
              O = Q;
            }),
            o,
            c,
          ]);
        if (O !== void 0) throw O;
        y = L;
      } else {
        await o;
        let O = v ? r.route.action : r.route.loader;
        if (O) [y] = await Promise.all([b(O), c]);
        else if (m === "action") {
          let L = new URL(u.url),
            Q = L.pathname + L.search;
          throw Ie(405, { method: u.method, pathname: Q, routeId: r.route.id });
        } else return { type: "data", result: void 0 };
      }
    else if (z) y = await b(z);
    else {
      let O = new URL(u.url),
        L = O.pathname + O.search;
      throw Ie(404, { pathname: L });
    }
  } catch (z) {
    return { type: "error", result: z };
  } finally {
    g && u.signal.removeEventListener("abort", g);
  }
  return y;
}
async function ug(u) {
  let { result: r, type: o } = u;
  if (Lm(r)) {
    let c;
    try {
      let s = r.headers.get("Content-Type");
      s && /\bapplication\/json\b/.test(s)
        ? r.body == null
          ? (c = null)
          : (c = await r.json())
        : (c = await r.text());
    } catch (s) {
      return { type: "error", error: s };
    }
    return o === "error"
      ? {
          type: "error",
          error: new yr(r.status, r.statusText, c),
          statusCode: r.status,
          headers: r.headers,
        }
      : { type: "data", data: c, statusCode: r.status, headers: r.headers };
  }
  return o === "error"
    ? dm(r)
      ? r.data instanceof Error
        ? {
            type: "error",
            error: r.data,
            statusCode: r.init?.status,
            headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
          }
        : {
            type: "error",
            error: new yr(r.init?.status || 500, void 0, r.data),
            statusCode: Bu(r) ? r.status : void 0,
            headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
          }
      : { type: "error", error: r, statusCode: Bu(r) ? r.status : void 0 }
    : dm(r)
      ? {
          type: "data",
          data: r.data,
          statusCode: r.init?.status,
          headers: r.init?.headers ? new Headers(r.init.headers) : void 0,
        }
      : { type: "data", data: r };
}
function ig(u, r, o, c, s) {
  let d = u.headers.get("Location");
  if (
    (zt(
      d,
      "Redirects returned/thrown from loaders/actions must have a Location header",
    ),
    !tf(d))
  ) {
    let y = c.slice(0, c.findIndex((g) => g.route.id === o) + 1);
    ((d = Qc(new URL(r.url), y, s, d)), u.headers.set("Location", d));
  }
  return u;
}
function im(u, r, o) {
  if (tf(u)) {
    let c = u,
      s = c.startsWith("//") ? new URL(r.protocol + c) : new URL(c),
      d = ta(s.pathname, o) != null;
    if (s.origin === r.origin && d) return s.pathname + s.search + s.hash;
  }
  return u;
}
function zn(u, r, o, c) {
  let s = u.createURL(Nm(r)).toString(),
    d = { signal: o };
  if (c && Ce(c.formMethod)) {
    let { formMethod: y, formEncType: g } = c;
    ((d.method = y.toUpperCase()),
      g === "application/json"
        ? ((d.headers = new Headers({ "Content-Type": g })),
          (d.body = JSON.stringify(c.json)))
        : g === "text/plain"
          ? (d.body = c.text)
          : g === "application/x-www-form-urlencoded" && c.formData
            ? (d.body = Kc(c.formData))
            : (d.body = c.formData));
  }
  return new Request(s, d);
}
function Kc(u) {
  let r = new URLSearchParams();
  for (let [o, c] of u.entries())
    r.append(o, typeof c == "string" ? c : c.name);
  return r;
}
function rm(u) {
  let r = new FormData();
  for (let [o, c] of u.entries()) r.append(o, c);
  return r;
}
function rg(u, r, o, c = !1, s = !1) {
  let d = {},
    y = null,
    g,
    v = !1,
    m = {},
    b = o && Xe(o[1]) ? o[1].error : void 0;
  return (
    u.forEach((z) => {
      if (!(z.route.id in r)) return;
      let O = z.route.id,
        L = r[O];
      if (
        (zt(!jl(L), "Cannot handle redirect results in processLoaderData"),
        Xe(L))
      ) {
        let Q = L.error;
        if ((b !== void 0 && ((Q = b), (b = void 0)), (y = y || {}), s))
          y[O] = Q;
        else {
          let Z = Bl(u, O);
          y[Z.route.id] == null && (y[Z.route.id] = Q);
        }
        (c || (d[O] = Am),
          v || ((v = !0), (g = Bu(L.error) ? L.error.status : 500)),
          L.headers && (m[O] = L.headers));
      } else
        ((d[O] = L.data),
          L.statusCode && L.statusCode !== 200 && !v && (g = L.statusCode),
          L.headers && (m[O] = L.headers));
    }),
    b !== void 0 && o && ((y = { [o[0]]: b }), o[2] && (d[o[2]] = void 0)),
    { loaderData: d, errors: y, statusCode: g || 200, loaderHeaders: m }
  );
}
function om(u, r, o, c, s, d) {
  let { loaderData: y, errors: g } = rg(r, o, c);
  return (
    s
      .filter((v) => !v.matches || v.matches.some((m) => m.shouldLoad))
      .forEach((v) => {
        let { key: m, match: b, controller: z } = v,
          O = d[m];
        if (
          (zt(O, "Did not find corresponding fetcher result"),
          !(z && z.signal.aborted))
        )
          if (Xe(O)) {
            let L = Bl(u.matches, b?.route.id);
            ((g && g[L.route.id]) || (g = { ...g, [L.route.id]: O.error }),
              u.fetchers.delete(m));
          } else if (jl(O)) zt(!1, "Unhandled fetcher revalidation redirect");
          else {
            let L = fl(O.data);
            u.fetchers.set(m, L);
          }
      }),
    { loaderData: y, errors: g }
  );
}
function cm(u, r, o, c) {
  let s = Object.entries(r)
    .filter(([, d]) => d !== Am)
    .reduce((d, [y, g]) => ((d[y] = g), d), {});
  for (let d of o) {
    let y = d.route.id;
    if (
      (!r.hasOwnProperty(y) &&
        u.hasOwnProperty(y) &&
        d.route.loader &&
        (s[y] = u[y]),
      c && c.hasOwnProperty(y))
    )
      break;
  }
  return s;
}
function fm(u) {
  return u
    ? Xe(u[1])
      ? { actionData: {} }
      : { actionData: { [u[0]]: u[1].data } }
    : {};
}
function Bl(u, r) {
  return (
    (r ? u.slice(0, u.findIndex((c) => c.route.id === r) + 1) : [...u])
      .reverse()
      .find((c) => c.route.hasErrorBoundary === !0) || u[0]
  );
}
function sm(u) {
  let r =
    u.length === 1
      ? u[0]
      : u.find((o) => o.index || !o.path || o.path === "/") || {
          id: "__shim-error-route__",
        };
  return {
    matches: [{ params: {}, pathname: "", pathnameBase: "", route: r }],
    route: r,
  };
}
function Ie(
  u,
  { pathname: r, routeId: o, method: c, type: s, message: d } = {},
) {
  let y = "Unknown Server Error",
    g = "Unknown @remix-run/router error";
  return (
    u === 400
      ? ((y = "Bad Request"),
        c && r && o
          ? (g = `You made a ${c} request to "${r}" but did not provide a \`loader\` for route "${o}", so there is no way to handle the request.`)
          : s === "invalid-body" && (g = "Unable to encode submission body"))
      : u === 403
        ? ((y = "Forbidden"), (g = `Route "${o}" does not match URL "${r}"`))
        : u === 404
          ? ((y = "Not Found"), (g = `No route matches URL "${r}"`))
          : u === 405 &&
            ((y = "Method Not Allowed"),
            c && r && o
              ? (g = `You made a ${c.toUpperCase()} request to "${r}" but did not provide an \`action\` for route "${o}", so there is no way to handle the request.`)
              : c && (g = `Invalid request method "${c.toUpperCase()}"`)),
    new yr(u || 500, y, new Error(g), !0)
  );
}
function or(u) {
  let r = Object.entries(u);
  for (let o = r.length - 1; o >= 0; o--) {
    let [c, s] = r[o];
    if (jl(s)) return { key: c, result: s };
  }
}
function Nm(u) {
  let r = typeof u == "string" ? hl(u) : u;
  return dl({ ...r, hash: "" });
}
function og(u, r) {
  return u.pathname !== r.pathname || u.search !== r.search
    ? !1
    : u.hash === ""
      ? r.hash !== ""
      : u.hash === r.hash
        ? !0
        : r.hash !== "";
}
function cg(u) {
  return Lm(u.result) && Kv.has(u.result.status);
}
function Xe(u) {
  return u.type === "error";
}
function jl(u) {
  return (u && u.type) === "redirect";
}
function dm(u) {
  return (
    typeof u == "object" &&
    u != null &&
    "type" in u &&
    "data" in u &&
    "init" in u &&
    u.type === "DataWithResponseInit"
  );
}
function Lm(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.headers == "object" &&
    typeof u.body < "u"
  );
}
function fg(u) {
  return Zv.has(u.toUpperCase());
}
function Ce(u) {
  return Qv.has(u.toUpperCase());
}
function ef(u) {
  return new URLSearchParams(u).getAll("index").some((r) => r === "");
}
function sr(u, r) {
  let o = typeof r == "string" ? hl(r).search : r.search;
  if (u[u.length - 1].route.index && ef(o || "")) return u[u.length - 1];
  let c = xm(u);
  return c[c.length - 1];
}
function hm(u) {
  let {
    formMethod: r,
    formAction: o,
    formEncType: c,
    text: s,
    formData: d,
    json: y,
  } = u;
  if (!(!r || !o || !c)) {
    if (s != null)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: void 0,
        json: void 0,
        text: s,
      };
    if (d != null)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: d,
        json: void 0,
        text: void 0,
      };
    if (y !== void 0)
      return {
        formMethod: r,
        formAction: o,
        formEncType: c,
        formData: void 0,
        json: y,
        text: void 0,
      };
  }
}
function qc(u, r) {
  return r
    ? {
        state: "loading",
        location: u,
        formMethod: r.formMethod,
        formAction: r.formAction,
        formEncType: r.formEncType,
        formData: r.formData,
        json: r.json,
        text: r.text,
      }
    : {
        state: "loading",
        location: u,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
      };
}
function sg(u, r) {
  return {
    state: "submitting",
    location: u,
    formMethod: r.formMethod,
    formAction: r.formAction,
    formEncType: r.formEncType,
    formData: r.formData,
    json: r.json,
    text: r.text,
  };
}
function Cu(u, r) {
  return u
    ? {
        state: "loading",
        formMethod: u.formMethod,
        formAction: u.formAction,
        formEncType: u.formEncType,
        formData: u.formData,
        json: u.json,
        text: u.text,
        data: r,
      }
    : {
        state: "loading",
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: r,
      };
}
function dg(u, r) {
  return {
    state: "submitting",
    formMethod: u.formMethod,
    formAction: u.formAction,
    formEncType: u.formEncType,
    formData: u.formData,
    json: u.json,
    text: u.text,
    data: r ? r.data : void 0,
  };
}
function fl(u) {
  return {
    state: "idle",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: u,
  };
}
function hg(u, r) {
  try {
    let o = u.sessionStorage.getItem(Dm);
    if (o) {
      let c = JSON.parse(o);
      for (let [s, d] of Object.entries(c || {}))
        d && Array.isArray(d) && r.set(s, new Set(d || []));
    }
  } catch {}
}
function mg(u, r) {
  if (r.size > 0) {
    let o = {};
    for (let [c, s] of r) o[c] = [...s];
    try {
      u.sessionStorage.setItem(Dm, JSON.stringify(o));
    } catch (c) {
      fe(
        !1,
        `Failed to save applied view transitions in sessionStorage (${c}).`,
      );
    }
  }
}
function yg() {
  let u,
    r,
    o = new Promise((c, s) => {
      ((u = async (d) => {
        c(d);
        try {
          await o;
        } catch {}
      }),
        (r = async (d) => {
          s(d);
          try {
            await o;
          } catch {}
        }));
    });
  return { promise: o, resolve: u, reject: r };
}
var Xl = x.createContext(null);
Xl.displayName = "DataRouter";
var qu = x.createContext(null);
qu.displayName = "DataRouterState";
x.createContext(!1);
var af = x.createContext({ isTransitioning: !1 });
af.displayName = "ViewTransition";
var Hm = x.createContext(new Map());
Hm.displayName = "Fetchers";
var vg = x.createContext(null);
vg.displayName = "Await";
var pa = x.createContext(null);
pa.displayName = "Navigation";
var gr = x.createContext(null);
gr.displayName = "Location";
var ra = x.createContext({ outlet: null, matches: [], isDataRoute: !1 });
ra.displayName = "Route";
var lf = x.createContext(null);
lf.displayName = "RouteError";
function gg(u, { relative: r } = {}) {
  zt(
    Yu(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: o, navigator: c } = x.useContext(pa),
    { hash: s, pathname: d, search: y } = Xu(u, { relative: r }),
    g = d;
  return (
    o !== "/" && (g = d === "/" ? o : ga([o, d])),
    c.createHref({ pathname: g, search: y, hash: s })
  );
}
function Yu() {
  return x.useContext(gr) != null;
}
function Gl() {
  return (
    zt(
      Yu(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    x.useContext(gr).location
  );
}
var Bm =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function jm(u) {
  x.useContext(pa).static || x.useLayoutEffect(u);
}
function pg() {
  let { isDataRoute: u } = x.useContext(ra);
  return u ? Ng() : bg();
}
function bg() {
  zt(
    Yu(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let u = x.useContext(Xl),
    { basename: r, navigator: o } = x.useContext(pa),
    { matches: c } = x.useContext(ra),
    { pathname: s } = Gl(),
    d = JSON.stringify(Pc(c)),
    y = x.useRef(!1);
  return (
    jm(() => {
      y.current = !0;
    }),
    x.useCallback(
      (v, m = {}) => {
        if ((fe(y.current, Bm), !y.current)) return;
        if (typeof v == "number") {
          o.go(v);
          return;
        }
        let b = Ic(v, JSON.parse(d), s, m.relative === "path");
        (u == null &&
          r !== "/" &&
          (b.pathname = b.pathname === "/" ? r : ga([r, b.pathname])),
          (m.replace ? o.replace : o.push)(b, m.state, m));
      },
      [r, o, d, s, u],
    )
  );
}
var _g = x.createContext(null);
function Sg(u) {
  let r = x.useContext(ra).outlet;
  return r && x.createElement(_g.Provider, { value: u }, r);
}
function Tg() {
  let { matches: u } = x.useContext(ra),
    r = u[u.length - 1];
  return r ? r.params : {};
}
function Xu(u, { relative: r } = {}) {
  let { matches: o } = x.useContext(ra),
    { pathname: c } = Gl(),
    s = JSON.stringify(Pc(o));
  return x.useMemo(() => Ic(u, JSON.parse(s), c, r === "path"), [u, s, c, r]);
}
function Eg(u, r, o, c) {
  zt(
    Yu(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: s } = x.useContext(pa),
    { matches: d } = x.useContext(ra),
    y = d[d.length - 1],
    g = y ? y.params : {},
    v = y ? y.pathname : "/",
    m = y ? y.pathnameBase : "/",
    b = y && y.route;
  {
    let H = (b && b.path) || "";
    qm(
      v,
      !b || H.endsWith("*") || H.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${H}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${H}"> to <Route path="${H === "/" ? "*" : `${H}/*`}">.`,
    );
  }
  let z = Gl(),
    O;
  O = z;
  let L = O.pathname || "/",
    Q = L;
  if (m !== "/") {
    let H = m.replace(/^\//, "").split("/");
    Q = "/" + L.replace(/^\//, "").split("/").slice(H.length).join("/");
  }
  let Z = sl(u, { pathname: Q });
  return (
    fe(
      b || Z != null,
      `No routes matched location "${O.pathname}${O.search}${O.hash}" `,
    ),
    fe(
      Z == null ||
        Z[Z.length - 1].route.element !== void 0 ||
        Z[Z.length - 1].route.Component !== void 0 ||
        Z[Z.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${O.pathname}${O.search}${O.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ),
    Ag(
      Z &&
        Z.map((H) =>
          Object.assign({}, H, {
            params: Object.assign({}, g, H.params),
            pathname: ga([
              m,
              s.encodeLocation
                ? s.encodeLocation(H.pathname).pathname
                : H.pathname,
            ]),
            pathnameBase:
              H.pathnameBase === "/"
                ? m
                : ga([
                    m,
                    s.encodeLocation
                      ? s.encodeLocation(H.pathnameBase).pathname
                      : H.pathnameBase,
                  ]),
          }),
        ),
      d,
      o,
      c,
    )
  );
}
function Rg() {
  let u = wg(),
    r = Bu(u)
      ? `${u.status} ${u.statusText}`
      : u instanceof Error
        ? u.message
        : JSON.stringify(u),
    o = u instanceof Error ? u.stack : null,
    c = "rgba(200,200,200, 0.5)",
    s = { padding: "0.5rem", backgroundColor: c },
    d = { padding: "2px 4px", backgroundColor: c },
    y = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", u),
    (y = x.createElement(
      x.Fragment,
      null,
      x.createElement("p", null, "💿 Hey developer 👋"),
      x.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        x.createElement("code", { style: d }, "ErrorBoundary"),
        " or",
        " ",
        x.createElement("code", { style: d }, "errorElement"),
        " prop on your route.",
      ),
    )),
    x.createElement(
      x.Fragment,
      null,
      x.createElement("h2", null, "Unexpected Application Error!"),
      x.createElement("h3", { style: { fontStyle: "italic" } }, r),
      o ? x.createElement("pre", { style: s }, o) : null,
      y,
    )
  );
}
var xg = x.createElement(Rg, null),
  Mg = class extends x.Component {
    constructor(u) {
      (super(u),
        (this.state = {
          location: u.location,
          revalidation: u.revalidation,
          error: u.error,
        }));
    }
    static getDerivedStateFromError(u) {
      return { error: u };
    }
    static getDerivedStateFromProps(u, r) {
      return r.location !== u.location ||
        (r.revalidation !== "idle" && u.revalidation === "idle")
        ? { error: u.error, location: u.location, revalidation: u.revalidation }
        : {
            error: u.error !== void 0 ? u.error : r.error,
            location: r.location,
            revalidation: u.revalidation || r.revalidation,
          };
    }
    componentDidCatch(u, r) {
      console.error(
        "React Router caught the following error during render",
        u,
        r,
      );
    }
    render() {
      return this.state.error !== void 0
        ? x.createElement(
            ra.Provider,
            { value: this.props.routeContext },
            x.createElement(lf.Provider, {
              value: this.state.error,
              children: this.props.component,
            }),
          )
        : this.props.children;
    }
  };
function Dg({ routeContext: u, match: r, children: o }) {
  let c = x.useContext(Xl);
  return (
    c &&
      c.static &&
      c.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (c.staticContext._deepestRenderedBoundaryId = r.route.id),
    x.createElement(ra.Provider, { value: u }, o)
  );
}
function Ag(u, r = [], o = null, c = null) {
  if (u == null) {
    if (!o) return null;
    if (o.errors) u = o.matches;
    else if (r.length === 0 && !o.initialized && o.matches.length > 0)
      u = o.matches;
    else return null;
  }
  let s = u,
    d = o?.errors;
  if (d != null) {
    let v = s.findIndex((m) => m.route.id && d?.[m.route.id] !== void 0);
    (zt(
      v >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`,
    ),
      (s = s.slice(0, Math.min(s.length, v + 1))));
  }
  let y = !1,
    g = -1;
  if (o)
    for (let v = 0; v < s.length; v++) {
      let m = s[v];
      if (
        ((m.route.HydrateFallback || m.route.hydrateFallbackElement) && (g = v),
        m.route.id)
      ) {
        let { loaderData: b, errors: z } = o,
          O =
            m.route.loader &&
            !b.hasOwnProperty(m.route.id) &&
            (!z || z[m.route.id] === void 0);
        if (m.route.lazy || O) {
          ((y = !0), g >= 0 ? (s = s.slice(0, g + 1)) : (s = [s[0]]));
          break;
        }
      }
    }
  return s.reduceRight((v, m, b) => {
    let z,
      O = !1,
      L = null,
      Q = null;
    o &&
      ((z = d && m.route.id ? d[m.route.id] : void 0),
      (L = m.route.errorElement || xg),
      y &&
        (g < 0 && b === 0
          ? (qm(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (O = !0),
            (Q = null))
          : g === b &&
            ((O = !0), (Q = m.route.hydrateFallbackElement || null))));
    let Z = r.concat(s.slice(0, b + 1)),
      V = () => {
        let H;
        return (
          z
            ? (H = L)
            : O
              ? (H = Q)
              : m.route.Component
                ? (H = x.createElement(m.route.Component, null))
                : m.route.element
                  ? (H = m.route.element)
                  : (H = v),
          x.createElement(Dg, {
            match: m,
            routeContext: { outlet: v, matches: Z, isDataRoute: o != null },
            children: H,
          })
        );
      };
    return o && (m.route.ErrorBoundary || m.route.errorElement || b === 0)
      ? x.createElement(Mg, {
          location: o.location,
          revalidation: o.revalidation,
          component: L,
          error: z,
          children: V(),
          routeContext: { outlet: null, matches: Z, isDataRoute: !0 },
        })
      : V();
  }, null);
}
function nf(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function zg(u) {
  let r = x.useContext(Xl);
  return (zt(r, nf(u)), r);
}
function Og(u) {
  let r = x.useContext(qu);
  return (zt(r, nf(u)), r);
}
function Cg(u) {
  let r = x.useContext(ra);
  return (zt(r, nf(u)), r);
}
function uf(u) {
  let r = Cg(u),
    o = r.matches[r.matches.length - 1];
  return (
    zt(
      o.route.id,
      `${u} can only be used on routes that contain a unique "id"`,
    ),
    o.route.id
  );
}
function Ug() {
  return uf("useRouteId");
}
function wg() {
  let u = x.useContext(lf),
    r = Og("useRouteError"),
    o = uf("useRouteError");
  return u !== void 0 ? u : r.errors?.[o];
}
function Ng() {
  let { router: u } = zg("useNavigate"),
    r = uf("useNavigate"),
    o = x.useRef(!1);
  return (
    jm(() => {
      o.current = !0;
    }),
    x.useCallback(
      async (s, d = {}) => {
        (fe(o.current, Bm),
          o.current &&
            (typeof s == "number"
              ? u.navigate(s)
              : await u.navigate(s, { fromRouteId: r, ...d })));
      },
      [u, r],
    )
  );
}
var mm = {};
function qm(u, r, o) {
  !r && !mm[u] && ((mm[u] = !0), fe(!1, o));
}
var ym = {};
function vm(u, r) {
  !u && !ym[r] && ((ym[r] = !0), console.warn(r));
}
function Lg(u) {
  let r = {
    hasErrorBoundary:
      u.hasErrorBoundary || u.ErrorBoundary != null || u.errorElement != null,
  };
  return (
    u.Component &&
      (u.element &&
        fe(
          !1,
          "You should not include both `Component` and `element` on your route - `Component` will be used.",
        ),
      Object.assign(r, {
        element: x.createElement(u.Component),
        Component: void 0,
      })),
    u.HydrateFallback &&
      (u.hydrateFallbackElement &&
        fe(
          !1,
          "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used.",
        ),
      Object.assign(r, {
        hydrateFallbackElement: x.createElement(u.HydrateFallback),
        HydrateFallback: void 0,
      })),
    u.ErrorBoundary &&
      (u.errorElement &&
        fe(
          !1,
          "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used.",
        ),
      Object.assign(r, {
        errorElement: x.createElement(u.ErrorBoundary),
        ErrorBoundary: void 0,
      })),
    r
  );
}
var Hg = ["HydrateFallback", "hydrateFallbackElement"],
  Bg = class {
    constructor() {
      ((this.status = "pending"),
        (this.promise = new Promise((u, r) => {
          ((this.resolve = (o) => {
            this.status === "pending" && ((this.status = "resolved"), u(o));
          }),
            (this.reject = (o) => {
              this.status === "pending" && ((this.status = "rejected"), r(o));
            }));
        })));
    }
  };
function jg({ router: u, flushSync: r }) {
  let [o, c] = x.useState(u.state),
    [s, d] = x.useState(),
    [y, g] = x.useState({ isTransitioning: !1 }),
    [v, m] = x.useState(),
    [b, z] = x.useState(),
    [O, L] = x.useState(),
    Q = x.useRef(new Map()),
    Z = x.useCallback(
      (q, { deletedFetchers: I, flushSync: F, viewTransitionOpts: A }) => {
        (q.fetchers.forEach((lt, st) => {
          lt.data !== void 0 && Q.current.set(st, lt.data);
        }),
          I.forEach((lt) => Q.current.delete(lt)),
          vm(
            F === !1 || r != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.',
          ));
        let tt =
          u.window != null &&
          u.window.document != null &&
          typeof u.window.document.startViewTransition == "function";
        if (
          (vm(
            A == null || tt,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available.",
          ),
          !A || !tt)
        ) {
          r && F ? r(() => c(q)) : x.startTransition(() => c(q));
          return;
        }
        if (r && F) {
          r(() => {
            (b && (v && v.resolve(), b.skipTransition()),
              g({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: A.currentLocation,
                nextLocation: A.nextLocation,
              }));
          });
          let lt = u.window.document.startViewTransition(() => {
            r(() => c(q));
          });
          (lt.finished.finally(() => {
            r(() => {
              (m(void 0), z(void 0), d(void 0), g({ isTransitioning: !1 }));
            });
          }),
            r(() => z(lt)));
          return;
        }
        b
          ? (v && v.resolve(),
            b.skipTransition(),
            L({
              state: q,
              currentLocation: A.currentLocation,
              nextLocation: A.nextLocation,
            }))
          : (d(q),
            g({
              isTransitioning: !0,
              flushSync: !1,
              currentLocation: A.currentLocation,
              nextLocation: A.nextLocation,
            }));
      },
      [u.window, r, b, v],
    );
  (x.useLayoutEffect(() => u.subscribe(Z), [u, Z]),
    x.useEffect(() => {
      y.isTransitioning && !y.flushSync && m(new Bg());
    }, [y]),
    x.useEffect(() => {
      if (v && s && u.window) {
        let q = s,
          I = v.promise,
          F = u.window.document.startViewTransition(async () => {
            (x.startTransition(() => c(q)), await I);
          });
        (F.finished.finally(() => {
          (m(void 0), z(void 0), d(void 0), g({ isTransitioning: !1 }));
        }),
          z(F));
      }
    }, [s, v, u.window]),
    x.useEffect(() => {
      v && s && o.location.key === s.location.key && v.resolve();
    }, [v, b, o.location, s]),
    x.useEffect(() => {
      !y.isTransitioning &&
        O &&
        (d(O.state),
        g({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: O.currentLocation,
          nextLocation: O.nextLocation,
        }),
        L(void 0));
    }, [y.isTransitioning, O]));
  let V = x.useMemo(
      () => ({
        createHref: u.createHref,
        encodeLocation: u.encodeLocation,
        go: (q) => u.navigate(q),
        push: (q, I, F) =>
          u.navigate(q, {
            state: I,
            preventScrollReset: F?.preventScrollReset,
          }),
        replace: (q, I, F) =>
          u.navigate(q, {
            replace: !0,
            state: I,
            preventScrollReset: F?.preventScrollReset,
          }),
      }),
      [u],
    ),
    H = u.basename || "/",
    K = x.useMemo(
      () => ({ router: u, navigator: V, static: !1, basename: H }),
      [u, V, H],
    );
  return x.createElement(
    x.Fragment,
    null,
    x.createElement(
      Xl.Provider,
      { value: K },
      x.createElement(
        qu.Provider,
        { value: o },
        x.createElement(
          Hm.Provider,
          { value: Q.current },
          x.createElement(
            af.Provider,
            { value: y },
            x.createElement(
              Gg,
              {
                basename: H,
                location: o.location,
                navigationType: o.historyAction,
                navigator: V,
              },
              x.createElement(qg, {
                routes: u.routes,
                future: u.future,
                state: o,
              }),
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
var qg = x.memo(Yg);
function Yg({ routes: u, future: r, state: o }) {
  return Eg(u, void 0, o, r);
}
function Xg(u) {
  return Sg(u.context);
}
function Gg({
  basename: u = "/",
  children: r = null,
  location: o,
  navigationType: c = "POP",
  navigator: s,
  static: d = !1,
}) {
  zt(
    !Yu(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let y = u.replace(/^\/*/, "/"),
    g = x.useMemo(
      () => ({ basename: y, navigator: s, static: d, future: {} }),
      [y, s, d],
    );
  typeof o == "string" && (o = hl(o));
  let {
      pathname: v = "/",
      search: m = "",
      hash: b = "",
      state: z = null,
      key: O = "default",
    } = o,
    L = x.useMemo(() => {
      let Q = ta(v, y);
      return Q == null
        ? null
        : {
            location: { pathname: Q, search: m, hash: b, state: z, key: O },
            navigationType: c,
          };
    }, [y, v, m, b, z, O, c]);
  return (
    fe(
      L != null,
      `<Router basename="${y}"> is not able to match the URL "${v}${m}${b}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    L == null
      ? null
      : x.createElement(
          pa.Provider,
          { value: g },
          x.createElement(gr.Provider, { children: r, value: L }),
        )
  );
}
var dr = "get",
  hr = "application/x-www-form-urlencoded";
function pr(u) {
  return u != null && typeof u.tagName == "string";
}
function Qg(u) {
  return pr(u) && u.tagName.toLowerCase() === "button";
}
function Vg(u) {
  return pr(u) && u.tagName.toLowerCase() === "form";
}
function Zg(u) {
  return pr(u) && u.tagName.toLowerCase() === "input";
}
function Kg(u) {
  return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey);
}
function Jg(u, r) {
  return u.button === 0 && (!r || r === "_self") && !Kg(u);
}
var cr = null;
function kg() {
  if (cr === null)
    try {
      (new FormData(document.createElement("form"), 0), (cr = !1));
    } catch {
      cr = !0;
    }
  return cr;
}
var $g = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Yc(u) {
  return u != null && !$g.has(u)
    ? (fe(
        !1,
        `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${hr}"`,
      ),
      null)
    : u;
}
function Fg(u, r) {
  let o, c, s, d, y;
  if (Vg(u)) {
    let g = u.getAttribute("action");
    ((c = g ? ta(g, r) : null),
      (o = u.getAttribute("method") || dr),
      (s = Yc(u.getAttribute("enctype")) || hr),
      (d = new FormData(u)));
  } else if (Qg(u) || (Zg(u) && (u.type === "submit" || u.type === "image"))) {
    let g = u.form;
    if (g == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let v = u.getAttribute("formaction") || g.getAttribute("action");
    if (
      ((c = v ? ta(v, r) : null),
      (o = u.getAttribute("formmethod") || g.getAttribute("method") || dr),
      (s =
        Yc(u.getAttribute("formenctype")) ||
        Yc(g.getAttribute("enctype")) ||
        hr),
      (d = new FormData(g, u)),
      !kg())
    ) {
      let { name: m, type: b, value: z } = u;
      if (b === "image") {
        let O = m ? `${m}.` : "";
        (d.append(`${O}x`, "0"), d.append(`${O}y`, "0"));
      } else m && d.append(m, z);
    }
  } else {
    if (pr(u))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((o = dr), (c = null), (s = hr), (y = u));
  }
  return (
    d && s === "text/plain" && ((y = d), (d = void 0)),
    { action: c, method: o.toLowerCase(), encType: s, formData: d, body: y }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function rf(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function Wg(u, r, o) {
  let c =
    typeof u == "string"
      ? new URL(
          u,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : u;
  return (
    c.pathname === "/"
      ? (c.pathname = `_root.${o}`)
      : r && ta(c.pathname, r) === "/"
        ? (c.pathname = `${r.replace(/\/$/, "")}/_root.${o}`)
        : (c.pathname = `${c.pathname.replace(/\/$/, "")}.${o}`),
    c
  );
}
async function Pg(u, r) {
  if (u.id in r) return r[u.id];
  try {
    let o = await import(u.module);
    return ((r[u.id] = o), o);
  } catch (o) {
    return (
      console.error(
        `Error loading route module \`${u.module}\`, reloading page...`,
      ),
      console.error(o),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Ig(u) {
  return u == null
    ? !1
    : u.href == null
      ? u.rel === "preload" &&
        typeof u.imageSrcSet == "string" &&
        typeof u.imageSizes == "string"
      : typeof u.rel == "string" && typeof u.href == "string";
}
async function tp(u, r, o) {
  let c = await Promise.all(
    u.map(async (s) => {
      let d = r.routes[s.route.id];
      if (d) {
        let y = await Pg(d, o);
        return y.links ? y.links() : [];
      }
      return [];
    }),
  );
  return np(
    c
      .flat(1)
      .filter(Ig)
      .filter((s) => s.rel === "stylesheet" || s.rel === "preload")
      .map((s) =>
        s.rel === "stylesheet"
          ? { ...s, rel: "prefetch", as: "style" }
          : { ...s, rel: "prefetch" },
      ),
  );
}
function gm(u, r, o, c, s, d) {
  let y = (v, m) => (o[m] ? v.route.id !== o[m].route.id : !0),
    g = (v, m) =>
      o[m].pathname !== v.pathname ||
      (o[m].route.path?.endsWith("*") && o[m].params["*"] !== v.params["*"]);
  return d === "assets"
    ? r.filter((v, m) => y(v, m) || g(v, m))
    : d === "data"
      ? r.filter((v, m) => {
          let b = c.routes[v.route.id];
          if (!b || !b.hasLoader) return !1;
          if (y(v, m) || g(v, m)) return !0;
          if (v.route.shouldRevalidate) {
            let z = v.route.shouldRevalidate({
              currentUrl: new URL(
                s.pathname + s.search + s.hash,
                window.origin,
              ),
              currentParams: o[0]?.params || {},
              nextUrl: new URL(u, window.origin),
              nextParams: v.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof z == "boolean") return z;
          }
          return !0;
        })
      : [];
}
function ep(u, r, { includeHydrateFallback: o } = {}) {
  return ap(
    u
      .map((c) => {
        let s = r.routes[c.route.id];
        if (!s) return [];
        let d = [s.module];
        return (
          s.clientActionModule && (d = d.concat(s.clientActionModule)),
          s.clientLoaderModule && (d = d.concat(s.clientLoaderModule)),
          o &&
            s.hydrateFallbackModule &&
            (d = d.concat(s.hydrateFallbackModule)),
          s.imports && (d = d.concat(s.imports)),
          d
        );
      })
      .flat(1),
  );
}
function ap(u) {
  return [...new Set(u)];
}
function lp(u) {
  let r = {},
    o = Object.keys(u).sort();
  for (let c of o) r[c] = u[c];
  return r;
}
function np(u, r) {
  let o = new Set();
  return (
    new Set(r),
    u.reduce((c, s) => {
      let d = JSON.stringify(lp(s));
      return (o.has(d) || (o.add(d), c.push({ key: d, link: s })), c);
    }, [])
  );
}
function Ym() {
  let u = x.useContext(Xl);
  return (
    rf(
      u,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    u
  );
}
function up() {
  let u = x.useContext(qu);
  return (
    rf(
      u,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    u
  );
}
var of = x.createContext(void 0);
of.displayName = "FrameworkContext";
function Xm() {
  let u = x.useContext(of);
  return (
    rf(u, "You must render this element inside a <HydratedRouter> element"),
    u
  );
}
function ip(u, r) {
  let o = x.useContext(of),
    [c, s] = x.useState(!1),
    [d, y] = x.useState(!1),
    {
      onFocus: g,
      onBlur: v,
      onMouseEnter: m,
      onMouseLeave: b,
      onTouchStart: z,
    } = r,
    O = x.useRef(null);
  (x.useEffect(() => {
    if ((u === "render" && y(!0), u === "viewport")) {
      let Z = (H) => {
          H.forEach((K) => {
            y(K.isIntersecting);
          });
        },
        V = new IntersectionObserver(Z, { threshold: 0.5 });
      return (
        O.current && V.observe(O.current),
        () => {
          V.disconnect();
        }
      );
    }
  }, [u]),
    x.useEffect(() => {
      if (c) {
        let Z = setTimeout(() => {
          y(!0);
        }, 100);
        return () => {
          clearTimeout(Z);
        };
      }
    }, [c]));
  let L = () => {
      s(!0);
    },
    Q = () => {
      (s(!1), y(!1));
    };
  return o
    ? u !== "intent"
      ? [d, O, {}]
      : [
          d,
          O,
          {
            onFocus: Uu(g, L),
            onBlur: Uu(v, Q),
            onMouseEnter: Uu(m, L),
            onMouseLeave: Uu(b, Q),
            onTouchStart: Uu(z, L),
          },
        ]
    : [!1, O, {}];
}
function Uu(u, r) {
  return (o) => {
    (u && u(o), o.defaultPrevented || r(o));
  };
}
function rp({ page: u, ...r }) {
  let { router: o } = Ym(),
    c = x.useMemo(() => sl(o.routes, u, o.basename), [o.routes, u, o.basename]);
  return c ? x.createElement(cp, { page: u, matches: c, ...r }) : null;
}
function op(u) {
  let { manifest: r, routeModules: o } = Xm(),
    [c, s] = x.useState([]);
  return (
    x.useEffect(() => {
      let d = !1;
      return (
        tp(u, r, o).then((y) => {
          d || s(y);
        }),
        () => {
          d = !0;
        }
      );
    }, [u, r, o]),
    c
  );
}
function cp({ page: u, matches: r, ...o }) {
  let c = Gl(),
    { manifest: s, routeModules: d } = Xm(),
    { basename: y } = Ym(),
    { loaderData: g, matches: v } = up(),
    m = x.useMemo(() => gm(u, r, v, s, c, "data"), [u, r, v, s, c]),
    b = x.useMemo(() => gm(u, r, v, s, c, "assets"), [u, r, v, s, c]),
    z = x.useMemo(() => {
      if (u === c.pathname + c.search + c.hash) return [];
      let Q = new Set(),
        Z = !1;
      if (
        (r.forEach((H) => {
          let K = s.routes[H.route.id];
          !K ||
            !K.hasLoader ||
            ((!m.some((q) => q.route.id === H.route.id) &&
              H.route.id in g &&
              d[H.route.id]?.shouldRevalidate) ||
            K.hasClientLoader
              ? (Z = !0)
              : Q.add(H.route.id));
        }),
        Q.size === 0)
      )
        return [];
      let V = Wg(u, y, "data");
      return (
        Z &&
          Q.size > 0 &&
          V.searchParams.set(
            "_routes",
            r
              .filter((H) => Q.has(H.route.id))
              .map((H) => H.route.id)
              .join(","),
          ),
        [V.pathname + V.search]
      );
    }, [y, g, c, s, m, r, u, d]),
    O = x.useMemo(() => ep(b, s), [b, s]),
    L = op(b);
  return x.createElement(
    x.Fragment,
    null,
    z.map((Q) =>
      x.createElement("link", {
        key: Q,
        rel: "prefetch",
        as: "fetch",
        href: Q,
        ...o,
      }),
    ),
    O.map((Q) =>
      x.createElement("link", { key: Q, rel: "modulepreload", href: Q, ...o }),
    ),
    L.map(({ key: Q, link: Z }) => x.createElement("link", { key: Q, ...Z })),
  );
}
function fp(...u) {
  return (r) => {
    u.forEach((o) => {
      typeof o == "function" ? o(r) : o != null && (o.current = r);
    });
  };
}
var Gm =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Gm && (window.__reactRouterVersion = "7.7.1");
} catch {}
function sp(u, r) {
  return Wv({
    basename: r?.basename,
    unstable_getContext: r?.unstable_getContext,
    future: r?.future,
    history: vv({ window: r?.window }),
    hydrationData: dp(),
    routes: u,
    mapRouteProperties: Lg,
    hydrationRouteProperties: Hg,
    dataStrategy: r?.dataStrategy,
    patchRoutesOnNavigation: r?.patchRoutesOnNavigation,
    window: r?.window,
  }).initialize();
}
function dp() {
  let u = window?.__staticRouterHydrationData;
  return (u && u.errors && (u = { ...u, errors: hp(u.errors) }), u);
}
function hp(u) {
  if (!u) return null;
  let r = Object.entries(u),
    o = {};
  for (let [c, s] of r)
    if (s && s.__type === "RouteErrorResponse")
      o[c] = new yr(s.status, s.statusText, s.data, s.internal === !0);
    else if (s && s.__type === "Error") {
      if (s.__subType) {
        let d = window[s.__subType];
        if (typeof d == "function")
          try {
            let y = new d(s.message);
            ((y.stack = ""), (o[c] = y));
          } catch {}
      }
      if (o[c] == null) {
        let d = new Error(s.message);
        ((d.stack = ""), (o[c] = d));
      }
    } else o[c] = s;
  return o;
}
var Qm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Cn = x.forwardRef(function (
    {
      onClick: r,
      discover: o = "render",
      prefetch: c = "none",
      relative: s,
      reloadDocument: d,
      replace: y,
      state: g,
      target: v,
      to: m,
      preventScrollReset: b,
      viewTransition: z,
      ...O
    },
    L,
  ) {
    let { basename: Q } = x.useContext(pa),
      Z = typeof m == "string" && Qm.test(m),
      V,
      H = !1;
    if (typeof m == "string" && Z && ((V = m), Gm))
      try {
        let st = new URL(window.location.href),
          Ut = m.startsWith("//") ? new URL(st.protocol + m) : new URL(m),
          Ht = ta(Ut.pathname, Q);
        Ut.origin === st.origin && Ht != null
          ? (m = Ht + Ut.search + Ut.hash)
          : (H = !0);
      } catch {
        fe(
          !1,
          `<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
        );
      }
    let K = gg(m, { relative: s }),
      [q, I, F] = ip(c, O),
      A = gp(m, {
        replace: y,
        state: g,
        target: v,
        preventScrollReset: b,
        relative: s,
        viewTransition: z,
      });
    function tt(st) {
      (r && r(st), st.defaultPrevented || A(st));
    }
    let lt = x.createElement("a", {
      ...O,
      ...F,
      href: V || K,
      onClick: H || d ? r : tt,
      ref: fp(L, I),
      target: v,
      "data-discover": !Z && o === "render" ? "true" : void 0,
    });
    return q && !Z
      ? x.createElement(x.Fragment, null, lt, x.createElement(rp, { page: K }))
      : lt;
  });
Cn.displayName = "Link";
var mp = x.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: o = !1,
    className: c = "",
    end: s = !1,
    style: d,
    to: y,
    viewTransition: g,
    children: v,
    ...m
  },
  b,
) {
  let z = Xu(y, { relative: m.relative }),
    O = Gl(),
    L = x.useContext(qu),
    { navigator: Q, basename: Z } = x.useContext(pa),
    V = L != null && Tp(z) && g === !0,
    H = Q.encodeLocation ? Q.encodeLocation(z).pathname : z.pathname,
    K = O.pathname,
    q =
      L && L.navigation && L.navigation.location
        ? L.navigation.location.pathname
        : null;
  (o ||
    ((K = K.toLowerCase()),
    (q = q ? q.toLowerCase() : null),
    (H = H.toLowerCase())),
    q && Z && (q = ta(q, Z) || q));
  const I = H !== "/" && H.endsWith("/") ? H.length - 1 : H.length;
  let F = K === H || (!s && K.startsWith(H) && K.charAt(I) === "/"),
    A =
      q != null &&
      (q === H || (!s && q.startsWith(H) && q.charAt(H.length) === "/")),
    tt = { isActive: F, isPending: A, isTransitioning: V },
    lt = F ? r : void 0,
    st;
  typeof c == "function"
    ? (st = c(tt))
    : (st = [
        c,
        F ? "active" : null,
        A ? "pending" : null,
        V ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let Ut = typeof d == "function" ? d(tt) : d;
  return x.createElement(
    Cn,
    {
      ...m,
      "aria-current": lt,
      className: st,
      ref: b,
      style: Ut,
      to: y,
      viewTransition: g,
    },
    typeof v == "function" ? v(tt) : v,
  );
});
mp.displayName = "NavLink";
var yp = x.forwardRef(
  (
    {
      discover: u = "render",
      fetcherKey: r,
      navigate: o,
      reloadDocument: c,
      replace: s,
      state: d,
      method: y = dr,
      action: g,
      onSubmit: v,
      relative: m,
      preventScrollReset: b,
      viewTransition: z,
      ...O
    },
    L,
  ) => {
    let Q = _p(),
      Z = Sp(g, { relative: m }),
      V = y.toLowerCase() === "get" ? "get" : "post",
      H = typeof g == "string" && Qm.test(g),
      K = (q) => {
        if ((v && v(q), q.defaultPrevented)) return;
        q.preventDefault();
        let I = q.nativeEvent.submitter,
          F = I?.getAttribute("formmethod") || y;
        Q(I || q.currentTarget, {
          fetcherKey: r,
          method: F,
          navigate: o,
          replace: s,
          state: d,
          relative: m,
          preventScrollReset: b,
          viewTransition: z,
        });
      };
    return x.createElement("form", {
      ref: L,
      method: V,
      action: Z,
      onSubmit: c ? v : K,
      ...O,
      "data-discover": !H && u === "render" ? "true" : void 0,
    });
  },
);
yp.displayName = "Form";
function vp(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Vm(u) {
  let r = x.useContext(Xl);
  return (zt(r, vp(u)), r);
}
function gp(
  u,
  {
    target: r,
    replace: o,
    state: c,
    preventScrollReset: s,
    relative: d,
    viewTransition: y,
  } = {},
) {
  let g = pg(),
    v = Gl(),
    m = Xu(u, { relative: d });
  return x.useCallback(
    (b) => {
      if (Jg(b, r)) {
        b.preventDefault();
        let z = o !== void 0 ? o : dl(v) === dl(m);
        g(u, {
          replace: z,
          state: c,
          preventScrollReset: s,
          relative: d,
          viewTransition: y,
        });
      }
    },
    [v, g, m, o, c, r, u, s, d, y],
  );
}
var pp = 0,
  bp = () => `__${String(++pp)}__`;
function _p() {
  let { router: u } = Vm("useSubmit"),
    { basename: r } = x.useContext(pa),
    o = Ug();
  return x.useCallback(
    async (c, s = {}) => {
      let { action: d, method: y, encType: g, formData: v, body: m } = Fg(c, r);
      if (s.navigate === !1) {
        let b = s.fetcherKey || bp();
        await u.fetch(b, o, s.action || d, {
          preventScrollReset: s.preventScrollReset,
          formData: v,
          body: m,
          formMethod: s.method || y,
          formEncType: s.encType || g,
          flushSync: s.flushSync,
        });
      } else
        await u.navigate(s.action || d, {
          preventScrollReset: s.preventScrollReset,
          formData: v,
          body: m,
          formMethod: s.method || y,
          formEncType: s.encType || g,
          replace: s.replace,
          state: s.state,
          fromRouteId: o,
          flushSync: s.flushSync,
          viewTransition: s.viewTransition,
        });
    },
    [u, r, o],
  );
}
function Sp(u, { relative: r } = {}) {
  let { basename: o } = x.useContext(pa),
    c = x.useContext(ra);
  zt(c, "useFormAction must be used inside a RouteContext");
  let [s] = c.matches.slice(-1),
    d = { ...Xu(u || ".", { relative: r }) },
    y = Gl();
  if (u == null) {
    d.search = y.search;
    let g = new URLSearchParams(d.search),
      v = g.getAll("index");
    if (v.some((b) => b === "")) {
      (g.delete("index"),
        v.filter((z) => z).forEach((z) => g.append("index", z)));
      let b = g.toString();
      d.search = b ? `?${b}` : "";
    }
  }
  return (
    (!u || u === ".") &&
      s.route.index &&
      (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"),
    o !== "/" && (d.pathname = d.pathname === "/" ? o : ga([o, d.pathname])),
    dl(d)
  );
}
function Tp(u, { relative: r } = {}) {
  let o = x.useContext(af);
  zt(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: c } = Vm("useViewTransitionState"),
    s = Xu(u, { relative: r });
  if (!o.isTransitioning) return !1;
  let d = ta(o.currentLocation.pathname, c) || o.currentLocation.pathname,
    y = ta(o.nextLocation.pathname, c) || o.nextLocation.pathname;
  return mr(s.pathname, y) != null || mr(s.pathname, d) != null;
}
var Ep = _m();
function Rp(u) {
  return x.createElement(jg, { flushSync: Ep.flushSync, ...u });
}
function Zm(u) {
  var r,
    o,
    c = "";
  if (typeof u == "string" || typeof u == "number") c += u;
  else if (typeof u == "object")
    if (Array.isArray(u)) {
      var s = u.length;
      for (r = 0; r < s; r++)
        u[r] && (o = Zm(u[r])) && (c && (c += " "), (c += o));
    } else for (o in u) u[o] && (c && (c += " "), (c += o));
  return c;
}
function ql() {
  for (var u, r, o = 0, c = "", s = arguments.length; o < s; o++)
    (u = arguments[o]) && (r = Zm(u)) && (c && (c += " "), (c += r));
  return c;
}
function xp(u) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0],
    o = document.createElement("style");
  ((o.type = "text/css"),
    r.firstChild ? r.insertBefore(o, r.firstChild) : r.appendChild(o),
    o.styleSheet
      ? (o.styleSheet.cssText = u)
      : o.appendChild(document.createTextNode(u)));
}
xp(`:root{--toastify-color-light: #fff;--toastify-color-dark: #121212;--toastify-color-info: #3498db;--toastify-color-success: #07bc0c;--toastify-color-warning: #f1c40f;--toastify-color-error: hsl(6, 78%, 57%);--toastify-color-transparent: rgba(255, 255, 255, .7);--toastify-icon-color-info: var(--toastify-color-info);--toastify-icon-color-success: var(--toastify-color-success);--toastify-icon-color-warning: var(--toastify-color-warning);--toastify-icon-color-error: var(--toastify-color-error);--toastify-container-width: fit-content;--toastify-toast-width: 320px;--toastify-toast-offset: 16px;--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));--toastify-toast-background: #fff;--toastify-toast-padding: 14px;--toastify-toast-min-height: 64px;--toastify-toast-max-height: 800px;--toastify-toast-bd-radius: 6px;--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);--toastify-font-family: sans-serif;--toastify-z-index: 9999;--toastify-text-color-light: #757575;--toastify-text-color-dark: #fff;--toastify-text-color-info: #fff;--toastify-text-color-success: #fff;--toastify-text-color-warning: #fff;--toastify-text-color-error: #fff;--toastify-spinner-color: #616161;--toastify-spinner-color-empty-area: #e0e0e0;--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);--toastify-color-progress-dark: #bb86fc;--toastify-color-progress-info: var(--toastify-color-info);--toastify-color-progress-success: var(--toastify-color-success);--toastify-color-progress-warning: var(--toastify-color-warning);--toastify-color-progress-error: var(--toastify-color-error);--toastify-color-progress-bgo: .2}.Toastify__toast-container{z-index:var(--toastify-z-index);-webkit-transform:translate3d(0,0,var(--toastify-z-index));position:fixed;width:var(--toastify-container-width);box-sizing:border-box;color:#fff;display:flex;flex-direction:column}.Toastify__toast-container--top-left{top:var(--toastify-toast-top);left:var(--toastify-toast-left)}.Toastify__toast-container--top-center{top:var(--toastify-toast-top);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--top-right{top:var(--toastify-toast-top);right:var(--toastify-toast-right);align-items:end}.Toastify__toast-container--bottom-left{bottom:var(--toastify-toast-bottom);left:var(--toastify-toast-left)}.Toastify__toast-container--bottom-center{bottom:var(--toastify-toast-bottom);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--bottom-right{bottom:var(--toastify-toast-bottom);right:var(--toastify-toast-right);align-items:end}.Toastify__toast{--y: 0;position:relative;touch-action:none;width:var(--toastify-toast-width);min-height:var(--toastify-toast-min-height);box-sizing:border-box;margin-bottom:1rem;padding:var(--toastify-toast-padding);border-radius:var(--toastify-toast-bd-radius);box-shadow:var(--toastify-toast-shadow);max-height:var(--toastify-toast-max-height);font-family:var(--toastify-font-family);z-index:0;display:flex;flex:1 auto;align-items:center;word-break:break-word}@media only screen and (max-width: 480px){.Toastify__toast-container{width:100vw;left:env(safe-area-inset-left);margin:0}.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{top:env(safe-area-inset-top);transform:translate(0)}.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{bottom:env(safe-area-inset-bottom);transform:translate(0)}.Toastify__toast-container--rtl{right:env(safe-area-inset-right);left:initial}.Toastify__toast{--toastify-toast-width: 100%;margin-bottom:0;border-radius:0}}.Toastify__toast-container[data-stacked=true]{width:var(--toastify-toast-width)}.Toastify__toast--stacked{position:absolute;width:100%;transform:translate3d(0,var(--y),0) scale(var(--s));transition:transform .3s}.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{transition:opacity .1s}.Toastify__toast--stacked[data-collapsed=false]{overflow:visible}.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{opacity:0}.Toastify__toast--stacked:after{content:"";position:absolute;left:0;right:0;height:calc(var(--g) * 1px);bottom:100%}.Toastify__toast--stacked[data-pos=top]{top:0}.Toastify__toast--stacked[data-pos=bot]{bottom:0}.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{transform-origin:top}.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{transform-origin:bottom}.Toastify__toast--stacked:before{content:"";position:absolute;left:0;right:0;bottom:0;height:100%;transform:scaleY(3);z-index:-1}.Toastify__toast--rtl{direction:rtl}.Toastify__toast--close-on-click{cursor:pointer}.Toastify__toast-icon{margin-inline-end:10px;width:22px;flex-shrink:0;display:flex}.Toastify--animate{animation-fill-mode:both;animation-duration:.5s}.Toastify--animate-icon{animation-fill-mode:both;animation-duration:.3s}.Toastify__toast-theme--dark{background:var(--toastify-color-dark);color:var(--toastify-text-color-dark)}.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{background:var(--toastify-color-light);color:var(--toastify-text-color-light)}.Toastify__toast-theme--colored.Toastify__toast--info{color:var(--toastify-text-color-info);background:var(--toastify-color-info)}.Toastify__toast-theme--colored.Toastify__toast--success{color:var(--toastify-text-color-success);background:var(--toastify-color-success)}.Toastify__toast-theme--colored.Toastify__toast--warning{color:var(--toastify-text-color-warning);background:var(--toastify-color-warning)}.Toastify__toast-theme--colored.Toastify__toast--error{color:var(--toastify-text-color-error);background:var(--toastify-color-error)}.Toastify__progress-bar-theme--light{background:var(--toastify-color-progress-light)}.Toastify__progress-bar-theme--dark{background:var(--toastify-color-progress-dark)}.Toastify__progress-bar--info{background:var(--toastify-color-progress-info)}.Toastify__progress-bar--success{background:var(--toastify-color-progress-success)}.Toastify__progress-bar--warning{background:var(--toastify-color-progress-warning)}.Toastify__progress-bar--error{background:var(--toastify-color-progress-error)}.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{background:var(--toastify-color-transparent)}.Toastify__close-button{color:#fff;position:absolute;top:6px;right:6px;background:transparent;outline:none;border:none;padding:0;cursor:pointer;opacity:.7;transition:.3s ease;z-index:1}.Toastify__toast--rtl .Toastify__close-button{left:6px;right:unset}.Toastify__close-button--light{color:#000;opacity:.3}.Toastify__close-button>svg{fill:currentColor;height:16px;width:14px}.Toastify__close-button:hover,.Toastify__close-button:focus{opacity:1}@keyframes Toastify__trackProgress{0%{transform:scaleX(1)}to{transform:scaleX(0)}}.Toastify__progress-bar{position:absolute;bottom:0;left:0;width:100%;height:100%;z-index:1;opacity:.7;transform-origin:left}.Toastify__progress-bar--animated{animation:Toastify__trackProgress linear 1 forwards}.Toastify__progress-bar--controlled{transition:transform .2s}.Toastify__progress-bar--rtl{right:0;left:initial;transform-origin:right;border-bottom-left-radius:initial}.Toastify__progress-bar--wrp{position:absolute;overflow:hidden;bottom:0;left:0;width:100%;height:5px;border-bottom-left-radius:var(--toastify-toast-bd-radius);border-bottom-right-radius:var(--toastify-toast-bd-radius)}.Toastify__progress-bar--wrp[data-hidden=true]{opacity:0}.Toastify__progress-bar--bg{opacity:var(--toastify-color-progress-bgo);width:100%;height:100%}.Toastify__spinner{width:20px;height:20px;box-sizing:border-box;border:2px solid;border-radius:100%;border-color:var(--toastify-spinner-color-empty-area);border-right-color:var(--toastify-spinner-color);animation:Toastify__spin .65s linear infinite}@keyframes Toastify__bounceInRight{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutRight{20%{opacity:1;transform:translate3d(-20px,var(--y),0)}to{opacity:0;transform:translate3d(2000px,var(--y),0)}}@keyframes Toastify__bounceInLeft{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutLeft{20%{opacity:1;transform:translate3d(20px,var(--y),0)}to{opacity:0;transform:translate3d(-2000px,var(--y),0)}}@keyframes Toastify__bounceInUp{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translateZ(0)}}@keyframes Toastify__bounceOutUp{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}@keyframes Toastify__bounceInDown{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:none}}@keyframes Toastify__bounceOutDown{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,2000px,0)}}.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{animation-name:Toastify__bounceInLeft}.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{animation-name:Toastify__bounceInRight}.Toastify__bounce-enter--top-center{animation-name:Toastify__bounceInDown}.Toastify__bounce-enter--bottom-center{animation-name:Toastify__bounceInUp}.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{animation-name:Toastify__bounceOutLeft}.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{animation-name:Toastify__bounceOutRight}.Toastify__bounce-exit--top-center{animation-name:Toastify__bounceOutUp}.Toastify__bounce-exit--bottom-center{animation-name:Toastify__bounceOutDown}@keyframes Toastify__zoomIn{0%{opacity:0;transform:scale3d(.3,.3,.3)}50%{opacity:1}}@keyframes Toastify__zoomOut{0%{opacity:1}50%{opacity:0;transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}to{opacity:0}}.Toastify__zoom-enter{animation-name:Toastify__zoomIn}.Toastify__zoom-exit{animation-name:Toastify__zoomOut}@keyframes Toastify__flipIn{0%{transform:perspective(400px) rotateX(90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotateX(-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotateX(10deg);opacity:1}80%{transform:perspective(400px) rotateX(-5deg)}to{transform:perspective(400px)}}@keyframes Toastify__flipOut{0%{transform:translate3d(0,var(--y),0) perspective(400px)}30%{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);opacity:1}to{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);opacity:0}}.Toastify__flip-enter{animation-name:Toastify__flipIn}.Toastify__flip-exit{animation-name:Toastify__flipOut}@keyframes Toastify__slideInRight{0%{transform:translate3d(110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInLeft{0%{transform:translate3d(-110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInUp{0%{transform:translate3d(0,110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInDown{0%{transform:translate3d(0,-110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideOutRight{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(110%,var(--y),0)}}@keyframes Toastify__slideOutLeft{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(-110%,var(--y),0)}}@keyframes Toastify__slideOutDown{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,500px,0)}}@keyframes Toastify__slideOutUp{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,-500px,0)}}.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{animation-name:Toastify__slideInLeft}.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{animation-name:Toastify__slideInRight}.Toastify__slide-enter--top-center{animation-name:Toastify__slideInDown}.Toastify__slide-enter--bottom-center{animation-name:Toastify__slideInUp}.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{animation-name:Toastify__slideOutLeft;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{animation-name:Toastify__slideOutRight;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-center{animation-name:Toastify__slideOutUp;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--bottom-center{animation-name:Toastify__slideOutDown;animation-timing-function:ease-in;animation-duration:.3s}@keyframes Toastify__spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}
`);
var Gu = (u) => typeof u == "number" && !isNaN(u),
  Yl = (u) => typeof u == "string",
  ja = (u) => typeof u == "function",
  Mp = (u) => Yl(u) || Gu(u),
  Jc = (u) => (Yl(u) || ja(u) ? u : null),
  Dp = (u, r) => (u === !1 || (Gu(u) && u > 0) ? u : r),
  kc = (u) => x.isValidElement(u) || Yl(u) || ja(u) || Gu(u);
function Ap(u, r, o = 300) {
  let { scrollHeight: c, style: s } = u;
  requestAnimationFrame(() => {
    ((s.minHeight = "initial"),
      (s.height = c + "px"),
      (s.transition = `all ${o}ms`),
      requestAnimationFrame(() => {
        ((s.height = "0"),
          (s.padding = "0"),
          (s.margin = "0"),
          setTimeout(r, o));
      }));
  });
}
function zp({
  enter: u,
  exit: r,
  appendPosition: o = !1,
  collapse: c = !0,
  collapseDuration: s = 300,
}) {
  return function ({
    children: d,
    position: y,
    preventExitTransition: g,
    done: v,
    nodeRef: m,
    isIn: b,
    playToast: z,
  }) {
    let O = o ? `${u}--${y}` : u,
      L = o ? `${r}--${y}` : r,
      Q = x.useRef(0);
    return (
      x.useLayoutEffect(() => {
        let Z = m.current,
          V = O.split(" "),
          H = (K) => {
            K.target === m.current &&
              (z(),
              Z.removeEventListener("animationend", H),
              Z.removeEventListener("animationcancel", H),
              Q.current === 0 &&
                K.type !== "animationcancel" &&
                Z.classList.remove(...V));
          };
        (Z.classList.add(...V),
          Z.addEventListener("animationend", H),
          Z.addEventListener("animationcancel", H));
      }, []),
      x.useEffect(() => {
        let Z = m.current,
          V = () => {
            (Z.removeEventListener("animationend", V), c ? Ap(Z, v, s) : v());
          };
        b ||
          (g
            ? V()
            : ((Q.current = 1),
              (Z.className += ` ${L}`),
              Z.addEventListener("animationend", V)));
      }, [b]),
      $t.createElement($t.Fragment, null, d)
    );
  };
}
function pm(u, r) {
  return {
    content: Km(u.content, u.props),
    containerId: u.props.containerId,
    id: u.props.toastId,
    theme: u.props.theme,
    type: u.props.type,
    data: u.props.data || {},
    isLoading: u.props.isLoading,
    icon: u.props.icon,
    reason: u.removalReason,
    status: r,
  };
}
function Km(u, r, o = !1) {
  return x.isValidElement(u) && !Yl(u.type)
    ? x.cloneElement(u, {
        closeToast: r.closeToast,
        toastProps: r,
        data: r.data,
        isPaused: o,
      })
    : ja(u)
      ? u({
          closeToast: r.closeToast,
          toastProps: r,
          data: r.data,
          isPaused: o,
        })
      : u;
}
function Op({ closeToast: u, theme: r, ariaLabel: o = "close" }) {
  return $t.createElement(
    "button",
    {
      className: `Toastify__close-button Toastify__close-button--${r}`,
      type: "button",
      onClick: (c) => {
        (c.stopPropagation(), u(!0));
      },
      "aria-label": o,
    },
    $t.createElement(
      "svg",
      { "aria-hidden": "true", viewBox: "0 0 14 16" },
      $t.createElement("path", {
        fillRule: "evenodd",
        d: "M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z",
      }),
    ),
  );
}
function Cp({
  delay: u,
  isRunning: r,
  closeToast: o,
  type: c = "default",
  hide: s,
  className: d,
  controlledProgress: y,
  progress: g,
  rtl: v,
  isIn: m,
  theme: b,
}) {
  let z = s || (y && g === 0),
    O = {
      animationDuration: `${u}ms`,
      animationPlayState: r ? "running" : "paused",
    };
  y && (O.transform = `scaleX(${g})`);
  let L = ql(
      "Toastify__progress-bar",
      y
        ? "Toastify__progress-bar--controlled"
        : "Toastify__progress-bar--animated",
      `Toastify__progress-bar-theme--${b}`,
      `Toastify__progress-bar--${c}`,
      { "Toastify__progress-bar--rtl": v },
    ),
    Q = ja(d) ? d({ rtl: v, type: c, defaultClassName: L }) : ql(L, d),
    Z = {
      [y && g >= 1 ? "onTransitionEnd" : "onAnimationEnd"]:
        y && g < 1
          ? null
          : () => {
              m && o();
            },
    };
  return $t.createElement(
    "div",
    { className: "Toastify__progress-bar--wrp", "data-hidden": z },
    $t.createElement("div", {
      className: `Toastify__progress-bar--bg Toastify__progress-bar-theme--${b} Toastify__progress-bar--${c}`,
    }),
    $t.createElement("div", {
      role: "progressbar",
      "aria-hidden": z ? "true" : "false",
      "aria-label": "notification timer",
      className: Q,
      style: O,
      ...Z,
    }),
  );
}
var Up = 1,
  Jm = () => `${Up++}`;
function wp(u, r, o) {
  let c = 1,
    s = 0,
    d = [],
    y = [],
    g = r,
    v = new Map(),
    m = new Set(),
    b = (K) => (m.add(K), () => m.delete(K)),
    z = () => {
      ((y = Array.from(v.values())), m.forEach((K) => K()));
    },
    O = ({ containerId: K, toastId: q, updateId: I }) => {
      let F = K ? K !== u : u !== 1,
        A = v.has(q) && I == null;
      return F || A;
    },
    L = (K, q) => {
      v.forEach((I) => {
        var F;
        (q == null || q === I.props.toastId) &&
          ((F = I.toggle) == null || F.call(I, K));
      });
    },
    Q = (K) => {
      var q, I;
      ((I = (q = K.props) == null ? void 0 : q.onClose) == null ||
        I.call(q, K.removalReason),
        (K.isActive = !1));
    },
    Z = (K) => {
      if (K == null) v.forEach(Q);
      else {
        let q = v.get(K);
        q && Q(q);
      }
      z();
    },
    V = () => {
      ((s -= d.length), (d = []));
    },
    H = (K) => {
      var q, I;
      let { toastId: F, updateId: A } = K.props,
        tt = A == null;
      (K.staleId && v.delete(K.staleId),
        (K.isActive = !0),
        v.set(F, K),
        z(),
        o(pm(K, tt ? "added" : "updated")),
        tt && ((I = (q = K.props).onOpen) == null || I.call(q)));
    };
  return {
    id: u,
    props: g,
    observe: b,
    toggle: L,
    removeToast: Z,
    toasts: v,
    clearQueue: V,
    buildToast: (K, q) => {
      if (O(q)) return;
      let { toastId: I, updateId: F, data: A, staleId: tt, delay: lt } = q,
        st = F == null;
      st && s++;
      let Ut = {
        ...g,
        style: g.toastStyle,
        key: c++,
        ...Object.fromEntries(
          Object.entries(q).filter(([wt, Et]) => Et != null),
        ),
        toastId: I,
        updateId: F,
        data: A,
        isIn: !1,
        className: Jc(q.className || g.toastClassName),
        progressClassName: Jc(q.progressClassName || g.progressClassName),
        autoClose: q.isLoading ? !1 : Dp(q.autoClose, g.autoClose),
        closeToast(wt) {
          ((v.get(I).removalReason = wt), Z(I));
        },
        deleteToast() {
          let wt = v.get(I);
          if (wt != null) {
            if (
              (o(pm(wt, "removed")),
              v.delete(I),
              s--,
              s < 0 && (s = 0),
              d.length > 0)
            ) {
              H(d.shift());
              return;
            }
            z();
          }
        },
      };
      ((Ut.closeButton = g.closeButton),
        q.closeButton === !1 || kc(q.closeButton)
          ? (Ut.closeButton = q.closeButton)
          : q.closeButton === !0 &&
            (Ut.closeButton = kc(g.closeButton) ? g.closeButton : !0));
      let Ht = { content: K, props: Ut, staleId: tt };
      g.limit && g.limit > 0 && s > g.limit && st
        ? d.push(Ht)
        : Gu(lt)
          ? setTimeout(() => {
              H(Ht);
            }, lt)
          : H(Ht);
    },
    setProps(K) {
      g = K;
    },
    setToggle: (K, q) => {
      let I = v.get(K);
      I && (I.toggle = q);
    },
    isToastActive: (K) => {
      var q;
      return (q = v.get(K)) == null ? void 0 : q.isActive;
    },
    getSnapshot: () => y,
  };
}
var xe = new Map(),
  ju = [],
  $c = new Set(),
  Np = (u) => $c.forEach((r) => r(u)),
  km = () => xe.size > 0;
function Lp() {
  (ju.forEach((u) => Fm(u.content, u.options)), (ju = []));
}
var Hp = (u, { containerId: r }) => {
  var o;
  return (o = xe.get(r || 1)) == null ? void 0 : o.toasts.get(u);
};
function $m(u, r) {
  var o;
  if (r) return !!((o = xe.get(r)) != null && o.isToastActive(u));
  let c = !1;
  return (
    xe.forEach((s) => {
      s.isToastActive(u) && (c = !0);
    }),
    c
  );
}
function Bp(u) {
  if (!km()) {
    ju = ju.filter((r) => u != null && r.options.toastId !== u);
    return;
  }
  if (u == null || Mp(u))
    xe.forEach((r) => {
      r.removeToast(u);
    });
  else if (u && ("containerId" in u || "id" in u)) {
    let r = xe.get(u.containerId);
    r
      ? r.removeToast(u.id)
      : xe.forEach((o) => {
          o.removeToast(u.id);
        });
  }
}
var jp = (u = {}) => {
  xe.forEach((r) => {
    r.props.limit &&
      (!u.containerId || r.id === u.containerId) &&
      r.clearQueue();
  });
};
function Fm(u, r) {
  kc(u) &&
    (km() || ju.push({ content: u, options: r }),
    xe.forEach((o) => {
      o.buildToast(u, r);
    }));
}
function qp(u) {
  var r;
  (r = xe.get(u.containerId || 1)) == null || r.setToggle(u.id, u.fn);
}
function Wm(u, r) {
  xe.forEach((o) => {
    (r == null || !(r != null && r.containerId) || r?.containerId === o.id) &&
      o.toggle(u, r?.id);
  });
}
function Yp(u) {
  let r = u.containerId || 1;
  return {
    subscribe(o) {
      let c = wp(r, u, Np);
      xe.set(r, c);
      let s = c.observe(o);
      return (
        Lp(),
        () => {
          (s(), xe.delete(r));
        }
      );
    },
    setProps(o) {
      var c;
      (c = xe.get(r)) == null || c.setProps(o);
    },
    getSnapshot() {
      var o;
      return (o = xe.get(r)) == null ? void 0 : o.getSnapshot();
    },
  };
}
function Xp(u) {
  return (
    $c.add(u),
    () => {
      $c.delete(u);
    }
  );
}
function Gp(u) {
  return u && (Yl(u.toastId) || Gu(u.toastId)) ? u.toastId : Jm();
}
function Qu(u, r) {
  return (Fm(u, r), r.toastId);
}
function br(u, r) {
  return { ...r, type: (r && r.type) || u, toastId: Gp(r) };
}
function _r(u) {
  return (r, o) => Qu(r, br(u, o));
}
function jt(u, r) {
  return Qu(u, br("default", r));
}
jt.loading = (u, r) =>
  Qu(
    u,
    br("default", {
      isLoading: !0,
      autoClose: !1,
      closeOnClick: !1,
      closeButton: !1,
      draggable: !1,
      ...r,
    }),
  );
function Qp(u, { pending: r, error: o, success: c }, s) {
  let d;
  r && (d = Yl(r) ? jt.loading(r, s) : jt.loading(r.render, { ...s, ...r }));
  let y = {
      isLoading: null,
      autoClose: null,
      closeOnClick: null,
      closeButton: null,
      draggable: null,
    },
    g = (m, b, z) => {
      if (b == null) {
        jt.dismiss(d);
        return;
      }
      let O = { type: m, ...y, ...s, data: z },
        L = Yl(b) ? { render: b } : b;
      return (
        d ? jt.update(d, { ...O, ...L }) : jt(L.render, { ...O, ...L }),
        z
      );
    },
    v = ja(u) ? u() : u;
  return (v.then((m) => g("success", c, m)).catch((m) => g("error", o, m)), v);
}
jt.promise = Qp;
jt.success = _r("success");
jt.info = _r("info");
jt.error = _r("error");
jt.warning = _r("warning");
jt.warn = jt.warning;
jt.dark = (u, r) => Qu(u, br("default", { theme: "dark", ...r }));
function Vp(u) {
  Bp(u);
}
jt.dismiss = Vp;
jt.clearWaitingQueue = jp;
jt.isActive = $m;
jt.update = (u, r = {}) => {
  let o = Hp(u, r);
  if (o) {
    let { props: c, content: s } = o,
      d = { delay: 100, ...c, ...r, toastId: r.toastId || u, updateId: Jm() };
    d.toastId !== u && (d.staleId = u);
    let y = d.render || s;
    (delete d.render, Qu(y, d));
  }
};
jt.done = (u) => {
  jt.update(u, { progress: 1 });
};
jt.onChange = Xp;
jt.play = (u) => Wm(!0, u);
jt.pause = (u) => Wm(!1, u);
function Zp(u) {
  var r;
  let { subscribe: o, getSnapshot: c, setProps: s } = x.useRef(Yp(u)).current;
  s(u);
  let d = (r = x.useSyncExternalStore(o, c, c)) == null ? void 0 : r.slice();
  function y(g) {
    if (!d) return [];
    let v = new Map();
    return (
      u.newestOnTop && d.reverse(),
      d.forEach((m) => {
        let { position: b } = m.props;
        (v.has(b) || v.set(b, []), v.get(b).push(m));
      }),
      Array.from(v, (m) => g(m[0], m[1]))
    );
  }
  return { getToastToRender: y, isToastActive: $m, count: d?.length };
}
function Kp(u) {
  let [r, o] = x.useState(!1),
    [c, s] = x.useState(!1),
    d = x.useRef(null),
    y = x.useRef({
      start: 0,
      delta: 0,
      removalDistance: 0,
      canCloseOnClick: !0,
      canDrag: !1,
      didMove: !1,
    }).current,
    {
      autoClose: g,
      pauseOnHover: v,
      closeToast: m,
      onClick: b,
      closeOnClick: z,
    } = u;
  (qp({ id: u.toastId, containerId: u.containerId, fn: o }),
    x.useEffect(() => {
      if (u.pauseOnFocusLoss)
        return (
          O(),
          () => {
            L();
          }
        );
    }, [u.pauseOnFocusLoss]));
  function O() {
    (document.hasFocus() || H(),
      window.addEventListener("focus", V),
      window.addEventListener("blur", H));
  }
  function L() {
    (window.removeEventListener("focus", V),
      window.removeEventListener("blur", H));
  }
  function Q(tt) {
    if (u.draggable === !0 || u.draggable === tt.pointerType) {
      K();
      let lt = d.current;
      ((y.canCloseOnClick = !0),
        (y.canDrag = !0),
        (lt.style.transition = "none"),
        u.draggableDirection === "x"
          ? ((y.start = tt.clientX),
            (y.removalDistance = lt.offsetWidth * (u.draggablePercent / 100)))
          : ((y.start = tt.clientY),
            (y.removalDistance =
              (lt.offsetHeight *
                (u.draggablePercent === 80
                  ? u.draggablePercent * 1.5
                  : u.draggablePercent)) /
              100)));
    }
  }
  function Z(tt) {
    let {
      top: lt,
      bottom: st,
      left: Ut,
      right: Ht,
    } = d.current.getBoundingClientRect();
    tt.nativeEvent.type !== "touchend" &&
    u.pauseOnHover &&
    tt.clientX >= Ut &&
    tt.clientX <= Ht &&
    tt.clientY >= lt &&
    tt.clientY <= st
      ? H()
      : V();
  }
  function V() {
    o(!0);
  }
  function H() {
    o(!1);
  }
  function K() {
    ((y.didMove = !1),
      document.addEventListener("pointermove", I),
      document.addEventListener("pointerup", F));
  }
  function q() {
    (document.removeEventListener("pointermove", I),
      document.removeEventListener("pointerup", F));
  }
  function I(tt) {
    let lt = d.current;
    if (y.canDrag && lt) {
      ((y.didMove = !0),
        r && H(),
        u.draggableDirection === "x"
          ? (y.delta = tt.clientX - y.start)
          : (y.delta = tt.clientY - y.start),
        y.start !== tt.clientX && (y.canCloseOnClick = !1));
      let st =
        u.draggableDirection === "x"
          ? `${y.delta}px, var(--y)`
          : `0, calc(${y.delta}px + var(--y))`;
      ((lt.style.transform = `translate3d(${st},0)`),
        (lt.style.opacity = `${1 - Math.abs(y.delta / y.removalDistance)}`));
    }
  }
  function F() {
    q();
    let tt = d.current;
    if (y.canDrag && y.didMove && tt) {
      if (((y.canDrag = !1), Math.abs(y.delta) > y.removalDistance)) {
        (s(!0), u.closeToast(!0), u.collapseAll());
        return;
      }
      ((tt.style.transition = "transform 0.2s, opacity 0.2s"),
        tt.style.removeProperty("transform"),
        tt.style.removeProperty("opacity"));
    }
  }
  let A = { onPointerDown: Q, onPointerUp: Z };
  return (
    g && v && ((A.onMouseEnter = H), u.stacked || (A.onMouseLeave = V)),
    z &&
      (A.onClick = (tt) => {
        (b && b(tt), y.canCloseOnClick && m(!0));
      }),
    {
      playToast: V,
      pauseToast: H,
      isRunning: r,
      preventExitTransition: c,
      toastRef: d,
      eventHandlers: A,
    }
  );
}
var Jp = typeof window < "u" ? x.useLayoutEffect : x.useEffect,
  Sr = ({ theme: u, type: r, isLoading: o, ...c }) =>
    $t.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "100%",
      height: "100%",
      fill:
        u === "colored" ? "currentColor" : `var(--toastify-icon-color-${r})`,
      ...c,
    });
function kp(u) {
  return $t.createElement(
    Sr,
    { ...u },
    $t.createElement("path", {
      d: "M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z",
    }),
  );
}
function $p(u) {
  return $t.createElement(
    Sr,
    { ...u },
    $t.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z",
    }),
  );
}
function Fp(u) {
  return $t.createElement(
    Sr,
    { ...u },
    $t.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z",
    }),
  );
}
function Wp(u) {
  return $t.createElement(
    Sr,
    { ...u },
    $t.createElement("path", {
      d: "M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z",
    }),
  );
}
function Pp() {
  return $t.createElement("div", { className: "Toastify__spinner" });
}
var Fc = { info: $p, warning: kp, success: Fp, error: Wp, spinner: Pp },
  Ip = (u) => u in Fc;
function t1({ theme: u, type: r, isLoading: o, icon: c }) {
  let s = null,
    d = { theme: u, type: r };
  return (
    c === !1 ||
      (ja(c)
        ? (s = c({ ...d, isLoading: o }))
        : x.isValidElement(c)
          ? (s = x.cloneElement(c, d))
          : o
            ? (s = Fc.spinner())
            : Ip(r) && (s = Fc[r](d))),
    s
  );
}
var e1 = (u) => {
    let {
        isRunning: r,
        preventExitTransition: o,
        toastRef: c,
        eventHandlers: s,
        playToast: d,
      } = Kp(u),
      {
        closeButton: y,
        children: g,
        autoClose: v,
        onClick: m,
        type: b,
        hideProgressBar: z,
        closeToast: O,
        transition: L,
        position: Q,
        className: Z,
        style: V,
        progressClassName: H,
        updateId: K,
        role: q,
        progress: I,
        rtl: F,
        toastId: A,
        deleteToast: tt,
        isIn: lt,
        isLoading: st,
        closeOnClick: Ut,
        theme: Ht,
        ariaLabel: wt,
      } = u,
      Et = ql(
        "Toastify__toast",
        `Toastify__toast-theme--${Ht}`,
        `Toastify__toast--${b}`,
        { "Toastify__toast--rtl": F },
        { "Toastify__toast--close-on-click": Ut },
      ),
      Ct = ja(Z)
        ? Z({ rtl: F, position: Q, type: b, defaultClassName: Et })
        : ql(Et, Z),
      Nt = t1(u),
      C = !!I || !v,
      $ = { closeToast: O, type: b, theme: Ht },
      et = null;
    return (
      y === !1 ||
        (ja(y)
          ? (et = y($))
          : x.isValidElement(y)
            ? (et = x.cloneElement(y, $))
            : (et = Op($))),
      $t.createElement(
        L,
        {
          isIn: lt,
          done: tt,
          position: Q,
          preventExitTransition: o,
          nodeRef: c,
          playToast: d,
        },
        $t.createElement(
          "div",
          {
            id: A,
            tabIndex: 0,
            onClick: m,
            "data-in": lt,
            className: Ct,
            ...s,
            style: V,
            ref: c,
            ...(lt && { role: q, "aria-label": wt }),
          },
          Nt != null &&
            $t.createElement(
              "div",
              {
                className: ql("Toastify__toast-icon", {
                  "Toastify--animate-icon Toastify__zoom-enter": !st,
                }),
              },
              Nt,
            ),
          Km(g, u, !r),
          et,
          !u.customProgressBar &&
            $t.createElement(Cp, {
              ...(K && !C ? { key: `p-${K}` } : {}),
              rtl: F,
              theme: Ht,
              delay: v,
              isRunning: r,
              isIn: lt,
              closeToast: O,
              hide: z,
              type: b,
              className: H,
              controlledProgress: C,
              progress: I || 0,
            }),
        ),
      )
    );
  },
  a1 = (u, r = !1) => ({
    enter: `Toastify--animate Toastify__${u}-enter`,
    exit: `Toastify--animate Toastify__${u}-exit`,
    appendPosition: r,
  }),
  Pm = zp(a1("bounce", !0)),
  l1 = {
    position: "top-right",
    transition: Pm,
    autoClose: 5e3,
    closeButton: !0,
    pauseOnHover: !0,
    pauseOnFocusLoss: !0,
    draggable: "touch",
    draggablePercent: 80,
    draggableDirection: "x",
    role: "alert",
    theme: "light",
    "aria-label": "Notifications Alt+T",
    hotKeys: (u) => u.altKey && u.code === "KeyT",
  };
function n1(u) {
  let r = { ...l1, ...u },
    o = u.stacked,
    [c, s] = x.useState(!0),
    d = x.useRef(null),
    { getToastToRender: y, isToastActive: g, count: v } = Zp(r),
    { className: m, style: b, rtl: z, containerId: O, hotKeys: L } = r;
  function Q(V) {
    let H = ql("Toastify__toast-container", `Toastify__toast-container--${V}`, {
      "Toastify__toast-container--rtl": z,
    });
    return ja(m)
      ? m({ position: V, rtl: z, defaultClassName: H })
      : ql(H, Jc(m));
  }
  function Z() {
    o && (s(!0), jt.play());
  }
  return (
    Jp(() => {
      var V;
      if (o) {
        let H = d.current.querySelectorAll('[data-in="true"]'),
          K = 12,
          q = (V = r.position) == null ? void 0 : V.includes("top"),
          I = 0,
          F = 0;
        Array.from(H)
          .reverse()
          .forEach((A, tt) => {
            let lt = A;
            (lt.classList.add("Toastify__toast--stacked"),
              tt > 0 && (lt.dataset.collapsed = `${c}`),
              lt.dataset.pos || (lt.dataset.pos = q ? "top" : "bot"));
            let st = I * (c ? 0.2 : 1) + (c ? 0 : K * tt);
            (lt.style.setProperty("--y", `${q ? st : st * -1}px`),
              lt.style.setProperty("--g", `${K}`),
              lt.style.setProperty("--s", `${1 - (c ? F : 0)}`),
              (I += lt.offsetHeight),
              (F += 0.025));
          });
      }
    }, [c, v, o]),
    x.useEffect(() => {
      function V(H) {
        var K;
        let q = d.current;
        (L(H) &&
          ((K = q.querySelector('[tabIndex="0"]')) == null || K.focus(),
          s(!1),
          jt.pause()),
          H.key === "Escape" &&
            (document.activeElement === q ||
              (q != null && q.contains(document.activeElement))) &&
            (s(!0), jt.play()));
      }
      return (
        document.addEventListener("keydown", V),
        () => {
          document.removeEventListener("keydown", V);
        }
      );
    }, [L]),
    $t.createElement(
      "section",
      {
        ref: d,
        className: "Toastify",
        id: O,
        onMouseEnter: () => {
          o && (s(!1), jt.pause());
        },
        onMouseLeave: Z,
        "aria-live": "polite",
        "aria-atomic": "false",
        "aria-relevant": "additions text",
        "aria-label": r["aria-label"],
      },
      y((V, H) => {
        let K = H.length ? { ...b } : { ...b, pointerEvents: "none" };
        return $t.createElement(
          "div",
          {
            tabIndex: -1,
            className: Q(V),
            "data-stacked": o,
            style: K,
            key: `c-${V}`,
          },
          H.map(({ content: q, props: I }) =>
            $t.createElement(
              e1,
              {
                ...I,
                stacked: o,
                collapseAll: Z,
                isIn: g(I.toastId, I.containerId),
                key: `t-${I.key}`,
              },
              q,
            ),
          ),
        );
      }),
    )
  );
}
const u1 = "_navContainer_za608_1",
  i1 = { navContainer: u1 };
function r1() {
  return k.jsx("nav", {
    className: i1.navContainer,
    children: k.jsxs("ul", {
      children: [
        k.jsx("li", { children: k.jsx(Cn, { to: "/home", children: "Home" }) }),
        k.jsx("li", { children: k.jsx(Cn, { to: "/shop", children: "Shop" }) }),
        k.jsx("li", { children: k.jsx(Cn, { to: "/cart", children: "Cart" }) }),
      ],
    }),
  });
}
function o1() {
  return k.jsxs("div", {
    children: [
      k.jsx(r1, {}),
      k.jsx("div", { children: "The Main Page" }),
      k.jsx(Xg, {}),
      k.jsx(n1, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !1,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
        transition: Pm,
      }),
    ],
  });
}
function c1() {
  return k.jsx(k.Fragment, { children: "Error page!" });
}
const f1 = "_section_kyv5e_1",
  Xc = { section: f1 };
function bm() {
  return k.jsxs(k.Fragment, {
    children: [
      k.jsx("h1", { children: "Home" }),
      k.jsx("div", { className: `${Xc.section}` }),
      k.jsx("div", { className: `${Xc.section}` }),
      k.jsx("div", { className: `${Xc.section}` }),
    ],
  });
}
const s1 = "_productCardsContainer_zxzi5_1",
  d1 = { productCardsContainer: s1 },
  h1 = "_card_1wi6c_1",
  m1 = "_imgContainer_1wi6c_26",
  y1 = "_details_1wi6c_39",
  v1 = "_heading_1wi6c_1",
  g1 = "_price_1wi6c_50",
  wu = { card: h1, imgContainer: m1, details: y1, heading: v1, price: g1 },
  p1 = "_largeButton_o7uj5_19",
  b1 = "_smallButton_o7uj5_23",
  _1 = "_inputDisplayContainer_o7uj5_28",
  Gc = { largeButton: p1, smallButton: b1, inputDisplayContainer: _1 };
function S1() {
  const u = [];
  return {
    addToCart: (d) => {
      const y = u.find((g) => g.id === d.id);
      (console.log(`${d.title} added to cart`),
        y ? (y.quantity += 1) : u.push({ ...d, quantity: 1 }));
    },
    removeFromCart: (d) => {
      const y = u.findIndex((g) => g.id === d.id);
      y !== -1 && u.splice(y, 1);
    },
    getCart: () => u,
    editQuantity: (d, y) => {
      const g = u.findIndex((v) => v.id === d.id);
      if (
        (console.log(`${d.title} changed quantity to ${d.quantity}`), g === -1)
      )
        throw new Error("Product not in cart");
      u[g].quantity = y;
    },
  };
}
const Vu = S1();
function T1({ productDetails: u }) {
  const [r, o] = x.useState(!1),
    [c, s] = x.useState(0),
    d = (m) => {
      (m.preventDefault(), o(!0));
    },
    y = (m) => {
      const b = m.target.value;
      s(b);
    },
    g = () => {
      for (let m = 0; m < c; m++) Vu.addToCart(u);
      o(!1);
    };
  return r
    ? k.jsxs("div", {
        className: Gc.inputDisplayContainer,
        children: [
          k.jsx("input", {
            placeholder: "amount",
            type: "number",
            value: c,
            onChange: y,
          }),
          k.jsx("button", {
            className: Gc.smallButton,
            onClick: g,
            children: "Ok",
          }),
        ],
      })
    : k.jsx("button", {
        className: Gc.largeButton,
        onClick: d,
        children: "Add to Cart",
      });
}
function E1({ data: u, closeToast: r, toastProps: o }) {
  return k.jsxs(k.Fragment, {
    children: [
      k.jsx("p", { children: u.message }),
      k.jsx("button", { onClose: r, children: "x" }),
    ],
  });
}
function R1() {
  return {
    showToast: (r, o = "info") => {
      switch (o) {
        case "success":
          jt.success(k.jsx(E1, {}), { data: { message: r } });
          break;
        case "error":
          jt.error(r);
          break;
        case "info":
        default:
          jt.info(r);
          break;
      }
    },
  };
}
function x1({ productDetails: u }) {
  const { showToast: r } = R1(),
    o = () => {
      r(`${u.title} added to cart`, "success");
    },
    c = () => {
      (console.log(u.id + " " + u.title), Vu.addToCart(u), o());
    };
  return k.jsxs("div", {
    className: wu.card,
    children: [
      k.jsx("div", {
        className: wu.imgContainer,
        children: k.jsx("img", { src: u.image }),
      }),
      k.jsxs("div", {
        className: wu.details,
        children: [
          k.jsxs("a", {
            id: wu.heading,
            children: [
              k.jsx(Cn, { to: `../product/${u.id}`, children: u && u.title }),
              " ",
            ],
          }),
          k.jsxs("p", { className: wu.price, children: ["$ ", u && u.price] }),
        ],
      }),
      k.jsx("button", { onClick: c, children: "Add to cart" }),
    ],
  });
}
function M1() {
  const [u, r] = x.useState([]),
    [o, c] = x.useState("loading"),
    s = u && u.map((d) => k.jsx(x1, { productDetails: d }));
  return (
    x.useEffect(() => {
      fetch("https://fakestoreapi.com/products")
        .then((d) => {
          if (d.status !== 200) throw new Error("Error fetching products");
          return d.json();
        })
        .then((d) => {
          r(d);
        })
        .catch((d) => {
          (console.log(`Error loading store api: ${d}`), c("error"));
        })
        .finally(() => {
          c("done");
        });
    }, []),
    o === "loading"
      ? k.jsx(k.Fragment, { children: "Loading ..." })
      : o === "error"
        ? k.jsx(k.Fragment, { children: "Error loading messages" })
        : k.jsx(k.Fragment, {
            children: k.jsx("div", {
              className: d1.productCardsContainer,
              children: s,
            }),
          })
  );
}
const D1 = {};
function A1({ cartEntryDetails: u }) {
  const [r, o] = x.useState(u.quantity),
    c = (s) => {
      const d = s.target.value;
      (o(d), console.log(`Updating ${u.id}`), Vu.editQuantity(u, r));
    };
  return k.jsxs("tr", {
    children: [
      k.jsx("td", { children: k.jsx("img", { src: u.image }) }),
      k.jsx("td", { children: u.title + u.id }),
      k.jsxs("td", { children: ["$ ", u.price] }),
      k.jsx("td", {
        children: k.jsx("input", { value: r, onChange: c, type: "number" }),
      }),
      k.jsxs("td", { children: ["$ ", u.price * u.quantity] }),
      k.jsx("td", { children: "x" }),
    ],
  });
}
function z1() {
  const u = Vu.getCart().map(
    (r) => (
      console.log(`Adding ${r.title}`),
      k.jsx(A1, { cartEntryDetails: r }, r.id)
    ),
  );
  return k.jsx(k.Fragment, {
    children: k.jsxs("table", {
      className: D1.cartTable,
      children: [
        k.jsx("thead", {
          children: k.jsxs("tr", {
            children: [
              k.jsx("th", { colSpan: "2", children: "Item Description" }),
              k.jsx("th", { children: "Status" }),
              k.jsx("th", { children: "Price" }),
              k.jsx("th", { children: "Quantity" }),
              k.jsx("th", { children: "Total" }),
            ],
          }),
        }),
        k.jsx("tbody", { children: u }),
      ],
    }),
  });
}
const O1 = "_container_tcp9b_1",
  C1 = "_imageContainer_tcp9b_9",
  U1 = "_bold_tcp9b_13",
  w1 = "_blue_tcp9b_17",
  N1 = "_detailsContainer_tcp9b_21",
  L1 = "_description_tcp9b_36",
  An = {
    container: O1,
    imageContainer: C1,
    bold: U1,
    blue: w1,
    detailsContainer: N1,
    description: L1,
  };
function H1({ id: u }) {
  const [r, o] = x.useState(!0),
    [c, s] = x.useState(!1),
    [d, y] = x.useState({}),
    g = () => k.jsx(k.Fragment, { children: "Loading ..." }),
    v = () =>
      k.jsxs("div", {
        className: An.container,
        children: [
          k.jsx("div", {
            className: `${An.imageContainer}`,
            children: k.jsx("img", { src: `${d.image}` }),
          }),
          k.jsxs("div", {
            className: `${An.detailsContainer}`,
            children: [
              k.jsx("h3", { children: d.title }),
              k.jsxs("p", {
                className: `${An.bold} ${An.blue} `,
                children: ["$ ", d.price],
              }),
              k.jsx("p", {
                className: `${An.description}`,
                children: d.description,
              }),
              k.jsx(T1, { productDetails: d }),
            ],
          }),
        ],
      }),
    m = () => k.jsx(k.Fragment, { children: "Error loading product" });
  return (
    x.useEffect(() => {
      fetch(`https://fakestoreapi.com/products/${u}`)
        .then((b) => {
          if (b.status !== 200) throw new Error("Product not found");
          return b.json();
        })
        .then((b) => {
          (y(b), o(!1));
        })
        .catch((b) => {
          (console.log(b), s(!0));
        });
    }, []),
    c ? m() : r ? g() : v()
  );
}
function B1() {
  const { id: u } = Tg();
  return k.jsx(k.Fragment, { children: k.jsx(H1, { id: u }) });
}
const j1 = [
    {
      path: "/",
      element: k.jsx(o1, {}),
      errorElement: k.jsx(c1, {}),
      children: [
        { index: !0, element: k.jsx(bm, {}) },
        { path: "home", element: k.jsx(bm, {}) },
        { path: "shop", element: k.jsx(M1, {}) },
        { path: "cart", element: k.jsx(z1, { cartEntryDetails: Vu }) },
        { path: "product/:id", element: k.jsx(B1, {}) },
      ],
    },
  ],
  q1 = sp(j1);
hv.createRoot(document.getElementById("root")).render(
  k.jsx(x.StrictMode, { children: k.jsx(Rp, { router: q1 }) }),
);
