function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Lock, ShieldCheck, User, Upload, Ticket, Wifi, RefreshCw } from 'lucide-react';

// --- CHANGE THIS TO YOUR OWN UNIQUE SECRET NAME ---
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var NTFY_TOPIC = "badho_raffle_secret_stream_99x";
export default function RaffleApp() {
  var _winner$user, _winner$user2;
  // Central state stored locally but synced via live network notifications
  var _useState = useState(function () {
      var saved = localStorage.getItem('ntfy_raffle_slots');
      if (saved) return JSON.parse(saved);
      return Array.from({
        length: 100
      }, function (_, i) {
        return {
          number: i + 1,
          status: 'available',
          // available, pending, confirmed
          user: null,
          screenshot: null
        };
      });
    }),
    _useState2 = _slicedToArray(_useState, 2),
    slots = _useState2[0],
    setSlots = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    selectedNumber = _useState4[0],
    setSelectedNumber = _useState4[1];
  var _useState5 = useState(''),
    _useState6 = _slicedToArray(_useState5, 2),
    username = _useState6[0],
    setUsername = _useState6[1];
  var _useState7 = useState(''),
    _useState8 = _slicedToArray(_useState7, 2),
    phone = _useState8[0],
    setPhone = _useState8[1];
  var _useState9 = useState(''),
    _useState10 = _slicedToArray(_useState9, 2),
    screenshot = _useState10[0],
    setScreenshot = _useState10[1];

  // Admin Panel Setup
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    isAdmin = _useState12[0],
    setIsAdmin = _useState12[1];
  var _useState13 = useState(''),
    _useState14 = _slicedToArray(_useState13, 2),
    adminPassword = _useState14[0],
    setAdminPassword = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    isUnlocked = _useState16[0],
    setIsUnlocked = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    winner = _useState18[0],
    setWinner = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    connected = _useState20[0],
    setConnected = _useState20[1];

  // Sync state to local memory so your tablet remembers approvals on refresh
  useEffect(function () {
    localStorage.setItem('ntfy_raffle_slots', JSON.stringify(slots));
  }, [slots]);

  // --- NTFY REAL-TIME BACKGROUND LISTENER ---
  // This opens a live background stream tunnel directly to your tablet
  useEffect(function () {
    setConnected(true);
    var eventSource = new EventSource("https://ntfy.sh/".concat(NTFY_TOPIC, "/json"));
    eventSource.onmessage = function (event) {
      try {
        var data = JSON.parse(event.data);
        // Ignore internal ntfy system messages, only read user actions
        if (!data.tags || !data.tags.includes('raffle-action')) return;
        var payload = JSON.parse(data.message);
        if (payload.action === 'request_slot') {
          setSlots(function (prev) {
            return prev.map(function (slot) {
              if (slot.number === payload.number && slot.status === 'available') {
                return _objectSpread(_objectSpread({}, slot), {}, {
                  status: 'pending',
                  user: {
                    name: payload.name,
                    phone: payload.phone
                  },
                  screenshot: payload.screenshot
                });
              }
              return slot;
            });
          });
        } else if (payload.action === 'sync_status') {
          // Syncs outside customer phones with choices the admin made
          setSlots(payload.currentSlots);
        }
      } catch (err) {
        console.error("Stream parse error", err);
      }
    };
    eventSource.onerror = function () {
      setConnected(false);
      setTimeout(function () {
        setConnected(true);
      }, 5000); // Auto reconnect if signal drops
    };
    return function () {
      return eventSource.close();
    };
  }, []);

  // Send updates over the air to all matching running instances
  var broadcastToNetwork = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(payloadData) {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return fetch("https://ntfy.sh/".concat(NTFY_TOPIC), {
              method: 'POST',
              headers: {
                'X-Tags': 'raffle-action'
              },
              body: JSON.stringify(payloadData)
            });
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    return function broadcastToNetwork(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // --- USER FORM SUBMISSION ---
  var handlePurchaseSubmit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(e) {
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            e.preventDefault();
            if (!(!username || !phone || !screenshot || !selectedNumber)) {
              _context2.next = 3;
              break;
            }
            return _context2.abrupt("return");
          case 3:
            // Instantly lock it on the user's screen out of caution
            setSlots(function (prev_0) {
              return prev_0.map(function (s) {
                return s.number === selectedNumber ? _objectSpread(_objectSpread({}, s), {}, {
                  status: 'pending'
                }) : s;
              });
            });

            // Ship the selection, phone details, and receipt photo down the wire
            _context2.next = 6;
            return broadcastToNetwork({
              action: 'request_slot',
              number: selectedNumber,
              name: username,
              phone: phone,
              screenshot: screenshot
            });
          case 6:
            alert("Ticket #".concat(selectedNumber, " sent to admin tablet! Keep this page open."));
            setSelectedNumber(null);
            setUsername('');
            setPhone('');
            setScreenshot('');
          case 11:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function handlePurchaseSubmit(_x2) {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleFileChange = function handleFileChange(e_0) {
    var file = e_0.target.files[0];
    if (file) {
      var reader = new FileReader();
      reader.onloadend = function () {
        return setScreenshot(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- ADMIN OPERATIONS ---
  var handleApprove = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3(number) {
      var updated;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            updated = slots.map(function (slot_0) {
              return slot_0.number === number ? _objectSpread(_objectSpread({}, slot_0), {}, {
                status: 'confirmed'
              }) : slot_0;
            });
            setSlots(updated);
            // Broadcast the new master grid layout to everyone else's phone instantly
            _context3.next = 4;
            return broadcastToNetwork({
              action: 'sync_status',
              currentSlots: updated
            });
          case 4:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    return function handleApprove(_x3) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleDecline = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(number_0) {
      var updated_0;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (!window.confirm("Decline and free up Ticket #".concat(number_0, "?"))) {
              _context4.next = 5;
              break;
            }
            updated_0 = slots.map(function (slot_1) {
              return slot_1.number === number_0 ? {
                number: slot_1.number,
                status: 'available',
                user: null,
                screenshot: null
              } : slot_1;
            });
            setSlots(updated_0);
            _context4.next = 5;
            return broadcastToNetwork({
              action: 'sync_status',
              currentSlots: updated_0
            });
          case 5:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function handleDecline(_x4) {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleAdminLogin = function handleAdminLogin(e_1) {
    e_1.preventDefault();
    if (adminPassword === 'badho') {
      setIsUnlocked(true);
    } else {
      alert('Wrong Admin Password!');
    }
  };
  var handleDrawWinner = function handleDrawWinner() {
    var confirmedSlots = slots.filter(function (s_0) {
      return s_0.status === 'confirmed';
    });
    if (confirmedSlots.length === 0) {
      alert("No approved tickets to select a winner from!");
      return;
    }
    setWinner(confirmedSlots[Math.floor(Math.random() * confirmedSlots.length)]);
  };
  var handleResetSystem = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
      var fresh;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (!window.confirm("CRITICAL: Erase all data and start completely fresh?")) {
              _context5.next = 6;
              break;
            }
            fresh = Array.from({
              length: 100
            }, function (__0, i_0) {
              return {
                number: i_0 + 1,
                status: 'available',
                user: null,
                screenshot: null
              };
            });
            setSlots(fresh);
            setWinner(null);
            _context5.next = 6;
            return broadcastToNetwork({
              action: 'sync_status',
              currentSlots: fresh
            });
          case 6:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function handleResetSystem() {
      return _ref5.apply(this, arguments);
    };
  }();

  // Status Counters
  var availableCount = slots.filter(function (s_1) {
    return s_1.status === 'available';
  }).length;
  var pendingCount = slots.filter(function (s_2) {
    return s_2.status === 'pending';
  }).length;
  var confirmedCount = slots.filter(function (s_3) {
    return s_3.status === 'confirmed';
  }).length;
  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-slate-900 text-slate-100 pb-12 font-sans",
    children: [/*#__PURE__*/_jsxs("header", {
      className: "bg-slate-800 border-b border-slate-700 p-5 shadow-lg flex justify-between items-center",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsxs("h1", {
          className: "text-2xl font-black flex items-center gap-2 text-indigo-400",
          children: [/*#__PURE__*/_jsx(Ticket, {}), " Live Raffle Business"]
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex items-center gap-1.5 text-xs mt-0.5 text-slate-400",
          children: [/*#__PURE__*/_jsx("span", {
            className: "w-2 h-2 rounded-full ".concat(connected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500')
          }), connected ? 'Cloud Synced Stream Active' : 'Connecting to Server...']
        })]
      }), /*#__PURE__*/_jsx("button", {
        onClick: function onClick() {
          return setIsAdmin(!isAdmin);
        },
        className: "bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-indigo-700 transition",
        children: isAdmin ? "User Interface" : "Admin Panel Login"
      })]
    }), /*#__PURE__*/_jsxs("main", {
      className: "max-w-6xl mx-auto px-4 mt-8",
      children: [winner && /*#__PURE__*/_jsxs("div", {
        className: "bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white p-6 rounded-xl mb-6 text-center shadow-2xl border border-yellow-400 animate-fade-in",
        children: [/*#__PURE__*/_jsx("h2", {
          className: "text-3xl font-black tracking-wider",
          children: "\uD83C\uDF89 WINNER DISCOVERED \uD83C\uDF89"
        }), /*#__PURE__*/_jsxs("p", {
          className: "text-4xl font-extrabold my-2 text-slate-900 bg-white inline-block px-6 py-1 rounded-xl shadow-inner",
          children: ["Ticket #", winner.number]
        }), /*#__PURE__*/_jsxs("p", {
          className: "text-md font-bold mt-2",
          children: ["Holder: ", (_winner$user = winner.user) === null || _winner$user === void 0 ? void 0 : _winner$user.name, " | Phone: ", (_winner$user2 = winner.user) === null || _winner$user2 === void 0 ? void 0 : _winner$user2.phone]
        })]
      }), !isAdmin ? /*#__PURE__*/_jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "lg:col-span-2 bg-slate-800 p-6 rounded-xl shadow border border-slate-700",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-lg font-bold mb-2 text-slate-200",
            children: "Choose a Number From 1 to 100"
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex gap-4 text-xs font-bold mb-4 text-slate-400",
            children: [/*#__PURE__*/_jsxs("span", {
              className: "flex items-center gap-1",
              children: [/*#__PURE__*/_jsx("span", {
                className: "w-3 h-3 bg-slate-700 rounded"
              }), " Available (", availableCount, ")"]
            }), /*#__PURE__*/_jsxs("span", {
              className: "flex items-center gap-1",
              children: [/*#__PURE__*/_jsx("span", {
                className: "w-3 h-3 bg-amber-500 rounded"
              }), " Processing (", pendingCount, ")"]
            }), /*#__PURE__*/_jsxs("span", {
              className: "flex items-center gap-1",
              children: [/*#__PURE__*/_jsx("span", {
                className: "w-3 h-3 bg-emerald-500 rounded"
              }), " Paid/Taken (", confirmedCount, ")"]
            })]
          }), /*#__PURE__*/_jsx("div", {
            className: "grid grid-cols-5 sm:grid-cols-10 gap-2",
            children: slots.map(function (slot_2) {
              var design = "bg-slate-700 text-slate-200 hover:bg-indigo-500/30 cursor-pointer";
              if (slot_2.status === 'pending') design = "bg-amber-500 text-slate-950 cursor-not-allowed opacity-70";
              if (slot_2.status === 'confirmed') design = "bg-emerald-500 text-white cursor-not-allowed font-black shadow";
              if (selectedNumber === slot_2.number) design = "bg-indigo-600 text-white ring-4 ring-indigo-400";
              return /*#__PURE__*/_jsx("button", {
                disabled: slot_2.status !== 'available',
                onClick: function onClick() {
                  return setSelectedNumber(slot_2.number);
                },
                className: "h-11 font-bold text-sm rounded-lg transition-all ".concat(design),
                children: slot_2.number
              }, slot_2.number);
            })
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "bg-slate-800 p-6 rounded-xl shadow border border-slate-700 h-fit",
          children: selectedNumber ? /*#__PURE__*/_jsxs("form", {
            onSubmit: handlePurchaseSubmit,
            className: "space-y-4",
            children: [/*#__PURE__*/_jsxs("h3", {
              className: "text-md font-bold text-indigo-400 border-b border-slate-700 pb-2",
              children: ["Booking Flow: Ticket #", selectedNumber]
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("label", {
                className: "block text-xs font-bold mb-1 text-slate-400",
                children: "Your Full Name"
              }), /*#__PURE__*/_jsx("input", {
                type: "text",
                required: true,
                value: username,
                onChange: function onChange(e_2) {
                  return setUsername(e_2.target.value);
                },
                className: "w-full bg-slate-900 border border-slate-700 p-2 rounded text-sm outline-none focus:border-indigo-500 text-white"
              })]
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("label", {
                className: "block text-xs font-bold mb-1 text-slate-400",
                children: "Telegram / Phone Number"
              }), /*#__PURE__*/_jsx("input", {
                type: "tel",
                required: true,
                value: phone,
                onChange: function onChange(e_3) {
                  return setPhone(e_3.target.value);
                },
                className: "w-full bg-slate-900 border border-slate-700 p-2 rounded text-sm outline-none focus:border-indigo-500 text-white"
              })]
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsxs("label", {
                className: "block text-xs font-bold mb-1 text-slate-400 flex items-center gap-1",
                children: [/*#__PURE__*/_jsx(Upload, {
                  className: "w-3 h-3"
                }), " Payment Receipt Image"]
              }), /*#__PURE__*/_jsx("input", {
                type: "file",
                accept: "image/*",
                required: true,
                onChange: handleFileChange,
                className: "w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-slate-700 file:text-white file:font-bold cursor-pointer"
              })]
            }), screenshot && /*#__PURE__*/_jsx("div", {
              className: "border border-slate-700 rounded p-1 bg-slate-900",
              children: /*#__PURE__*/_jsx("img", {
                src: screenshot,
                alt: "Receipt Preview",
                className: "max-h-24 mx-auto object-contain rounded"
              })
            }), /*#__PURE__*/_jsx("button", {
              type: "submit",
              className: "w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded font-bold text-sm shadow transition",
              children: "Submit to Admin Screen"
            })]
          }) : /*#__PURE__*/_jsxs("div", {
            className: "text-center py-12 text-slate-500 text-sm",
            children: [/*#__PURE__*/_jsx(Ticket, {
              className: "w-8 h-8 mx-auto mb-2 opacity-20"
            }), "Tap any available number box on the left grid matrix to open ticket submission."]
          })
        })]
      }) :
      /*#__PURE__*/
      // --- FRONTEND REAL-TIME ADMIN CONTROL HUB ---
      _jsx("div", {
        className: "bg-slate-800 p-6 rounded-xl shadow border border-slate-700",
        children: !isUnlocked ? /*#__PURE__*/_jsxs("form", {
          onSubmit: handleAdminLogin,
          className: "max-w-sm mx-auto space-y-3 p-6 border border-slate-700 rounded-lg bg-slate-900 text-center",
          children: [/*#__PURE__*/_jsx(Lock, {
            className: "w-8 h-8 text-rose-500 mx-auto animate-pulse"
          }), /*#__PURE__*/_jsx("h3", {
            className: "font-bold text-slate-200",
            children: "Terminal Security Gate"
          }), /*#__PURE__*/_jsx("input", {
            type: "password",
            placeholder: "Enter secret code...",
            value: adminPassword,
            onChange: function onChange(e_4) {
              return setAdminPassword(e_4.target.value);
            },
            className: "w-full p-2 bg-slate-800 border border-slate-700 rounded text-center text-sm text-white"
          }), /*#__PURE__*/_jsx("button", {
            type: "submit",
            className: "w-full bg-rose-600 text-white p-2 rounded text-sm font-bold hover:bg-rose-700 transition",
            children: "Unlock Terminal"
          })]
        }) : /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex flex-col sm:flex-row justify-between border-b border-slate-700 pb-4 mb-4 gap-4 items-center",
            children: [/*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsxs("h2", {
                className: "text-xl font-black text-rose-500 flex items-center gap-2",
                children: [/*#__PURE__*/_jsx(ShieldCheck, {}), " Admin Monitor Matrix"]
              }), /*#__PURE__*/_jsx("p", {
                className: "text-xs text-slate-400",
                children: "Intercepting incoming transfers over the air"
              })]
            }), /*#__PURE__*/_jsxs("div", {
              className: "flex gap-2",
              children: [/*#__PURE__*/_jsx("button", {
                onClick: handleDrawWinner,
                className: "bg-yellow-500 text-slate-950 text-xs font-black px-4 py-2 rounded shadow hover:bg-yellow-600 transition",
                children: "\uD83C\uDFB0 Run Lucky Draw"
              }), /*#__PURE__*/_jsx("button", {
                onClick: handleResetSystem,
                className: "bg-slate-700 text-slate-300 text-xs font-bold px-3 py-2 rounded hover:bg-rose-900 hover:text-white transition",
                children: "Wipe System Memory"
              })]
            })]
          }), /*#__PURE__*/_jsxs("h3", {
            className: "text-sm font-bold text-slate-400 mb-3 uppercase tracking-wider",
            children: ["Unverified Submissions Queue (", pendingCount, ")"]
          }), pendingCount === 0 ? /*#__PURE__*/_jsx("p", {
            className: "text-center py-12 text-slate-500 border border-dashed border-slate-700 rounded-lg text-sm",
            children: "No incoming payments require review right now."
          }) : /*#__PURE__*/_jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: slots.filter(function (s_4) {
              return s_4.status === 'pending' && s_4.user;
            }).map(function (slot_3) {
              var _slot_3$user, _slot_3$user2;
              return /*#__PURE__*/_jsxs("div", {
                className: "border border-amber-500/30 bg-slate-900 p-4 rounded-lg flex flex-col justify-between shadow-md",
                children: [/*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsxs("div", {
                    className: "flex justify-between items-center border-b border-slate-800 pb-2 mb-2",
                    children: [/*#__PURE__*/_jsxs("span", {
                      className: "bg-indigo-600 text-white font-black text-xs px-2.5 py-1 rounded-full",
                      children: ["Ticket #", slot_3.number]
                    }), /*#__PURE__*/_jsx("span", {
                      className: "text-xs text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded",
                      children: "Verifying Receipt"
                    })]
                  }), /*#__PURE__*/_jsxs("div", {
                    className: "text-xs space-y-1 mb-3 text-slate-300",
                    children: [/*#__PURE__*/_jsxs("p", {
                      children: [/*#__PURE__*/_jsx("strong", {
                        className: "text-slate-400",
                        children: "User:"
                      }), " ", (_slot_3$user = slot_3.user) === null || _slot_3$user === void 0 ? void 0 : _slot_3$user.name]
                    }), /*#__PURE__*/_jsxs("p", {
                      children: [/*#__PURE__*/_jsx("strong", {
                        className: "text-slate-400",
                        children: "Contact:"
                      }), " ", (_slot_3$user2 = slot_3.user) === null || _slot_3$user2 === void 0 ? void 0 : _slot_3$user2.phone]
                    })]
                  }), slot_3.screenshot && /*#__PURE__*/_jsx("img", {
                    src: slot_3.screenshot,
                    alt: "Receipt payload",
                    className: "max-h-40 w-full object-contain bg-slate-950 rounded border border-slate-800 mb-3 cursor-zoom-in",
                    onClick: function onClick() {
                      return window.open(slot_3.screenshot);
                    }
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  className: "flex gap-2 border-t border-slate-800 pt-2",
                  children: [/*#__PURE__*/_jsxs("button", {
                    onClick: function onClick() {
                      return handleApprove(slot_3.number);
                    },
                    className: "flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded font-bold text-xs flex items-center justify-center gap-1 transition shadow",
                    children: [/*#__PURE__*/_jsx(CheckCircle, {
                      className: "w-3.5 h-3.5"
                    }), " Accept & Solidify"]
                  }), /*#__PURE__*/_jsxs("button", {
                    onClick: function onClick() {
                      return handleDecline(slot_3.number);
                    },
                    className: "flex-1 bg-slate-800 hover:bg-rose-950 text-rose-400 py-1.5 rounded font-bold text-xs flex items-center justify-center gap-1 border border-slate-700 transition",
                    children: [/*#__PURE__*/_jsx(XCircle, {
                      className: "w-3.5 h-3.5"
                    }), " Reject Request"]
                  })]
                })]
              }, slot_3.number);
            })
          })]
        })
      })]
    })]
  });
}