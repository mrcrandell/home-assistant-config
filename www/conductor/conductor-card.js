//#region node_modules/.pnpm/@vue+shared@3.5.39/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = process.env.NODE_ENV === "production" ? {} : Object.freeze({}), n = process.env.NODE_ENV === "production" ? [] : Object.freeze([]), r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = /* @__PURE__ */ e("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"), te = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ne = /-\w/g, E = te((e) => e.replace(ne, (e) => e.slice(1).toUpperCase())), re = /\B([A-Z])/g, D = te((e) => e.replace(re, "-$1").toLowerCase()), ie = te((e) => e.charAt(0).toUpperCase() + e.slice(1)), ae = te((e) => e ? `on${ie(e)}` : ""), O = (e, t) => !Object.is(e, t), oe = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, se = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, k = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ce, le = () => ce ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ue(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? me(r) : ue(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var de = /;(?![^(]*\))/g, fe = /:([^]+)/, pe = /\/\*[^]*?\*\//g;
function me(e) {
	let t = {};
	return e.replace(pe, "").split(de).forEach((e) => {
		if (e) {
			let n = e.split(fe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function he(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = he(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ge = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", _e = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", ve = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", ye = /* @__PURE__ */ e(ge), be = /* @__PURE__ */ e(_e), xe = /* @__PURE__ */ e(ve), Se = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ce = /* @__PURE__ */ e(Se);
Se + "";
function we(e) {
	return !!e || e === "";
}
function Te(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = Ee(e[r], t[r]);
	return n;
}
function Ee(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? Te(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !Ee(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
var De = (e) => !!(e && e.__v_isRef === !0), A = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? De(e) ? A(e.value) : JSON.stringify(e, Oe, 2) : String(e), Oe = (e, t) => De(t) ? Oe(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ke(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ke(e)) } : _(t) ? ke(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ke = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e;
//#endregion
//#region node_modules/.pnpm/@vue+reactivity@3.5.39/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function Ae(e, ...t) {
	console.warn(`[Vue warn] ${e}`, ...t);
}
var j, je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && j && (j.active ? (this.parent = j, this.index = (j.scopes ||= []).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = j;
			try {
				return j = this, e();
			} finally {
				j = t;
			}
		} else process.env.NODE_ENV !== "production" && this._warnOnRun && Ae("cannot run an inactive effect scope.");
	}
	on() {
		++this._on === 1 && (this.prevScope = j, j = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (j === this) j = this.prevScope;
			else {
				let e = j;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Me() {
	return j;
}
var M, Ne = /* @__PURE__ */ new WeakSet(), Pe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ne.has(this) && (Ne.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Re(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ye(this), Ve(this);
		let e = M, t = qe;
		M = this, qe = !0;
		try {
			return this.fn();
		} finally {
			process.env.NODE_ENV !== "production" && M !== this && Ae("Active effect was not restored correctly - this is likely a Vue internal bug."), He(this), M = e, qe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ge(e);
			this.deps = this.depsTail = void 0, Ye(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ne.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ue(this) && this.run();
	}
	get dirty() {
		return Ue(this);
	}
}, Fe = 0, Ie, Le;
function Re(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Le, Le = e;
		return;
	}
	e.next = Ie, Ie = e;
}
function ze() {
	Fe++;
}
function Be() {
	if (--Fe > 0) return;
	if (Le) {
		let e = Le;
		for (Le = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ie;) {
		let t = Ie;
		for (Ie = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ve(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function He(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ge(r), Ke(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ue(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (We(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function We(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Xe) || (e.globalVersion = Xe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ue(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = qe;
	M = e, qe = !0;
	try {
		Ve(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, qe = r, He(e), e.flags &= -3;
	}
}
function Ge(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = i), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ge(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ke(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var qe = !0, Je = [];
function N() {
	Je.push(qe), qe = !1;
}
function P() {
	let e = Je.pop();
	qe = e === void 0 || e;
}
function Ye(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
		}
	}
}
var Xe = 0, Ze = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Qe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
	}
	track(e) {
		if (!M || !qe || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new Ze(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, $e(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return process.env.NODE_ENV !== "production" && M.onTrack && M.onTrack(s({ effect: M }, e)), t;
	}
	trigger(e) {
		this.version++, Xe++, this.notify(e);
	}
	notify(e) {
		ze();
		try {
			if (process.env.NODE_ENV !== "production") for (let t = this.subsHead; t; t = t.nextSub) t.sub.onTrigger && !(t.sub.flags & 8) && t.sub.onTrigger(s({ effect: t.sub }, e));
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Be();
		}
	}
};
function $e(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) $e(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
	}
}
var et = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Object iterate"), nt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Map keys iterate"), rt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Array iterate");
function F(e, t, n) {
	if (qe && M) {
		let r = et.get(e);
		r || et.set(e, r = /* @__PURE__ */ new Map());
		let i = r.get(n);
		i || (r.set(n, i = new Qe()), i.map = r, i.key = n), process.env.NODE_ENV === "production" ? i.track() : i.track({
			target: e,
			type: t,
			key: n
		});
	}
}
function it(e, t, n, r, i, a) {
	let o = et.get(e);
	if (!o) {
		Xe++;
		return;
	}
	let s = (o) => {
		o && (process.env.NODE_ENV === "production" ? o.trigger() : o.trigger({
			target: e,
			type: t,
			key: n,
			newValue: r,
			oldValue: i,
			oldTarget: a
		}));
	};
	if (ze(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === rt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(rt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(tt)), f(e) && s(o.get(nt)));
				break;
			case "delete":
				i || (s(o.get(tt)), f(e) && s(o.get(nt)));
				break;
			case "set":
				f(e) && s(o.get(tt));
				break;
		}
	}
	Be();
}
function at(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e ? t : (F(t, "iterate", rt), /* @__PURE__ */ I(e) ? t : t.map(Xt));
}
function ot(e) {
	return F(e = /* @__PURE__ */ L(e), "iterate", rt), e;
}
function st(e, t) {
	return /* @__PURE__ */ qt(e) ? Zt(/* @__PURE__ */ Kt(e) ? Xt(t) : t) : Xt(t);
}
var ct = {
	__proto__: null,
	[Symbol.iterator]() {
		return lt(this, Symbol.iterator, (e) => st(this, e));
	},
	concat(...e) {
		return at(this).concat(...e.map((e) => d(e) ? at(e) : e));
	},
	entries() {
		return lt(this, "entries", (e) => (e[1] = st(this, e[1]), e));
	},
	every(e, t) {
		return dt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return dt(this, "filter", e, t, (e) => e.map((e) => st(this, e)), arguments);
	},
	find(e, t) {
		return dt(this, "find", e, t, (e) => st(this, e), arguments);
	},
	findIndex(e, t) {
		return dt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return dt(this, "findLast", e, t, (e) => st(this, e), arguments);
	},
	findLastIndex(e, t) {
		return dt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return dt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return pt(this, "includes", e);
	},
	indexOf(...e) {
		return pt(this, "indexOf", e);
	},
	join(e) {
		return at(this).join(e);
	},
	lastIndexOf(...e) {
		return pt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return dt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return mt(this, "pop");
	},
	push(...e) {
		return mt(this, "push", e);
	},
	reduce(e, ...t) {
		return ft(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ft(this, "reduceRight", e, t);
	},
	shift() {
		return mt(this, "shift");
	},
	some(e, t) {
		return dt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return mt(this, "splice", e);
	},
	toReversed() {
		return at(this).toReversed();
	},
	toSorted(e) {
		return at(this).toSorted(e);
	},
	toSpliced(...e) {
		return at(this).toSpliced(...e);
	},
	unshift(...e) {
		return mt(this, "unshift", e);
	},
	values() {
		return lt(this, "values", (e) => st(this, e));
	}
};
function lt(e, t, n) {
	let r = ot(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ I(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var ut = Array.prototype;
function dt(e, t, n, r, i, a) {
	let o = ot(e), s = o !== e && !/* @__PURE__ */ I(e), c = o[t];
	if (c !== ut[t]) {
		let t = c.apply(e, a);
		return s ? Xt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, st(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ft(e, t, n, r) {
	let i = ot(e), a = i !== e && !/* @__PURE__ */ I(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = st(e, t)), n.call(this, t, st(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? st(e, c) : c;
}
function pt(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	F(r, "iterate", rt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Jt(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function mt(e, t, n = []) {
	N(), ze();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return Be(), P(), r;
}
var ht = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), gt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function _t(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return F(t, "has", e), t.hasOwnProperty(e);
}
var vt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? zt : Rt : i ? Lt : It).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ct[t])) return e;
			if (t === "hasOwnProperty") return _t;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((_(t) ? gt.has(t) : ht(t)) || (r || F(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Ut(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Ut(o) : /* @__PURE__ */ Vt(o) : o;
	}
}, yt = class extends vt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let r = /* @__PURE__ */ qt(i);
			if (!/* @__PURE__ */ I(n) && !/* @__PURE__ */ qt(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return r ? (process.env.NODE_ENV !== "production" && Ae(`Set operation on key "${String(t)}" failed: target is readonly.`, e[t]), !0) : (i.value = n, !0);
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? O(n, i) && it(e, "set", t, n, i) : it(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && it(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !gt.has(t)) && F(e, "has", t), n;
	}
	ownKeys(e) {
		return F(e, "iterate", d(e) ? "length" : tt), Reflect.ownKeys(e);
	}
}, bt = class extends vt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return process.env.NODE_ENV !== "production" && Ae(`Set operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
	deleteProperty(e, t) {
		return process.env.NODE_ENV !== "production" && Ae(`Delete operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
}, xt = /* @__PURE__ */ new yt(), St = /* @__PURE__ */ new bt(), Ct = /* @__PURE__ */ new yt(!0), wt = /* @__PURE__ */ new bt(!0), Tt = (e) => e, Et = (e) => Reflect.getPrototypeOf(e);
function Dt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Tt : t ? Zt : Xt;
		return !t && F(a, "iterate", l ? nt : tt), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Ot(e) {
	return function(...t) {
		if (process.env.NODE_ENV !== "production") {
			let n = t[0] ? `on key "${t[0]}" ` : "";
			Ae(`${ie(e)} operation ${n}failed: target is readonly.`, /* @__PURE__ */ L(this));
		}
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function kt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (O(n, a) && F(i, "get", n), F(i, "get", a));
			let { has: o } = Et(i), s = t ? Tt : e ? Zt : Xt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && F(/* @__PURE__ */ L(t), "iterate", tt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (O(t, i) && F(r, "has", t), F(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? Tt : e ? Zt : Xt;
			return !e && F(o, "iterate", tt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Ot("add"),
		set: Ot("set"),
		delete: Ot("delete"),
		clear: Ot("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = Et(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ I(e) && !/* @__PURE__ */ qt(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), it(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ I(n) && !/* @__PURE__ */ qt(n) && (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = Et(r), o = i.call(r, e);
			o ? process.env.NODE_ENV !== "production" && Ft(r, i, e) : (e = /* @__PURE__ */ L(e), o = i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && it(r, "set", e, n, s) : it(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = Et(t), i = n.call(t, e);
			i ? process.env.NODE_ENV !== "production" && Ft(t, n, e) : (e = /* @__PURE__ */ L(e), i = n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && it(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = process.env.NODE_ENV === "production" ? void 0 : f(e) ? new Map(e) : new Set(e), r = e.clear();
			return t && it(e, "clear", void 0, void 0, n), r;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Dt(r, e, t);
	}), n;
}
function At(e, t) {
	let n = kt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var jt = { get: /* @__PURE__ */ At(!1, !1) }, Mt = { get: /* @__PURE__ */ At(!1, !0) }, Nt = { get: /* @__PURE__ */ At(!0, !1) }, Pt = { get: /* @__PURE__ */ At(!0, !0) };
function Ft(e, t, n) {
	let r = /* @__PURE__ */ L(n);
	if (r !== n && t.call(e, r)) {
		let t = S(e);
		Ae(`Reactive ${t} contains both the raw and reactive versions of the same object${t === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`);
	}
}
var It = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap();
function Bt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return /* @__PURE__ */ qt(e) ? e : Gt(e, !1, xt, jt, It);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return Gt(e, !1, Ct, Mt, Lt);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return Gt(e, !0, St, Nt, Rt);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return Gt(e, !0, wt, Pt, zt);
}
function Gt(e, t, n, r, i) {
	if (!v(e)) return process.env.NODE_ENV !== "production" && Ae(`value cannot be made ${t ? "readonly" : "reactive"}: ${String(e)}`), e;
	if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Bt(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return /* @__PURE__ */ qt(e) ? /* @__PURE__ */ Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function Yt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && se(e, "__v_skip", !0), e;
}
var Xt = (e) => v(e) ? /* @__PURE__ */ Vt(e) : e, Zt = (e) => v(e) ? /* @__PURE__ */ Ut(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return $t(e, !1);
}
function $t(e, t) {
	return /* @__PURE__ */ R(e) ? e : new en(e, t);
}
var en = class {
	constructor(e, t) {
		this.dep = new Qe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : Xt(e), this.__v_isShallow = t;
	}
	get value() {
		return process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		}), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ I(e) || /* @__PURE__ */ qt(e);
		e = n ? e : /* @__PURE__ */ L(e), O(e, t) && (this._rawValue = e, this._value = n ? e : Xt(e), process.env.NODE_ENV === "production" ? this.dep.trigger() : this.dep.trigger({
			target: this,
			type: "set",
			key: "value",
			newValue: e,
			oldValue: t
		}));
	}
};
function tn(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var nn = {
	get: (e, t, n) => t === "__v_raw" ? e : tn(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function rn(e) {
	return /* @__PURE__ */ Kt(e) ? e : new Proxy(e, nn);
}
var an = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Qe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Xe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return Re(this, !0), !0;
		process.env.NODE_ENV;
	}
	get value() {
		let e = process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		});
		return We(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter ? this.setter(e) : process.env.NODE_ENV !== "production" && Ae("Write operation failed: computed value is readonly");
	}
};
// @__NO_SIDE_EFFECTS__
function on(e, t, n = !1) {
	let r, i;
	h(e) ? r = e : (r = e.get, i = e.set);
	let a = new an(r, i, n);
	return process.env.NODE_ENV !== "production" && t && !n && (a.onTrack = t.onTrack, a.onTrigger = t.onTrigger), a;
}
var sn = {}, cn = /* @__PURE__ */ new WeakMap(), ln = void 0;
function un(e, t = !1, n = ln) {
	if (n) {
		let t = cn.get(n);
		t || cn.set(n, t = []), t.push(e);
	} else process.env.NODE_ENV !== "production" && !t && Ae("onWatcherCleanup() was called when there was no active watcher to associate with.");
}
function dn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => {
		(i.onWarn || Ae)("Invalid watch source: ", e, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
	}, m = (e) => o ? e : /* @__PURE__ */ I(e) || o === !1 || o === 0 ? fn(e, 1) : fn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ R(e) ? (_ = () => e.value, b = /* @__PURE__ */ I(e)) : /* @__PURE__ */ Kt(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ Kt(e) || /* @__PURE__ */ I(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ Kt(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
		process.env.NODE_ENV !== "production" && p(e);
	})) : h(e) ? _ = n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			N();
			try {
				v();
			} finally {
				P();
			}
		}
		let t = ln;
		ln = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			ln = t;
		}
	} : (_ = r, process.env.NODE_ENV !== "production" && p(e)), n && o) {
		let e = _, t = o === !0 ? Infinity : o;
		_ = () => fn(e(), t);
	}
	let S = Me(), C = () => {
		g.stop(), S && S.active && c(S.effects, g);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return C(), n;
		};
	}
	let w = x ? Array(e.length).fill(sn) : sn, T = (e) => {
		if (!(!(g.flags & 1) || !g.dirty && !e)) if (n) {
			let t = g.run();
			if (e || o || b || (x ? t.some((e, t) => O(e, w[t])) : O(t, w))) {
				v && v();
				let e = ln;
				ln = g;
				try {
					let e = [
						t,
						w === sn ? void 0 : x && w[0] === sn ? [] : w,
						y
					];
					w = t, f ? f(n, 3, e) : n(...e);
				} finally {
					ln = e;
				}
			}
		} else g.run();
	};
	return u && u(T), g = new Pe(_), g.scheduler = l ? () => l(T, !1) : T, y = (e) => un(e, !1, g), v = g.onStop = () => {
		let e = cn.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			cn.delete(g);
		}
	}, process.env.NODE_ENV !== "production" && (g.onTrack = i.onTrack, g.onTrigger = i.onTrigger), n ? a ? T(!0) : w = g.run() : l ? l(T.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function fn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) fn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) fn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		fn(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) fn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && fn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/.pnpm/@vue+runtime-core@3.5.39/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var pn = [];
function mn(e) {
	pn.push(e);
}
function hn() {
	pn.pop();
}
var gn = !1;
function z(e, ...t) {
	if (gn) return;
	gn = !0, N();
	let n = pn.length ? pn[pn.length - 1].component : null, r = n && n.appContext.config.warnHandler, i = _n();
	if (r) Cn(r, n, 11, [
		e + t.map((e) => e.toString?.call(e) ?? JSON.stringify(e)).join(""),
		n && n.proxy,
		i.map(({ vnode: e }) => `at <${Wo(n, e.type)}>`).join("\n"),
		i
	]);
	else {
		let n = [`[Vue warn]: ${e}`, ...t];
		i.length && n.push("\n", ...vn(i)), console.warn(...n);
	}
	P(), gn = !1;
}
function _n() {
	let e = pn[pn.length - 1];
	if (!e) return [];
	let t = [];
	for (; e;) {
		let n = t[0];
		n && n.vnode === e ? n.recurseCount++ : t.push({
			vnode: e,
			recurseCount: 0
		});
		let r = e.component && e.component.parent;
		e = r && r.vnode;
	}
	return t;
}
function vn(e) {
	let t = [];
	return e.forEach((e, n) => {
		t.push(...n === 0 ? [] : ["\n"], ...yn(e));
	}), t;
}
function yn({ vnode: e, recurseCount: t }) {
	let n = t > 0 ? `... (${t} recursive calls)` : "", r = e.component ? e.component.parent == null : !1, i = ` at <${Wo(e.component, e.type, r)}`, a = ">" + n;
	return e.props ? [
		i,
		...bn(e.props),
		a
	] : [i + a];
}
function bn(e) {
	let t = [], n = Object.keys(e);
	return n.slice(0, 3).forEach((n) => {
		t.push(...xn(n, e[n]));
	}), n.length > 3 && t.push(" ..."), t;
}
function xn(e, t, n) {
	return g(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ R(t) ? (t = xn(e, /* @__PURE__ */ L(t.value), !0), n ? t : [
		`${e}=Ref<`,
		t,
		">"
	]) : h(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ L(t), n ? t : [`${e}=`, t]);
}
var Sn = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function Cn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Tn(e, t, n);
	}
}
function wn(e, t, n, r) {
	if (h(e)) {
		let i = Cn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			Tn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(wn(e[a], t, n, r));
		return i;
	} else process.env.NODE_ENV !== "production" && z(`Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`);
}
function Tn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = process.env.NODE_ENV === "production" ? `https://vuejs.org/error-reference/#runtime-${r}` : Sn[r];
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			N(), Cn(o, null, 10, [
				e,
				i,
				a
			]), P();
			return;
		}
	}
	En(e, r, a, i, s);
}
function En(e, t, n, r = !0, i = !1) {
	if (process.env.NODE_ENV !== "production") {
		let i = Sn[t];
		if (n && mn(n), z(`Unhandled error${i ? ` during execution of ${i}` : ""}`), n && hn(), r) throw e;
		console.error(e);
	} else if (i) throw e;
	else console.error(e);
}
var B = [], Dn = -1, On = [], kn = null, An = 0, jn = /* @__PURE__ */ Promise.resolve(), Mn = null, Nn = 100;
function Pn(e) {
	let t = Mn || jn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Fn(e) {
	let t = Dn + 1, n = B.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = B[r], a = Vn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function In(e) {
	if (!(e.flags & 1)) {
		let t = Vn(e), n = B[B.length - 1];
		!n || !(e.flags & 2) && t >= Vn(n) ? B.push(e) : B.splice(Fn(t), 0, e), e.flags |= 1, Ln();
	}
}
function Ln() {
	Mn ||= jn.then(Hn);
}
function Rn(e) {
	d(e) ? On.push(...e) : kn && e.id === -1 ? kn.splice(An + 1, 0, e) : e.flags & 1 || (On.push(e), e.flags |= 1), Ln();
}
function zn(e, t, n = Dn + 1) {
	for (process.env.NODE_ENV !== "production" && (t ||= /* @__PURE__ */ new Map()); n < B.length; n++) {
		let r = B[n];
		if (r && r.flags & 2) {
			if (e && r.id !== e.uid || process.env.NODE_ENV !== "production" && Un(t, r)) continue;
			B.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
		}
	}
}
function Bn(e) {
	if (On.length) {
		let t = [...new Set(On)].sort((e, t) => Vn(e) - Vn(t));
		if (On.length = 0, kn) {
			kn.push(...t);
			return;
		}
		for (kn = t, process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map()), An = 0; An < kn.length; An++) {
			let t = kn[An];
			process.env.NODE_ENV !== "production" && Un(e, t) || (t.flags & 4 && (t.flags &= -2), t.flags & 8 || t(), t.flags &= -2);
		}
		kn = null, An = 0;
	}
}
var Vn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Hn(e) {
	process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map());
	let t = process.env.NODE_ENV === "production" ? r : (t) => Un(e, t);
	try {
		for (Dn = 0; Dn < B.length; Dn++) {
			let e = B[Dn];
			if (e && !(e.flags & 8)) {
				if (process.env.NODE_ENV !== "production" && t(e)) continue;
				e.flags & 4 && (e.flags &= -2), Cn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2);
			}
		}
	} finally {
		for (; Dn < B.length; Dn++) {
			let e = B[Dn];
			e && (e.flags &= -2);
		}
		Dn = -1, B.length = 0, Bn(e), Mn = null, (B.length || On.length) && Hn(e);
	}
}
function Un(e, t) {
	let n = e.get(t) || 0;
	if (n > Nn) {
		let e = t.i, n = e && Uo(e.type);
		return Tn(`Maximum recursive updates exceeded${n ? ` in component <${n}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`, null, 10), !0;
	}
	return e.set(t, n + 1), !1;
}
var V = !1, Wn = (e) => {
	try {
		return V;
	} finally {
		V = e;
	}
}, Gn = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (le().__VUE_HMR_RUNTIME__ = {
	createRecord: er(Yn),
	rerender: er(Zn),
	reload: er(Qn)
});
var Kn = /* @__PURE__ */ new Map();
function qn(e) {
	let t = e.type.__hmrId, n = Kn.get(t);
	n ||= (Yn(t, e.type), Kn.get(t)), n.instances.add(e);
}
function Jn(e) {
	Kn.get(e.type.__hmrId).instances.delete(e);
}
function Yn(e, t) {
	return Kn.has(e) ? !1 : (Kn.set(e, {
		initialDef: Xn(t),
		instances: /* @__PURE__ */ new Set()
	}), !0);
}
function Xn(e) {
	return Go(e) ? e.__vccOpts : e;
}
function Zn(e, t) {
	let n = Kn.get(e);
	n && (n.initialDef.render = t, [...n.instances].forEach((e) => {
		t && (e.render = t, Xn(e.type).render = t), e.renderCache = [], V = !0, e.job.flags & 8 || e.update(), V = !1;
	}));
}
function Qn(e, t) {
	let n = Kn.get(e);
	if (!n) return;
	t = Xn(t), $n(n.initialDef, t);
	let r = [...n.instances];
	for (let e = 0; e < r.length; e++) {
		let i = r[e], a = Xn(i.type), o = Gn.get(a);
		o || (a !== n.initialDef && $n(a, t), Gn.set(a, o = /* @__PURE__ */ new Set())), o.add(i), i.appContext.propsCache.delete(i.type), i.appContext.emitsCache.delete(i.type), i.appContext.optionsCache.delete(i.type), i.ceReload ? (o.add(i), i.ceReload(t.styles), o.delete(i)) : i.parent ? In(() => {
			i.job.flags & 8 || (V = !0, i.parent.update(), V = !1, o.delete(i));
		}) : i.appContext.reload ? i.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn("[HMR] Root or manually mounted instance modified. Full reload required."), i.root.ce && i !== i.root && i.root.ce._removeChildStyle(a);
	}
	Rn(() => {
		Gn.clear();
	});
}
function $n(e, t) {
	s(e, t);
	for (let n in e) n !== "__file" && !(n in t) && delete e[n];
}
function er(e) {
	return (t, n) => {
		try {
			return e(t, n);
		} catch (e) {
			console.error(e), console.warn("[HMR] Something went wrong during Vue component hot-reload. Full reload required.");
		}
	};
}
var tr, nr = [], rr = !1;
function ir(e, ...t) {
	tr ? tr.emit(e, ...t) : rr || nr.push({
		event: e,
		args: t
	});
}
function ar(e, t) {
	tr = e, tr ? (tr.enabled = !0, nr.forEach(({ event: e, args: t }) => tr.emit(e, ...t)), nr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		ar(e, t);
	}), setTimeout(() => {
		tr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, rr = !0, nr = []);
	}, 3e3)) : (rr = !0, nr = []);
}
function or(e, t) {
	ir("app:init", e, t, {
		Fragment: G,
		Text: Ka,
		Comment: K,
		Static: qa
	});
}
function sr(e) {
	ir("app:unmount", e);
}
var cr = /* @__PURE__ */ fr("component:added"), lr = /* @__PURE__ */ fr("component:updated"), ur = /* @__PURE__ */ fr("component:removed"), dr = (e) => {
	tr && typeof tr.cleanupBuffer == "function" && !tr.cleanupBuffer(e) && ur(e);
};
// @__NO_SIDE_EFFECTS__
function fr(e) {
	return (t) => {
		ir(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var pr = /* @__PURE__ */ hr("perf:start"), mr = /* @__PURE__ */ hr("perf:end");
function hr(e) {
	return (t, n, r) => {
		ir(e, t.appContext.app, t.uid, t, n, r);
	};
}
function gr(e, t, n) {
	ir("component:emit", e.appContext.app, e, t, n);
}
var H = null, _r = null;
function vr(e) {
	let t = H;
	return H = e, _r = e && e.type.__scopeId || null, t;
}
function yr(e, t = H, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Za(-1);
		let i = vr(t), a;
		try {
			a = e(...n);
		} finally {
			vr(i), r._d && Za(1);
		}
		return process.env.NODE_ENV !== "production" && lr(t), a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function br(e) {
	ee(e) && z("Do not use built-in directive ids as custom directive id: " + e);
}
function xr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (N(), wn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), P());
	}
}
function Sr(e, t) {
	if (process.env.NODE_ENV !== "production" && (!Q || Q.isMounted) && z("provide() can only be used inside setup()."), Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function Cr(e, t, n = !1) {
	let r = xo();
	if (r || Ii) {
		let i = Ii ? Ii._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
		process.env.NODE_ENV !== "production" && z(`injection "${String(e)}" not found.`);
	} else process.env.NODE_ENV !== "production" && z("inject() can only be used inside setup() or functional components.");
}
var wr = /* @__PURE__ */ Symbol.for("v-scx"), Tr = () => {
	{
		let e = Cr(wr);
		return e || process.env.NODE_ENV !== "production" && z("Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."), e;
	}
};
function Er(e, t, n) {
	return process.env.NODE_ENV !== "production" && !h(t) && z("`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."), Dr(e, t, n);
}
function Dr(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i;
	process.env.NODE_ENV !== "production" && !n && (a !== void 0 && z("watch() \"immediate\" option is only respected when using the watch(source, callback, options?) signature."), o !== void 0 && z("watch() \"deep\" option is only respected when using the watch(source, callback, options?) signature."), l !== void 0 && z("watch() \"once\" option is only respected when using the watch(source, callback, options?) signature."));
	let u = s({}, i);
	process.env.NODE_ENV !== "production" && (u.onWarn = z);
	let d = n && a || !n && c !== "post", f;
	if (ko) {
		if (c === "sync") {
			let e = Tr();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Q;
	u.call = (e, t, n) => wn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		W(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : In(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = dn(e, n, u);
	return ko && (f ? f.push(h) : d && h()), h;
}
function Or(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? kr(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = wo(this), s = Dr(i, a.bind(r), n);
	return o(), s;
}
function kr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Ar = /* @__PURE__ */ Symbol("_vte"), jr = (e) => e.__isTeleport, Mr = /* @__PURE__ */ Symbol("_leaveCb");
function Nr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, Nr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Pr(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Fr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
var Ir = /* @__PURE__ */ new WeakSet();
function Lr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Rr = /* @__PURE__ */ new WeakMap();
function zr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => zr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (Vr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && zr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Bo(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e;
	if (process.env.NODE_ENV !== "production" && !f) {
		z("Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.");
		return;
	}
	let m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ L(v), b = v === t ? i : (e) => process.env.NODE_ENV !== "production" && (u(y, e) && !/* @__PURE__ */ R(y[e]) && z(`Template ref "${e}" used on a non-ref value. It will not work in the production build.`), Ir.has(y[e])) || Lr(_, e) ? !1 : u(y, e), x = (e, t) => !(process.env.NODE_ENV !== "production" && Ir.has(e) || t && Lr(_, t));
	if (m != null && m !== p) {
		if (Br(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ R(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) {
		N();
		try {
			Cn(p, f, 12, [l, _]);
		} finally {
			P();
		}
	} else {
		let t = g(p), n = /* @__PURE__ */ R(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n ? (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l)) : process.env.NODE_ENV !== "production" && z("Invalid template ref type:", p, `(${typeof p})`);
			};
			if (l) {
				let t = () => {
					i(), Rr.delete(e);
				};
				t.id = -1, Rr.set(e, t), W(t, r);
			} else Br(e), i();
		} else process.env.NODE_ENV !== "production" && z("Invalid template ref type:", p, `(${typeof p})`);
	}
}
function Br(e) {
	let t = Rr.get(e);
	t && (t.flags |= 8, Rr.delete(e));
}
le().requestIdleCallback, le().cancelIdleCallback;
var Vr = (e) => !!e.type.__asyncLoader, Hr = (e) => e.type.__isKeepAlive;
function Ur(e, t) {
	Gr(e, "a", t);
}
function Wr(e, t) {
	Gr(e, "da", t);
}
function Gr(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (qr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Hr(e.parent.vnode) && Kr(r, t, n, e), e = e.parent;
	}
}
function Kr(e, t, n, r) {
	let i = qr(t, e, r, !0);
	ei(() => {
		c(r[t], i);
	}, n);
}
function qr(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			N();
			let i = wo(n), a = wn(t, n, e, r);
			return i(), P(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	} else process.env.NODE_ENV !== "production" && z(`${ae(Sn[e].replace(/ hook$/, ""))} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`);
}
var Jr = (e) => (t, n = Q) => {
	(!ko || e === "sp") && qr(e, (...e) => t(...e), n);
}, Yr = Jr("bm"), Xr = Jr("m"), Zr = Jr("bu"), Qr = Jr("u"), $r = Jr("bum"), ei = Jr("um"), ti = Jr("sp"), ni = Jr("rtg"), ri = Jr("rtc");
function ii(e, t = Q) {
	qr("ec", e, t);
}
var ai = /* @__PURE__ */ Symbol.for("v-ndc");
function oi(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Kt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ I(e), s = /* @__PURE__ */ qt(e), e = ot(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Zt(Xt(e[n])) : Xt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") if (process.env.NODE_ENV !== "production" && (!Number.isInteger(e) || e < 0)) z(`The v-for range expects a positive integer value but got ${e}.`), i = [];
	else {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	}
	else if (v(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
function si(e, t, n = {}, r, i) {
	if (H.ce || H.parent && Vr(H.parent) && H.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), J(), $a(G, null, [oo("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	process.env.NODE_ENV !== "production" && a && a.length > 1 && (z("SSR-optimized slot function detected in a non-SSR-optimized render function. You need to mark this component with $dynamic-slots in the parent template."), a = () => []), a && a._c && (a._d = !1), J();
	let o = a && ci(a(n)), s = n.key || o && o.key, c = $a(G, { key: (s && !_(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function ci(e) {
	return e.some((e) => !eo(e) || !(e.type === K || e.type === G && !ci(e.children))) ? e : null;
}
var li = (e) => e ? Oo(e) ? Bo(e) : li(e.parent) : null, ui = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Wt(e.props),
	$attrs: (e) => process.env.NODE_ENV === "production" ? e.attrs : /* @__PURE__ */ Wt(e.attrs),
	$slots: (e) => process.env.NODE_ENV === "production" ? e.slots : /* @__PURE__ */ Wt(e.slots),
	$refs: (e) => process.env.NODE_ENV === "production" ? e.refs : /* @__PURE__ */ Wt(e.refs),
	$parent: (e) => li(e.parent),
	$root: (e) => li(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => wi(e),
	$forceUpdate: (e) => e.f ||= () => {
		In(e.update);
	},
	$nextTick: (e) => e.n ||= Pn.bind(e.proxy),
	$watch: (e) => Or.bind(e)
}), di = (e) => e === "_" || e === "$", fi = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), pi = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (process.env.NODE_ENV !== "production" && n === "__isVue") return !0;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (fi(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else yi && (s[n] = 0);
		}
		let d = ui[n], f, p;
		if (d) return n === "$attrs" ? (F(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && Ui()) : process.env.NODE_ENV !== "production" && n === "$slots" && F(e, "get", n), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
		process.env.NODE_ENV !== "production" && H && (!g(n) || n.indexOf("__v") !== 0) && (a !== t && di(n[0]) && u(a, n) ? z(`Property ${JSON.stringify(n)} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`) : e === H && z(`Property ${JSON.stringify(n)} was accessed during render but is not defined on instance.`));
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return fi(a, n) ? (a[n] = r, !0) : process.env.NODE_ENV !== "production" && a.__isScriptSetup && u(a, n) ? (z(`Cannot mutate <script setup> binding "${n}" from Options API.`), !1) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) ? (process.env.NODE_ENV !== "production" && z(`Attempting to mutate prop "${n}". Props are readonly.`), !1) : n[0] === "$" && n.slice(1) in e ? (process.env.NODE_ENV !== "production" && z(`Attempting to mutate public property "${n}". Properties starting with $ are reserved and readonly.`), !1) : (process.env.NODE_ENV !== "production" && n in e.appContext.config.globalProperties ? Object.defineProperty(o, n, {
			enumerable: !0,
			configurable: !0,
			value: r
		}) : o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || fi(n, c) || u(o, c) || u(i, c) || u(ui, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
process.env.NODE_ENV !== "production" && (pi.ownKeys = (e) => (z("Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."), Reflect.ownKeys(e)));
function mi(e) {
	let t = {};
	return Object.defineProperty(t, "_", {
		configurable: !0,
		enumerable: !1,
		get: () => e
	}), Object.keys(ui).forEach((n) => {
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !1,
			get: () => ui[n](e),
			set: r
		});
	}), t;
}
function hi(e) {
	let { ctx: t, propsOptions: [n] } = e;
	n && Object.keys(n).forEach((n) => {
		Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => e.props[n],
			set: r
		});
	});
}
function gi(e) {
	let { ctx: t, setupState: n } = e;
	Object.keys(/* @__PURE__ */ L(n)).forEach((e) => {
		if (!n.__isScriptSetup) {
			if (di(e[0])) {
				z(`setup() return property ${JSON.stringify(e)} should not start with "$" or "_" which are reserved prefixes for Vue internals.`);
				return;
			}
			Object.defineProperty(t, e, {
				enumerable: !0,
				configurable: !0,
				get: () => n[e],
				set: r
			});
		}
	});
}
function _i(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function vi() {
	let e = /* @__PURE__ */ Object.create(null);
	return (t, n) => {
		e[n] ? z(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
	};
}
var yi = !0;
function bi(e) {
	let t = wi(e), n = e.proxy, i = e.ctx;
	yi = !1, t.beforeCreate && Si(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: b, deactivated: x, beforeDestroy: S, beforeUnmount: C, destroyed: w, unmounted: T, render: ee, renderTracked: te, renderTriggered: ne, errorCaptured: E, serverPrefetch: re, expose: D, inheritAttrs: ie, components: ae, directives: O, filters: oe } = t, se = process.env.NODE_ENV === "production" ? null : vi();
	if (process.env.NODE_ENV !== "production") {
		let [t] = e.propsOptions;
		if (t) for (let e in t) se("Props", e);
	}
	if (u && xi(u, i, se), s) for (let e in s) {
		let t = s[e];
		h(t) ? (process.env.NODE_ENV === "production" ? i[e] = t.bind(n) : Object.defineProperty(i, e, {
			value: t.bind(n),
			configurable: !0,
			enumerable: !0,
			writable: !0
		}), process.env.NODE_ENV !== "production" && se("Methods", e)) : process.env.NODE_ENV !== "production" && z(`Method "${e}" has type "${typeof t}" in the component definition. Did you reference the function correctly?`);
	}
	if (a) {
		process.env.NODE_ENV !== "production" && !h(a) && z("The data option must be a function. Plain object usage is no longer supported.");
		let t = a.call(n, n);
		if (process.env.NODE_ENV !== "production" && y(t) && z("data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."), !v(t)) process.env.NODE_ENV !== "production" && z("data() should return an object.");
		else if (e.data = /* @__PURE__ */ Vt(t), process.env.NODE_ENV !== "production") for (let e in t) se("Data", e), di(e[0]) || Object.defineProperty(i, e, {
			configurable: !0,
			enumerable: !0,
			get: () => t[e],
			set: r
		});
	}
	if (yi = !0, o) for (let e in o) {
		let t = o[e], a = h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r;
		process.env.NODE_ENV !== "production" && a === r && z(`Computed property "${e}" has no getter.`);
		let s = $({
			get: a,
			set: !h(t) && h(t.set) ? t.set.bind(n) : process.env.NODE_ENV === "production" ? r : () => {
				z(`Write operation failed: computed property "${e}" is readonly.`);
			}
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => s.value,
			set: (e) => s.value = e
		}), process.env.NODE_ENV !== "production" && se("Computed", e);
	}
	if (c) for (let e in c) Ci(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Sr(t, e[t]);
		});
	}
	f && Si(f, e, "c");
	function k(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(Yr, p), k(Xr, m), k(Zr, g), k(Qr, _), k(Ur, b), k(Wr, x), k(ii, E), k(ri, te), k(ni, ne), k($r, C), k(ei, T), k(ti, re), d(D)) if (D.length) {
		let t = e.exposed ||= {};
		D.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	ee && e.render === r && (e.render = ee), ie != null && (e.inheritAttrs = ie), ae && (e.components = ae), O && (e.directives = O), re && Fr(e);
}
function xi(e, t, n = r) {
	d(e) && (e = ki(e));
	for (let r in e) {
		let i = e[r], a;
		a = v(i) ? "default" in i ? Cr(i.from || r, i.default, !0) : Cr(i.from || r) : Cr(i), /* @__PURE__ */ R(a) ? Object.defineProperty(t, r, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		}) : t[r] = a, process.env.NODE_ENV !== "production" && n("Inject", r);
	}
}
function Si(e, t, n) {
	wn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ci(e, t, n, r) {
	let i = r.includes(".") ? kr(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) ? Er(i, n) : process.env.NODE_ENV !== "production" && z(`Invalid watch handler specified by key "${e}"`, n);
	} else if (h(e)) Er(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => Ci(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) ? Er(i, r, e) : process.env.NODE_ENV !== "production" && z(`Invalid watch handler specified by key "${e.handler}"`, r);
	}
	else process.env.NODE_ENV !== "production" && z(`Invalid watch option: "${r}"`, e);
}
function wi(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ti(c, e, o, !0)), Ti(c, t, o)), v(t) && a.set(t, c), c;
}
function Ti(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ti(e, a, n, !0), i && i.forEach((t) => Ti(e, t, n, !0));
	for (let i in t) if (r && i === "expose") process.env.NODE_ENV !== "production" && z("\"expose\" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.");
	else {
		let r = Ei[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Ei = {
	data: Di,
	props: ji,
	emits: ji,
	methods: Ai,
	computed: Ai,
	beforeCreate: U,
	created: U,
	beforeMount: U,
	mounted: U,
	beforeUpdate: U,
	updated: U,
	beforeDestroy: U,
	beforeUnmount: U,
	destroyed: U,
	unmounted: U,
	activated: U,
	deactivated: U,
	errorCaptured: U,
	serverPrefetch: U,
	components: Ai,
	directives: Ai,
	watch: Mi,
	provide: Di,
	inject: Oi
};
function Di(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Oi(e, t) {
	return Ai(ki(e), ki(t));
}
function ki(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function U(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ai(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ji(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), _i(e), _i(t ?? {})) : t;
}
function Mi(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = U(e[r], t[r]);
	return n;
}
function Ni() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Pi = 0;
function Fi(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (process.env.NODE_ENV !== "production" && z("root props passed to app.mount() must be an object."), r = null);
		let i = Ni(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Pi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: qo,
			get config() {
				return i.config;
			},
			set config(e) {
				process.env.NODE_ENV !== "production" && z("app.config cannot be replaced. Modify individual options instead.");
			},
			use(e, ...t) {
				return a.has(e) ? process.env.NODE_ENV !== "production" && z("Plugin has already been applied to target app.") : e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) ? (a.add(e), e(l, ...t)) : process.env.NODE_ENV !== "production" && z("A plugin must either be a function or an object with an \"install\" function."), l;
			},
			mixin(e) {
				return i.mixins.includes(e) ? process.env.NODE_ENV !== "production" && z("Mixin has already been applied to target app" + (e.name ? `: ${e.name}` : "")) : i.mixins.push(e), l;
			},
			component(e, t) {
				return process.env.NODE_ENV !== "production" && Do(e, i.config), t ? (process.env.NODE_ENV !== "production" && i.components[e] && z(`Component "${e}" has already been registered in target app.`), i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return process.env.NODE_ENV !== "production" && br(e), t ? (process.env.NODE_ENV !== "production" && i.directives[e] && z(`Directive "${e}" has already been registered in target app.`), i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (c) process.env.NODE_ENV !== "production" && z("App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`");
				else {
					process.env.NODE_ENV !== "production" && a.__vue_app__ && z("There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first.");
					let u = l._ceVNode || oo(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), process.env.NODE_ENV !== "production" && (i.reload = () => {
						let t = lo(u);
						t.el = null, e(t, a, s);
					}), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, process.env.NODE_ENV !== "production" && (l._instance = u.component, or(l, qo)), Bo(u.component);
				}
			},
			onUnmount(e) {
				process.env.NODE_ENV !== "production" && typeof e != "function" && z(`Expected function as first argument to app.onUnmount(), but got ${typeof e}`), o.push(e);
			},
			unmount() {
				c ? (wn(o, l._instance, 16), e(null, l._container), process.env.NODE_ENV !== "production" && (l._instance = null, sr(l)), delete l._container.__vue_app__) : process.env.NODE_ENV !== "production" && z("Cannot unmount an app that is not mounted.");
			},
			provide(e, t) {
				return process.env.NODE_ENV !== "production" && e in i.provides && (u(i.provides, e) ? z(`App already provides property with key "${String(e)}". It will be overwritten with the new value.`) : z(`App already provides property with key "${String(e)}" inherited from its parent element. It will be overwritten with the new value.`)), i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Ii;
				Ii = l;
				try {
					return e();
				} finally {
					Ii = t;
				}
			}
		};
		return l;
	};
}
var Ii = null, Li = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${D(t)}Modifiers`];
function Ri(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t;
	if (process.env.NODE_ENV !== "production") {
		let { emitsOptions: t, propsOptions: [i] } = e;
		if (t) if (!(n in t)) (!i || !(ae(E(n)) in i)) && z(`Component emitted event "${n}" but it is neither declared in the emits option nor as an "${ae(E(n))}" prop.`);
		else {
			let e = t[n];
			h(e) && (e(...r) || z(`Invalid event arguments: event validation failed for event "${n}".`));
		}
	}
	let a = r, o = n.startsWith("update:"), s = o && Li(i, n.slice(7));
	if (s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(k))), process.env.NODE_ENV !== "production" && gr(e, n, a), process.env.NODE_ENV !== "production") {
		let t = n.toLowerCase();
		t !== n && i[ae(t)] && z(`Event "${t}" is emitted in component ${Wo(e, e.type)} but the handler is registered for "${n}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${D(n)}" instead of "${n}".`);
	}
	let c, l = i[c = ae(n)] || i[c = ae(E(n))];
	!l && o && (l = i[c = ae(D(n))]), l && wn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, wn(u, e, 6, a);
	}
}
var zi = /* @__PURE__ */ new WeakMap();
function Bi(e, t, n = !1) {
	let r = n ? zi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Bi(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Vi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, D(t)) || u(e, t));
}
var Hi = !1;
function Ui() {
	Hi = !0;
}
function Wi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [s], slots: c, attrs: l, emit: u, render: d, renderCache: f, props: p, data: m, setupState: h, ctx: g, inheritAttrs: _ } = e, v = vr(e), y, b;
	process.env.NODE_ENV !== "production" && (Hi = !1);
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = process.env.NODE_ENV !== "production" && h.__isScriptSetup ? new Proxy(e, { get(e, t, n) {
				return z(`Property '${String(t)}' was accessed via 'this'. Avoid using 'this' in templates.`), Reflect.get(e, t, n);
			} }) : e;
			y = po(d.call(t, e, f, process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Wt(p), h, m, g)), b = l;
		} else {
			let e = t;
			process.env.NODE_ENV !== "production" && l === p && Ui(), y = po(e.length > 1 ? e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Wt(p), process.env.NODE_ENV === "production" ? {
				attrs: l,
				slots: c,
				emit: u
			} : {
				get attrs() {
					return Ui(), /* @__PURE__ */ Wt(l);
				},
				slots: c,
				emit: u
			}) : e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Wt(p), null)), b = t.props ? l : qi(l);
		}
	} catch (t) {
		Ja.length = 0, Tn(t, e, 1), y = oo(K);
	}
	let x = y, S;
	if (process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && ([x, S] = Gi(y)), b && _ !== !1) {
		let e = Object.keys(b), { shapeFlag: t } = x;
		if (e.length) {
			if (t & 7) s && e.some(o) && (b = Ji(b, s)), x = lo(x, b, !1, !0);
			else if (process.env.NODE_ENV !== "production" && !Hi && x.type !== K) {
				let e = Object.keys(l), t = [], n = [];
				for (let r = 0, i = e.length; r < i; r++) {
					let i = e[r];
					a(i) ? o(i) || t.push(i[2].toLowerCase() + i.slice(3)) : n.push(i);
				}
				n.length && z(`Extraneous non-props attributes (${n.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`), t.length && z(`Extraneous non-emits event listeners (${t.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`);
			}
		}
	}
	return n.dirs && (process.env.NODE_ENV !== "production" && !Yi(x) && z("Runtime directive used on component with non-element root node. The directives will not function as intended."), x = lo(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition && (process.env.NODE_ENV !== "production" && !Yi(x) && z("Component inside <Transition> renders non-element root node that cannot be animated."), Nr(x, n.transition)), process.env.NODE_ENV !== "production" && S ? S(x) : y = x, vr(v), y;
}
var Gi = (e) => {
	let t = e.children, n = e.dynamicChildren, r = Ki(t, !1);
	if (!r) return [e, void 0];
	if (process.env.NODE_ENV !== "production" && r.patchFlag > 0 && r.patchFlag & 2048) return Gi(r);
	let i = t.indexOf(r), a = n ? n.indexOf(r) : -1;
	return [po(r), (r) => {
		t[i] = r, n && (a > -1 ? n[a] = r : r.patchFlag > 0 && (e.dynamicChildren = [...n, r]));
	}];
};
function Ki(e, t = !0) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (eo(i)) {
			if (i.type !== K || i.children === "v-if") {
				if (n) return;
				if (n = i, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048) return Ki(n.children);
			}
		} else return;
	}
	return n;
}
var qi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Ji = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
}, Yi = (e) => e.shapeFlag & 7 || e.type === K;
function Xi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (process.env.NODE_ENV !== "production" && (i || s) && V || t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Zi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Qi(o, r, n) && !Vi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Zi(r, o, l) : !!o;
	return !1;
}
function Zi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Qi(t, e, a) && !Vi(n, a)) return !0;
	}
	return !1;
}
function Qi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ee(r, i) : r !== i;
}
function $i({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ea = {}, ta = () => Object.create(ea), na = (e) => Object.getPrototypeOf(e) === ea;
function ra(e, t, n, r = !1) {
	let i = {}, a = ta();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), oa(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	process.env.NODE_ENV !== "production" && fa(t || {}, i, e), n ? e.props = r ? i : /* @__PURE__ */ Ht(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function ia(e) {
	for (; e;) {
		if (e.type.__hmrId) return !0;
		e = e.parent;
	}
}
function aa(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if (!(process.env.NODE_ENV !== "production" && ia(e)) && (r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Vi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = E(o);
					i[t] = sa(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		oa(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = D(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = sa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && it(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && fa(t || {}, i, e);
}
function oa(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Vi(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ L(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = sa(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function sa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = wo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === D(n)) && (r = !0));
	}
	return r;
}
var ca = /* @__PURE__ */ new WeakMap();
function la(e, r, i = !1) {
	let a = i ? ca : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = la(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		process.env.NODE_ENV !== "production" && !g(c[e]) && z("props must be strings when using array syntax.", c[e]);
		let n = E(c[e]);
		ua(n) && (l[n] = t);
	}
	else if (c) {
		process.env.NODE_ENV !== "production" && !v(c) && z("invalid props options", c);
		for (let e in c) {
			let t = E(e);
			if (ua(t)) {
				let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
				if (d(i)) for (let e = 0; e < i.length; ++e) {
					let t = i[e], n = h(t) && t.name;
					if (n === "Boolean") {
						a = !0;
						break;
					} else n === "String" && (o = !1);
				}
				else a = h(i) && i.name === "Boolean";
				r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
			}
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function ua(e) {
	return e[0] !== "$" && !T(e) ? !0 : (process.env.NODE_ENV !== "production" && z(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function da(e) {
	return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function fa(e, t, n) {
	let r = /* @__PURE__ */ L(t), i = n.propsOptions[0], a = Object.keys(e).map((e) => E(e));
	for (let e in i) {
		let t = i[e];
		t != null && pa(e, r[e], t, process.env.NODE_ENV === "production" ? r : /* @__PURE__ */ Wt(r), !a.includes(e));
	}
}
function pa(e, t, n, r, i) {
	let { type: a, required: o, validator: s, skipCheck: c } = n;
	if (o && i) {
		z("Missing required prop: \"" + e + "\"");
		return;
	}
	if (!(t == null && !o)) {
		if (a != null && a !== !0 && !c) {
			let n = !1, r = d(a) ? a : [a], i = [];
			for (let e = 0; e < r.length && !n; e++) {
				let { valid: a, expectedType: o } = ha(t, r[e]);
				i.push(o || ""), n = a;
			}
			if (!n) {
				z(ga(e, t, i));
				return;
			}
		}
		s && !s(t, r) && z("Invalid prop: custom validator check failed for prop \"" + e + "\".");
	}
}
var ma = /* @__PURE__ */ e("String,Number,Boolean,Function,Symbol,BigInt");
function ha(e, t) {
	let n, r = da(t);
	if (r === "null") n = e === null;
	else if (ma(r)) {
		let i = typeof e;
		n = i === r.toLowerCase(), !n && i === "object" && (n = e instanceof t);
	} else n = r === "Object" ? v(e) : r === "Array" ? d(e) : e instanceof t;
	return {
		valid: n,
		expectedType: r
	};
}
function ga(e, t, n) {
	if (n.length === 0) return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
	let r = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(ie).join(" | ")}`, i = n[0], a = S(t), o = _a(t, i), s = _a(t, a);
	return n.length === 1 && va(i) && ya(i, a) && (r += ` with value ${o}`), r += `, got ${a} `, va(a) && (r += `with value ${s}.`), r;
}
function _a(e, t) {
	return _(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function va(e) {
	return [
		"string",
		"number",
		"boolean"
	].some((t) => e.toLowerCase() === t);
}
function ya(...e) {
	return e.every((e) => {
		let t = e.toLowerCase();
		return t !== "boolean" && t !== "symbol";
	});
}
var ba = (e) => e === "_" || e === "_ctx" || e === "$stable", xa = (e) => d(e) ? e.map(po) : [po(e)], Sa = (e, t, n) => {
	if (t._n) return t;
	let r = yr((...r) => (process.env.NODE_ENV !== "production" && Q && !(n === null && H) && !(n && n.root !== Q.root) && z(`Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`), xa(t(...r))), n);
	return r._c = !1, r;
}, Ca = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ba(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Sa(n, i, r);
		else if (i != null) {
			process.env.NODE_ENV !== "production" && z(`Non-function value encountered for slot "${n}". Prefer function slots for better performance.`);
			let e = xa(i);
			t[n] = () => e;
		}
	}
}, wa = (e, t) => {
	process.env.NODE_ENV !== "production" && !Hr(e.vnode) && z("Non-function value encountered for default slot. Prefer function slots for better performance.");
	let n = xa(t);
	e.slots.default = () => n;
}, Ta = (e, t, n) => {
	for (let r in t) (n || !ba(r)) && (e[r] = t[r]);
}, Ea = (e, t, n) => {
	let r = e.slots = ta();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ta(r, t, n), n && se(r, "_", e, !0)) : Ca(t, r);
	} else t && wa(e, t);
}, Da = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let t = n._;
		t ? process.env.NODE_ENV !== "production" && V ? (Ta(a, n, r), it(e, "set", "$slots")) : r && t === 1 ? o = !1 : Ta(a, n, r) : (o = !n.$stable, Ca(n, a)), s = n;
	} else n && (wa(e, n), s = { default: 1 });
	if (o) for (let e in a) !ba(e) && s[e] == null && delete a[e];
}, Oa, ka;
function Aa(e, t) {
	e.appContext.config.performance && Ma() && ka.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && pr(e, t, Ma() ? ka.now() : Date.now());
}
function ja(e, t) {
	if (e.appContext.config.performance && Ma()) {
		let n = `vue-${t}-${e.uid}`, r = n + ":end", i = `<${Wo(e, e.type)}> ${t}`;
		ka.mark(r), ka.measure(i, n, r), ka.clearMeasures(i), ka.clearMarks(n), ka.clearMarks(r);
	}
	process.env.NODE_ENV !== "production" && mr(e, t, Ma() ? ka.now() : Date.now());
}
function Ma() {
	return Oa === void 0 && (typeof window < "u" && window.performance ? (Oa = !0, ka = window.performance) : Oa = !1), Oa;
}
function Na() {
	let e = [];
	if (process.env.NODE_ENV !== "production" && e.length) {
		let t = e.length > 1;
		console.warn(`Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`);
	}
}
var W = Ga;
function Pa(e) {
	return Fa(e);
}
function Fa(e, i) {
	Na();
	let a = le();
	a.__VUE__ = !0, process.env.NODE_ENV !== "production" && ar(a.__VUE_DEVTOOLS_GLOBAL_HOOK__, a);
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = process.env.NODE_ENV !== "production" && V ? !1 : !!t.dynamicChildren) => {
		if (e === t) return;
		e && !to(e, t) && (r = xe(e), ge(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Ka:
				y(e, t, n, r);
				break;
			case K:
				b(e, t, n, r);
				break;
			case qa:
				e == null ? x(t, n, r, o) : process.env.NODE_ENV !== "production" && S(e, t, n, o);
				break;
			case G:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? O(e, t, n, r, i, a, o, s, c) : d & 64 || d & 128 ? l.process(e, t, n, r, i, a, o, s, c, we) : process.env.NODE_ENV !== "production" && z("Invalid VNode type:", l, `(${typeof l})`);
		}
		u != null && i ? zr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && zr(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = (e, t, n, r) => {
		if (t.children !== e.children) {
			let i = h(e.anchor);
			w(e), [t.el, t.anchor] = _(t.children, n, i, r);
		} else t.el = e.el, t.anchor = e.anchor;
	}, C = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, w = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && E(e.children, d, null, r, i, Ia(e, a), s, u), _ && xr(e, null, r, "created"), ne(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && _o(f, r, e);
		}
		process.env.NODE_ENV !== "production" && (se(d, "__vnode", e, !0), se(d, "__vueParentComponent", r, !0)), _ && xr(e, null, r, "beforeMount");
		let v = Ra(i, g);
		if (v && g.beforeEnter(d), o(d, t, n), (f = m && m.onVnodeMounted) || v || _) {
			let t = process.env.NODE_ENV !== "production" && V;
			W(() => {
				let n;
				process.env.NODE_ENV !== "production" && (n = Wn(t));
				try {
					f && _o(f, r, e), v && g.enter(d), _ && xr(e, null, r, "mounted");
				} finally {
					process.env.NODE_ENV !== "production" && Wn(n);
				}
			}, i);
		}
	}, ne = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (process.env.NODE_ENV !== "production" && n.patchFlag > 0 && n.patchFlag & 2048 && (n = Ki(n.children) || n), t === n || Wa(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, E = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? mo(e[l]) : po(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el;
		process.env.NODE_ENV !== "production" && (l.__vnode = n);
		let { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && La(r, !1), (g = h.onVnodeBeforeUpdate) && _o(g, r, n, e), f && xr(n, e, r, "beforeUpdate"), r && La(r, !0), (process.env.NODE_ENV !== "production" && V || d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length)) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? (D(e.dynamicChildren, d, l, r, i, Ia(n, a), o), process.env.NODE_ENV !== "production" && za(e, n)) : s || fe(e, n, l, null, r, i, Ia(n, a), o, !1), u > 0) {
			if (u & 16) ie(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ie(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && W(() => {
			g && _o(g, r, n, e), f && xr(n, e, r, "updated");
		}, i);
	}, D = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === G || !to(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, ie = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ae = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		process.env.NODE_ENV !== "production" && (V || p & 2048) && (p = 0, l = !1, m = null), h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), E(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (D(e.dynamicChildren, m, n, i, a, s, c), process.env.NODE_ENV === "production" ? (t.key != null || i && t === i.subTree) && za(e, t, !0) : za(e, t)) : fe(e, t, n, f, i, a, s, c, l);
	}, O = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : k(t, n, r, i, a, o, c) : ce(e, t, c);
	}, k = (e, t, n, r, i, a, o) => {
		let s = e.component = bo(e, r, i);
		if (process.env.NODE_ENV !== "production" && s.type.__hmrId && qn(s), process.env.NODE_ENV !== "production" && (mn(e), Aa(s, "mount")), Hr(e) && (s.ctx.renderer = we), process.env.NODE_ENV !== "production" && Aa(s, "init"), Ao(s, !1, o), process.env.NODE_ENV !== "production" && ja(s, "init"), process.env.NODE_ENV !== "production" && V && (e.el = null), s.asyncDep) {
			if (i && i.registerDep(s, ue, o), !e.el) {
				let r = s.subTree = oo(K);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
		process.env.NODE_ENV !== "production" && (hn(), ja(s, "mount"));
	}, ce = (e, t, n) => {
		let r = t.component = e.component;
		if (Xi(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			process.env.NODE_ENV !== "production" && mn(t), de(r, t, n), process.env.NODE_ENV !== "production" && hn();
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, ue = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Va(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							W(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				process.env.NODE_ENV !== "production" && mn(t || e.vnode), La(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && oe(n), (d = t.props && t.props.onVnodeBeforeUpdate) && _o(d, s, t, c), La(e, !0), process.env.NODE_ENV !== "production" && Aa(e, "render");
				let f = Wi(e);
				process.env.NODE_ENV !== "production" && ja(e, "render");
				let p = e.subTree;
				e.subTree = f, process.env.NODE_ENV !== "production" && Aa(e, "patch"), v(p, f, m(p.el), xe(p), e, i, a), process.env.NODE_ENV !== "production" && ja(e, "patch"), t.el = f.el, u === null && $i(e, f.el), r && W(r, i), (d = t.props && t.props.onVnodeUpdated) && W(() => _o(d, s, t, c), i), process.env.NODE_ENV !== "production" && lr(e), process.env.NODE_ENV !== "production" && hn();
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Vr(t);
				if (La(e, !1), l && oe(l), !m && (o = c && c.onVnodeBeforeMount) && _o(o, d, t), La(e, !0), s && Ee) {
					let t = () => {
						process.env.NODE_ENV !== "production" && Aa(e, "render"), e.subTree = Wi(e), process.env.NODE_ENV !== "production" && ja(e, "render"), process.env.NODE_ENV !== "production" && Aa(e, "hydrate"), Ee(s, e.subTree, e, i, null), process.env.NODE_ENV !== "production" && ja(e, "hydrate");
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0), process.env.NODE_ENV !== "production" && Aa(e, "render");
					let o = e.subTree = Wi(e);
					process.env.NODE_ENV !== "production" && ja(e, "render"), process.env.NODE_ENV !== "production" && Aa(e, "patch"), v(null, o, n, r, e, i, a), process.env.NODE_ENV !== "production" && ja(e, "patch"), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => _o(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Vr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, process.env.NODE_ENV !== "production" && cr(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Pe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => In(u), La(e, !0), process.env.NODE_ENV !== "production" && (c.onTrack = e.rtc ? (t) => oe(e.rtc, t) : void 0, c.onTrigger = e.rtg ? (t) => oe(e.rtg, t) : void 0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, aa(e, t.props, r, n), Da(e, t.children, n), N(), zn(e), P();
	}, fe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && be(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? me(l, d, n, r, i, a, o, s, c) : be(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && E(d, n, r, i, a, o, s, c));
	}, pe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? mo(t[p]) : po(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? be(e, a, o, !0, !1, f) : E(t, r, i, a, o, s, c, l, f);
	}, me = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? mo(t[u]) : po(t[u]);
			if (to(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? mo(t[p]) : po(t[p]);
			if (to(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? mo(t[u]) : po(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ge(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? mo(t[u]) : po(t[u]);
				e.key != null && (process.env.NODE_ENV !== "production" && g.has(e.key) && z("Duplicate keys found during update:", JSON.stringify(e.key), "Make sure keys are unique."), g.set(e.key, u));
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ge(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && to(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ge(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Ba(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ua(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? he(n, r, p, 2) : _--);
			}
		}
	}, he = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			he(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, we);
			return;
		}
		if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === qa) {
			C(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.persisted && !a[Mr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i));
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				let e = a._isLeaving || !!a[Mr];
				a._isLeaving && a[Mr](!0), l.persisted && !e ? u() : r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, ge = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (N(), zr(s, null, n, e, !0), P()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Vr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && _o(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && xr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && be(c, t, n), r && _e(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && _o(_, t, e), h && xr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, _e = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === G) {
			process.env.NODE_ENV !== "production" && e.patchFlag > 0 && e.patchFlag & 2048 && i && !i.persisted ? e.children.forEach((e) => {
				e.type === K ? s(e.el) : _e(e);
			}) : ve(n, r);
			return;
		}
		if (t === qa) {
			w(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, ve = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ye = (e, t, n) => {
		process.env.NODE_ENV !== "production" && e.type.__hmrId && Jn(e);
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ha(c), Ha(l), r && oe(r), i.stop(), a && (a.flags |= 8, ge(o, e, t, n)), s && W(s, t), W(() => {
			e.isUnmounted = !0;
		}, t), process.env.NODE_ENV !== "production" && dr(e);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ge(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Ar];
		return n ? h(n) : t;
	}, Se = !1, Ce = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ge(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, Se ||= (Se = !0, zn(r), Bn(), !1);
	}, we = {
		p: v,
		um: ge,
		m: he,
		r: _e,
		mt: k,
		mc: E,
		pc: fe,
		pbc: D,
		n: xe,
		o: e
	}, Te, Ee;
	return i && ([Te, Ee] = i(we)), {
		render: Ce,
		hydrate: Te,
		createApp: Fi(Ce, Te)
	};
}
function Ia({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function La({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ra(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function za(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = mo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && za(t, a)), a.type === Ka && (a.patchFlag === -1 && (a = i[e] = mo(a)), a.el = t.el), a.type === K && !a.el && (a.el = t.el), process.env.NODE_ENV !== "production" && a.el && (a.el.__vnode = a);
	}
}
function Ba(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Va(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Va(t);
}
function Ha(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ua(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ua(t.subTree) : null;
}
var Wa = (e) => e.__isSuspense;
function Ga(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Rn(e);
}
var G = /* @__PURE__ */ Symbol.for("v-fgt"), Ka = /* @__PURE__ */ Symbol.for("v-txt"), K = /* @__PURE__ */ Symbol.for("v-cmt"), qa = /* @__PURE__ */ Symbol.for("v-stc"), Ja = [], q = null;
function J(e = !1) {
	Ja.push(q = e ? null : []);
}
function Ya() {
	Ja.pop(), q = Ja[Ja.length - 1] || null;
}
var Xa = 1;
function Za(e, t = !1) {
	Xa += e, e < 0 && q && t && (q.hasOnce = !0);
}
function Qa(e) {
	return e.dynamicChildren = Xa > 0 ? q || n : null, Ya(), Xa > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return Qa(X(e, t, n, r, i, a, !0));
}
function $a(e, t, n, r, i) {
	return Qa(oo(e, t, n, r, i, !0));
}
function eo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function to(e, t) {
	if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
		let n = Gn.get(t.type);
		if (n && n.has(e.component)) return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
	}
	return e.type === t.type && e.key === t.key;
}
var no, ro = (...e) => so(...no ? no(e, H) : e), io = ({ key: e }) => e ?? null, ao = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ R(e) || h(e) ? {
	i: H,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && io(t),
		ref: t && ao(t),
		scopeId: _r,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: H
	};
	return s ? (ho(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && z("VNode created with invalid key (NaN). VNode type:", c.type), Xa > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var oo = process.env.NODE_ENV === "production" ? so : ro;
function so(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === ai) && (process.env.NODE_ENV !== "production" && !e && z(`Invalid vnode type when creating vnode: ${e}.`), e = K), eo(e)) {
		let r = lo(e, t, !0);
		return n && ho(r, n), Xa > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (Go(e) && (e = e.__vccOpts), t) {
		t = co(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = he(e)), v(n) && (/* @__PURE__ */ Jt(n) && !d(n) && (n = s({}, n)), t.style = ue(n));
	}
	let o = g(e) ? 1 : Wa(e) ? 128 : jr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return process.env.NODE_ENV !== "production" && o & 4 && /* @__PURE__ */ Jt(e) && (e = /* @__PURE__ */ L(e), z("Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.", "\nComponent that was made reactive: ", e)), X(e, t, n, r, i, o, a, !0);
}
function co(e) {
	return e ? /* @__PURE__ */ Jt(e) || na(e) ? s({}, e) : e : null;
}
function lo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? go(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && io(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(ao(t)) : [a, ao(t)] : ao(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: process.env.NODE_ENV !== "production" && o === -1 && d(s) ? s.map(uo) : s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && lo(e.ssContent),
		ssFallback: e.ssFallback && lo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Nr(u, c.clone(u)), u;
}
function uo(e) {
	let t = lo(e);
	return d(e.children) && (t.children = e.children.map(uo)), t;
}
function fo(e = " ", t = 0) {
	return oo(Ka, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (J(), $a(K, null, e)) : oo(K, null, e);
}
function po(e) {
	return e == null || typeof e == "boolean" ? oo(K) : d(e) ? oo(G, null, e.slice()) : eo(e) ? mo(e) : oo(Ka, null, String(e));
}
function mo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : lo(e);
}
function ho(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), ho(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !na(t) ? t._ctx = H : r === 3 && H && (H.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else if (h(t)) {
		if (r & 65) {
			ho(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: H
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [fo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function go(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = he([t.class, r.class]));
		else if (e === "style") t.style = ue([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function _o(e, t, n, r = null) {
	wn(e, t, 7, [n, r]);
}
var vo = Ni(), yo = 0;
function bo(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || vo, o = {
		uid: yo++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new je(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: la(i, a),
		emitsOptions: Bi(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return process.env.NODE_ENV === "production" ? o.ctx = { _: o } : o.ctx = mi(o), o.root = n ? n.root : o, o.emit = Ri.bind(null, o), e.ce && e.ce(o), o;
}
var Q = null, xo = () => Q || H, So, Co;
{
	let e = le(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	So = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Co = t("__VUE_SSR_SETTERS__", (e) => ko = e);
}
var wo = (e) => {
	let t = Q;
	return So(e), e.scope.on(), () => {
		e.scope.off(), So(t);
	};
}, To = () => {
	Q && Q.scope.off(), So(null);
}, Eo = /* @__PURE__ */ e("slot,component");
function Do(e, { isNativeTag: t }) {
	(Eo(e) || t(e)) && z("Do not use built-in or reserved HTML elements as component id: " + e);
}
function Oo(e) {
	return e.vnode.shapeFlag & 4;
}
var ko = !1;
function Ao(e, t = !1, n = !1) {
	t && Co(t);
	let { props: r, children: i } = e.vnode, a = Oo(e);
	ra(e, r, a, t), Ea(e, i, n || t);
	let o = a ? jo(e, t) : void 0;
	return t && Co(!1), o;
}
function jo(e, t) {
	let n = e.type;
	if (process.env.NODE_ENV !== "production") {
		if (n.name && Do(n.name, e.appContext.config), n.components) {
			let t = Object.keys(n.components);
			for (let n = 0; n < t.length; n++) Do(t[n], e.appContext.config);
		}
		if (n.directives) {
			let e = Object.keys(n.directives);
			for (let t = 0; t < e.length; t++) br(e[t]);
		}
		n.compilerOptions && Fo() && z("\"compilerOptions\" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.");
	}
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, pi), process.env.NODE_ENV !== "production" && hi(e);
	let { setup: r } = n;
	if (r) {
		N();
		let i = e.setupContext = r.length > 1 ? zo(e) : null, a = wo(e), o = Cn(r, e, 0, [process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Wt(e.props), i]), s = y(o);
		if (P(), a(), (s || e.sp) && !Vr(e) && Fr(e), s) {
			if (o.then(To, To), t) return o.then((n) => {
				Mo(e, n, t);
			}).catch((t) => {
				Tn(t, e, 0);
			});
			e.asyncDep = o, process.env.NODE_ENV !== "production" && !e.suspense && z(`Component <${Wo(e, n)}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`);
		} else Mo(e, o, t);
	} else Io(e, t);
}
function Mo(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) ? (process.env.NODE_ENV !== "production" && eo(t) && z("setup() should not return VNodes directly - return a render function instead."), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = rn(t), process.env.NODE_ENV !== "production" && gi(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && z(`setup() should return an object. Received: ${t === null ? "null" : typeof t}`), Io(e, n);
}
var No, Po, Fo = () => !No;
function Io(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && No && !i.render) {
			let t = i.template || wi(e).template;
			if (t) {
				process.env.NODE_ENV !== "production" && Aa(e, "compile");
				let { isCustomElement: n, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: o } = i;
				i.render = No(t, s(s({
					isCustomElement: n,
					delimiters: a
				}, r), o)), process.env.NODE_ENV !== "production" && ja(e, "compile");
			}
		}
		e.render = i.render || r, Po && Po(e);
	}
	{
		let t = wo(e);
		N();
		try {
			bi(e);
		} finally {
			P(), t();
		}
	}
	process.env.NODE_ENV !== "production" && !i.render && e.render === r && !t && (!No && i.template ? z("Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias \"vue\" to \"vue/dist/vue.esm-bundler.js\".") : z("Component is missing template or render function: ", i));
}
var Lo = process.env.NODE_ENV === "production" ? { get(e, t) {
	return F(e, "get", ""), e[t];
} } : {
	get(e, t) {
		return Ui(), F(e, "get", ""), e[t];
	},
	set() {
		return z("setupContext.attrs is readonly."), !1;
	},
	deleteProperty() {
		return z("setupContext.attrs is readonly."), !1;
	}
};
function Ro(e) {
	return new Proxy(e.slots, { get(t, n) {
		return F(e, "get", "$slots"), t[n];
	} });
}
function zo(e) {
	let t = (t) => {
		if (process.env.NODE_ENV !== "production" && (e.exposed && z("expose() should be called only once per setup()."), t != null)) {
			let e = typeof t;
			e === "object" && (d(t) ? e = "array" : /* @__PURE__ */ R(t) && (e = "ref")), e !== "object" && z(`expose() should be passed a plain object, received ${e}.`);
		}
		e.exposed = t || {};
	};
	if (process.env.NODE_ENV !== "production") {
		let n, r;
		return Object.freeze({
			get attrs() {
				return n ||= new Proxy(e.attrs, Lo);
			},
			get slots() {
				return r ||= Ro(e);
			},
			get emit() {
				return (t, ...n) => e.emit(t, ...n);
			},
			expose: t
		});
	} else return {
		attrs: new Proxy(e.attrs, Lo),
		slots: e.slots,
		emit: e.emit,
		expose: t
	};
}
function Bo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(rn(Yt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ui) return ui[n](e);
		},
		has(e, t) {
			return t in e || t in ui;
		}
	}) : e.proxy;
}
var Vo = /(?:^|[-_])\w/g, Ho = (e) => e.replace(Vo, (e) => e.toUpperCase()).replace(/[-_]/g, "");
function Uo(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Wo(e, t, n = !1) {
	let r = Uo(t);
	if (!r && t.__file) {
		let e = t.__file.match(/([^/\\]+)\.\w+$/);
		e && (r = e[1]);
	}
	if (!r && e) {
		let n = (e) => {
			for (let n in e) if (e[n] === t) return n;
		};
		r = n(e.components) || e.parent && n(e.parent.type.components) || n(e.appContext.components);
	}
	return r ? Ho(r) : n ? "App" : "Anonymous";
}
function Go(e) {
	return h(e) && "__vccOpts" in e;
}
var $ = (e, t) => {
	let n = /* @__PURE__ */ on(e, t, ko);
	if (process.env.NODE_ENV !== "production") {
		let e = xo();
		e && e.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
	}
	return n;
};
function Ko() {
	if (process.env.NODE_ENV === "production" || typeof window > "u") return;
	let e = { style: "color:#3ba776" }, n = { style: "color:#1677ff" }, r = { style: "color:#f5222d" }, i = { style: "color:#eb2f96" }, a = {
		__vue_custom_formatter: !0,
		header(t) {
			if (!v(t)) return null;
			if (t.__isVue) return [
				"div",
				e,
				"VueInstance"
			];
			if (/* @__PURE__ */ R(t)) {
				N();
				let n = t.value;
				return P(), [
					"div",
					{},
					[
						"span",
						e,
						p(t)
					],
					"<",
					l(n),
					">"
				];
			} else if (/* @__PURE__ */ Kt(t)) return [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ I(t) ? "ShallowReactive" : "Reactive"
				],
				"<",
				l(t),
				`>${/* @__PURE__ */ qt(t) ? " (readonly)" : ""}`
			];
			else if (/* @__PURE__ */ qt(t)) return [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ I(t) ? "ShallowReadonly" : "Readonly"
				],
				"<",
				l(t),
				">"
			];
			return null;
		},
		hasBody(e) {
			return e && e.__isVue;
		},
		body(e) {
			if (e && e.__isVue) return [
				"div",
				{},
				...o(e.$)
			];
		}
	};
	function o(e) {
		let n = [];
		e.type.props && e.props && n.push(c("props", /* @__PURE__ */ L(e.props))), e.setupState !== t && n.push(c("setup", e.setupState)), e.data !== t && n.push(c("data", /* @__PURE__ */ L(e.data)));
		let r = u(e, "computed");
		r && n.push(c("computed", r));
		let a = u(e, "inject");
		return a && n.push(c("injected", a)), n.push([
			"div",
			{},
			[
				"span",
				{ style: i.style + ";opacity:0.66" },
				"$ (internal): "
			],
			["object", { object: e }]
		]), n;
	}
	function c(e, t) {
		return t = s({}, t), Object.keys(t).length ? [
			"div",
			{ style: "line-height:1.25em;margin-bottom:0.6em" },
			[
				"div",
				{ style: "color:#476582" },
				e
			],
			[
				"div",
				{ style: "padding-left:1.25em" },
				...Object.keys(t).map((e) => [
					"div",
					{},
					[
						"span",
						i,
						e + ": "
					],
					l(t[e], !1)
				])
			]
		] : ["span", {}];
	}
	function l(e, t = !0) {
		return typeof e == "number" ? [
			"span",
			n,
			e
		] : typeof e == "string" ? [
			"span",
			r,
			JSON.stringify(e)
		] : typeof e == "boolean" ? [
			"span",
			i,
			e
		] : v(e) ? ["object", { object: t ? /* @__PURE__ */ L(e) : e }] : [
			"span",
			r,
			String(e)
		];
	}
	function u(e, t) {
		let n = e.type;
		if (h(n)) return;
		let r = {};
		for (let i in e.ctx) f(n, i, t) && (r[i] = e.ctx[i]);
		return r;
	}
	function f(e, t, n) {
		let r = e[n];
		if (d(r) && r.includes(t) || v(r) && t in r || e.extends && f(e.extends, t, n) || e.mixins && e.mixins.some((e) => f(e, t, n))) return !0;
	}
	function p(e) {
		return /* @__PURE__ */ I(e) ? "ShallowRef" : e.effect ? "ComputedRef" : "Ref";
	}
	window.devtoolsFormatters ? window.devtoolsFormatters.push(a) : window.devtoolsFormatters = [a];
}
var qo = "3.5.39", Jo = process.env.NODE_ENV === "production" ? r : z;
process.env.NODE_ENV, process.env.NODE_ENV;
//#endregion
//#region node_modules/.pnpm/@vue+runtime-dom@3.5.39/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var Yo = void 0, Xo = typeof window < "u" && window.trustedTypes;
if (Xo) try {
	Yo = /* @__PURE__ */ Xo.createPolicy("vue", { createHTML: (e) => e });
} catch (e) {
	process.env.NODE_ENV !== "production" && Jo(`Error creating trusted types policy: ${e}`);
}
var Zo = Yo ? (e) => Yo.createHTML(e) : (e) => e, Qo = "http://www.w3.org/2000/svg", $o = "http://www.w3.org/1998/Math/MathML", es = typeof document < "u" ? document : null, ts = es && /* @__PURE__ */ es.createElement("template"), ns = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? es.createElementNS(Qo, e) : t === "mathml" ? es.createElementNS($o, e) : n ? es.createElement(e, { is: n }) : es.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => es.createTextNode(e),
	createComment: (e) => es.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => es.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			ts.innerHTML = Zo(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ts.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, rs = /* @__PURE__ */ Symbol("_vtc");
function is(e, t, n) {
	let r = e[rs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var as = /* @__PURE__ */ Symbol("_vod"), os = /* @__PURE__ */ Symbol("_vsh"), ss = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "CSS_VAR_TEXT"), cs = /(?:^|;)\s*display\s*:/;
function ls(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? fs(r, t, "");
		}
		else for (let e in t) n[e] ?? fs(r, e, "");
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? fs(r, i, "") : gs(e, i, !g(t) && t ? t[i] : void 0, o) || fs(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ss];
			e && (n += ";" + e), r.cssText = n, a = cs.test(n);
		}
	} else t && e.removeAttribute("style");
	as in e && (e[as] = a ? r.display : "", e[os] && (r.display = "none"));
}
var us = /[^\\];\s*$/, ds = /\s*!important$/;
function fs(e, t, n) {
	if (d(n)) n.forEach((n) => fs(e, t, n));
	else if (n ??= "", process.env.NODE_ENV !== "production" && us.test(n) && Jo(`Unexpected semicolon at the end of '${t}' style value: '${n}'`), t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = hs(e, t);
		ds.test(n) ? e.setProperty(D(r), n.replace(ds, ""), "important") : e[r] = n;
	}
}
var ps = [
	"Webkit",
	"Moz",
	"ms"
], ms = {};
function hs(e, t) {
	let n = ms[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return ms[t] = r;
	r = ie(r);
	for (let n = 0; n < ps.length; n++) {
		let i = ps[n] + r;
		if (i in e) return ms[t] = i;
	}
	return t;
}
function gs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var _s = "http://www.w3.org/1999/xlink";
function vs(e, t, n, r, i, a = Ce(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_s, t.slice(6, t.length)) : e.setAttributeNS(_s, t, n) : n == null || a && !we(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function ys(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Zo(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = we(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch (e) {
		process.env.NODE_ENV !== "production" && !o && Jo(`Failed setting prop "${t}" on <${a.toLowerCase()}>: value ${n} is invalid.`, e);
	}
	o && e.removeAttribute(i || t);
}
function bs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function xs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ss = /* @__PURE__ */ Symbol("_vei");
function Cs(e, t, n, r, i = null) {
	let a = e[Ss] || (e[Ss] = {}), o = a[t];
	if (r && o) o.value = process.env.NODE_ENV === "production" ? r : js(r, t);
	else {
		let [n, s] = Es(t);
		r ? bs(e, n, a[t] = As(process.env.NODE_ENV === "production" ? r : js(r, t), i), s) : o && (xs(e, n, o, s), a[t] = void 0);
	}
}
var ws = /(Once|Passive|Capture)$/, Ts = /^on:?(?:Once|Passive|Capture)$/;
function Es(e) {
	let t, n;
	for (; (n = e.match(ws)) && !Ts.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : D(e.slice(2)), t];
}
var Ds = 0, Os = /* @__PURE__ */ Promise.resolve(), ks = () => Ds ||= (Os.then(() => Ds = 0), Date.now());
function As(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && wn(e, t, 5, a);
			}
		} else wn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ks(), n;
}
function js(e, t) {
	return h(e) || d(e) ? e : (Jo(`Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`), r);
}
var Ms = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ns = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? is(e, r, c) : t === "style" ? ls(e, n, r) : a(t) ? o(t) || Cs(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ps(e, t, r, c)) ? (ys(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && vs(e, t, r, c, s, t !== "value")) : e._isVueCE && (Fs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? ys(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), vs(e, t, r, c));
};
function Ps(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ms(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ms(t) && g(n) ? !1 : t in e;
}
function Fs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var Is = /* @__PURE__ */ s({ patchProp: Ns }, ns), Ls;
function Rs() {
	return Ls ||= Pa(Is);
}
var zs = ((...e) => {
	let t = Rs().createApp(...e);
	process.env.NODE_ENV !== "production" && (Vs(t), Hs(t));
	let { mount: n } = t;
	return t.mount = (e) => {
		let r = Us(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Bs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Bs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Vs(e) {
	Object.defineProperty(e.config, "isNativeTag", {
		value: (e) => ye(e) || be(e) || xe(e),
		writable: !1
	});
}
function Hs(e) {
	if (Fo()) {
		let t = e.config.isCustomElement;
		Object.defineProperty(e.config, "isCustomElement", {
			get() {
				return t;
			},
			set() {
				Jo("The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead.");
			}
		});
		let n = e.config.compilerOptions, r = "The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka \"full build\"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader's `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc";
		Object.defineProperty(e.config, "compilerOptions", {
			get() {
				return Jo(r), n;
			},
			set() {
				Jo(r);
			}
		});
	}
}
function Us(e) {
	if (g(e)) {
		let t = document.querySelector(e);
		return process.env.NODE_ENV !== "production" && !t && Jo(`Failed to mount app: mount target selector "${e}" returned null.`), t;
	}
	return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && Jo("mounting on a ShadowRoot with `{mode: \"closed\"}` may lead to unpredictable bugs"), e;
}
//#endregion
//#region node_modules/.pnpm/vue@3.5.39_typescript@6.0.3/node_modules/vue/dist/vue.runtime.esm-bundler.js
function Ws() {
	Ko();
}
process.env.NODE_ENV !== "production" && Ws();
//#endregion
//#region src/services/haContext.ts
var Gs = Symbol("Home Assistant");
function Ks() {
	let e = Cr(Gs);
	if (!e) throw Error("Home Assistant connection was not provided");
	return e;
}
//#endregion
//#region node_modules/.pnpm/home-assistant-js-websocket@9.6.0/node_modules/home-assistant-js-websocket/dist/messages.js
function qs() {
	return { type: "get_states" };
}
function Js(e, t, n, r, i) {
	let a = {
		type: "call_service",
		domain: e,
		service: t,
		target: r,
		return_response: i
	};
	return n && (a.service_data = n), a;
}
//#endregion
//#region node_modules/.pnpm/home-assistant-js-websocket@9.6.0/node_modules/home-assistant-js-websocket/dist/util.js
var Ys = (e, t, n, r) => {
	let [i, a, o] = e.split(".", 3);
	return Number(i) > t || Number(i) === t && (r === void 0 ? Number(a) >= n : Number(a) > n) || r !== void 0 && Number(i) === t && Number(a) === n && Number(o) >= r;
}, Xs = (e) => {
	let t = [];
	function n(e) {
		let n = [];
		for (let r = 0; r < t.length; r++) t[r] === e ? e = null : n.push(t[r]);
		t = n;
	}
	function r(n, r) {
		e = r ? n : Object.assign(Object.assign({}, e), n);
		let i = t;
		for (let t = 0; t < i.length; t++) i[t](e);
	}
	return {
		get state() {
			return e;
		},
		action(t) {
			function n(e) {
				r(e, !1);
			}
			return function() {
				let r = [e];
				for (let e = 0; e < arguments.length; e++) r.push(arguments[e]);
				let i = t.apply(this, r);
				if (i != null) return i instanceof Promise ? i.then(n) : n(i);
			};
		},
		setState: r,
		clearState() {
			e = void 0;
		},
		subscribe(e) {
			return t.push(e), () => {
				n(e);
			};
		}
	};
}, Zs = 5e3, Qs = (e, t, n, r, i = { unsubGrace: !0 }) => {
	if (e[t]) return e[t];
	let a = 0, o, s, c = Xs(), l = () => {
		if (!n) throw Error("Collection does not support refresh");
		return n(e).then((e) => c.setState(e, !0));
	}, u = () => l().catch((t) => {
		if (e.connected) throw t;
	}), d = () => {
		if (s !== void 0) {
			clearTimeout(s), s = void 0;
			return;
		}
		r && (o = r(e, c)), n && (e.addEventListener("ready", u), u()), e.addEventListener("disconnected", m);
	}, f = () => {
		s = void 0, o && o.then((e) => {
			e();
		}), c.clearState(), e.removeEventListener("ready", l), e.removeEventListener("disconnected", m);
	}, p = () => {
		s = setTimeout(f, Zs);
	}, m = () => {
		s && (clearTimeout(s), f());
	};
	return e[t] = {
		get state() {
			return c.state;
		},
		refresh: l,
		subscribe(e) {
			a++, a === 1 && d();
			let t = c.subscribe(e);
			return c.state !== void 0 && setTimeout(() => e(c.state), 0), () => {
				t(), a--, a || (i.unsubGrace ? p() : f());
			};
		}
	}, e[t];
}, $s = (e) => e.sendMessagePromise(qs()), ec = (e, t, n, r, i, a) => e.sendMessagePromise(Js(t, n, r, i, a));
//#endregion
//#region node_modules/.pnpm/home-assistant-js-websocket@9.6.0/node_modules/home-assistant-js-websocket/dist/entities.js
function tc(e, t) {
	let n = Object.assign({}, e.state);
	if (t.a) for (let e in t.a) {
		let r = t.a[e], i = (/* @__PURE__ */ new Date(r.lc * 1e3)).toISOString();
		n[e] = {
			entity_id: e,
			state: r.s,
			attributes: r.a,
			context: typeof r.c == "string" ? {
				id: r.c,
				parent_id: null,
				user_id: null
			} : r.c,
			last_changed: i,
			last_updated: r.lu ? (/* @__PURE__ */ new Date(r.lu * 1e3)).toISOString() : i
		};
	}
	if (t.r) for (let e of t.r) delete n[e];
	if (t.c) for (let e in t.c) {
		let r = n[e];
		if (!r) {
			console.warn("Received state update for unknown entity", e);
			continue;
		}
		r = Object.assign({}, r);
		let { "+": i, "-": a } = t.c[e], o = i?.a || a?.a, s = o ? Object.assign({}, r.attributes) : r.attributes;
		if (i && (i.s !== void 0 && (r.state = i.s), i.c && (typeof i.c == "string" ? r.context = Object.assign(Object.assign({}, r.context), { id: i.c }) : r.context = Object.assign(Object.assign({}, r.context), i.c)), i.lc ? r.last_updated = r.last_changed = (/* @__PURE__ */ new Date(i.lc * 1e3)).toISOString() : i.lu && (r.last_updated = (/* @__PURE__ */ new Date(i.lu * 1e3)).toISOString()), i.a && Object.assign(s, i.a)), a?.a) for (let e of a.a) delete s[e];
		o && (r.attributes = s), n[e] = r;
	}
	e.setState(n, !0);
}
var nc = (e, t) => e.subscribeMessage((e) => tc(t, e), { type: "subscribe_entities" });
function rc(e, t) {
	let n = e.state;
	if (n === void 0) return;
	let { entity_id: r, new_state: i } = t.data;
	if (i) e.setState({ [i.entity_id]: i });
	else {
		let t = Object.assign({}, n);
		delete t[r], e.setState(t, !0);
	}
}
async function ic(e) {
	let t = await $s(e), n = {};
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		n[r.entity_id] = r;
	}
	return n;
}
var ac = (e, t) => e.subscribeEvents((e) => rc(t, e), "state_changed"), oc = (e) => Ys(e.haVersion, 2022, 4, 0) ? Qs(e, "_ent", void 0, nc) : Qs(e, "_ent", ic, ac), sc = (e, t) => oc(e).subscribe(t), cc = {
	key: 0,
	class: "media-player-group-badge"
}, lc = { class: "media-player-tile-content" }, uc = { class: "media-player-artwork-container" }, dc = ["src"], fc = {
	key: 1,
	class: "media-player-artwork-fallback"
}, pc = { class: "media-player-meta-details" }, mc = { class: "media-player-label" }, hc = {
	key: 0,
	class: "media-player-now-playing"
}, gc = { class: "media-player-track-title" }, _c = { class: "media-player-track-artist" }, vc = {
	key: 1,
	class: "media-player-state-row"
}, yc = { class: "media-player-state-text" }, bc = {
	key: 2,
	class: "media-player-group-panel"
}, xc = { class: "media-player-group-speaker-meta" }, Sc = { class: "media-player-group-speaker-name" }, Cc = { class: "media-player-group-speaker-volume" }, wc = { class: "media-player-group-controls" }, Tc = ["disabled", "onClick"], Ec = ["disabled", "onClick"], Dc = ["onClick"], Oc = /*@__PURE__*/ Pr({
	__name: "MediaPlayerTile",
	props: {
		entity: {},
		entityId: {},
		groupMembers: {}
	},
	setup(e) {
		let { connect: t, baseUrl: n } = Ks(), r = e, i = $(() => r.entity.attributes.friendly_name || r.entityId), a = $(() => r.entity.state === "playing"), o = $(() => {
			let e = r.entity.attributes.entity_picture;
			if (!e) return null;
			try {
				return new URL(e, n).toString();
			} catch {
				return e;
			}
		}), s = $(() => r.groupMembers || []), c = $(() => [r.entity, ...s.value]), l = (e) => e.state !== "unavailable" && typeof e.attributes.volume_level == "number", u = $(() => s.value.length ? `${i.value} Group (${s.value.length + 1} Speakers)` : null), d = async (e, n, r) => {
			try {
				let i = await t(), a = .05, o = r === "up" ? n + a : n - a;
				o = Math.max(0, Math.min(1, o)), await ec(i, "media_player", "volume_set", {
					entity_id: e,
					volume_level: o
				});
			} catch (e) {
				console.error("Failed to change speaker volume:", e);
			}
		}, f = async (e) => {
			try {
				await ec(await t(), "media_player", "unjoin", { entity_id: e });
			} catch (e) {
				console.error("Failed to unjoin speaker from group:", e);
			}
		};
		return (t, n) => (J(), Y("div", { class: he(["media-player-tile", { "is-playing": a.value }]) }, [
			u.value ? (J(), Y("div", cc, "Grouped Zone: " + A(u.value), 1)) : Z("", !0),
			o.value && a.value ? (J(), Y("div", {
				key: 1,
				class: "media-player-tile-backdrop",
				style: ue({ backgroundImage: `url(${o.value})` })
			}, null, 4)) : Z("", !0),
			X("div", lc, [X("div", uc, [o.value ? (J(), Y("img", {
				key: 0,
				src: o.value,
				alt: "Media Art",
				class: "media-player-artwork-img"
			}, null, 8, dc)) : (J(), Y("span", fc, A(e.entityId.includes("apple_tv") ? "📺" : "🎵"), 1))]), X("div", pc, [X("h3", mc, A(i.value), 1), a.value ? (J(), Y("div", hc, [X("p", gc, A(e.entity.attributes.media_title || "Unknown Track"), 1), X("p", _c, A(e.entity.attributes.media_artist || "Unknown Artist"), 1)])) : (J(), Y("div", vc, [n[0] ||= X("span", { class: "media-player-state-dot" }, null, -1), X("span", yc, A(e.entity.state), 1)]))])]),
			s.value.length > 0 || l(e.entity) ? (J(), Y("div", bc, [(J(!0), Y(G, null, oi(c.value, (t) => (J(), Y("div", {
				key: t.entity_id,
				class: "media-player-group-volume-row"
			}, [X("div", xc, [X("span", Sc, A(t.attributes.friendly_name || t.entity_id), 1), X("span", Cc, A(Math.round((t.attributes.volume_level || 0) * 100)) + "% ", 1)]), X("div", wc, [
				X("button", {
					class: "media-player-group-btn",
					disabled: !l(t),
					onClick: (e) => d(t.entity_id, t.attributes.volume_level || 0, "down"),
					"aria-label": "Lower speaker volume"
				}, " - ", 8, Tc),
				X("button", {
					class: "media-player-group-btn",
					disabled: !l(t),
					onClick: (e) => d(t.entity_id, t.attributes.volume_level || 0, "up"),
					"aria-label": "Raise speaker volume"
				}, " + ", 8, Ec),
				t.entity_id === e.entityId ? Z("", !0) : (J(), Y("button", {
					key: 0,
					class: "media-player-group-unjoin-btn",
					onClick: (e) => f(t.entity_id),
					"aria-label": "Ungroup speaker"
				}, " Ungroup ", 8, Dc))
			])]))), 128))])) : Z("", !0)
		], 2));
	}
}), kc = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ac = /*#__PURE__*/ kc(Oc, [["__scopeId", "data-v-33d71d25"]]), jc = { class: "card-content" }, Mc = { class: "media-meta-group" }, Nc = { class: "artwork-container" }, Pc = ["src"], Fc = {
	key: 1,
	class: "media-placeholder-icon"
}, Ic = { class: "meta-details" }, Lc = { class: "meta-header" }, Rc = { class: "room-label" }, zc = { class: "track-title" }, Bc = { class: "track-subtitle" }, Vc = {
	key: 0,
	class: "audio-controls-panel"
}, Hc = { class: "volume-status" }, Uc = { class: "volume-percentage" }, Wc = { class: "btn-group" }, Gc = /*#__PURE__*/ kc(/* @__PURE__ */ Pr({
	__name: "UnifiedTvTile",
	props: {
		beam: {},
		atv: {},
		roomName: {}
	},
	setup(e) {
		let { connect: t, baseUrl: n } = Ks(), r = e, i = $(() => r.roomName || "Room"), a = $(() => {
			let e = r.atv?.state === "playing", t = r.beam?.state === "playing";
			return e || t;
		}), o = $(() => r.atv?.state === "playing" || r.atv?.state === "paused" ? "apple_tv" : r.beam?.state === "playing" ? "sonos" : "idle"), s = $(() => o.value === "apple_tv" ? r.atv?.attributes.media_title || "Watching Apple TV" : o.value === "sonos" ? r.beam?.attributes.media_title || "Playing Music" : "TV"), c = $(() => o.value === "apple_tv" ? r.atv?.attributes.app_name || "Apple TV" : o.value === "sonos" ? r.beam?.attributes.media_artist || "Sonos" : "Idle"), l = $(() => o.value === "apple_tv" && r.atv?.attributes.entity_picture ? `${new URL(r.atv.attributes.entity_picture, n)}` : o.value === "sonos" && r.beam?.attributes.entity_picture ? `${new URL(r.beam.attributes.entity_picture, n)}` : null), u = $(() => r.beam ? Math.round((r.beam.attributes.volume_level || 0) * 100) : 0), d = async (e) => {
			if (r.beam) try {
				let n = await t(), i = .05, a = r.beam.attributes.volume_level || 0, o = e === "up" ? a + i : a - i;
				o = Math.max(0, Math.min(1, o)), await ec(n, "media_player", "volume_set", {
					entity_id: r.beam.entity_id,
					volume_level: o
				}), console.log(`Volume set to ${Math.round(o * 100)}%`);
			} catch (e) {
				console.error("Failed to change Sonos volume:", e);
			}
		};
		return (t, n) => (J(), Y("div", { class: he(["unified-tv-card", { "is-active": a.value }]) }, [l.value && a.value ? (J(), Y("div", {
			key: 0,
			class: "card-backdrop-blur",
			style: ue({ backgroundImage: `url(${l.value})` })
		}, null, 4)) : Z("", !0), X("div", jc, [X("div", Mc, [X("div", Nc, [l.value ? (J(), Y("img", {
			key: 0,
			src: l.value,
			alt: "Media Art",
			class: "artwork-img"
		}, null, 8, Pc)) : (J(), Y("span", Fc, A(o.value === "apple_tv" ? "📺" : "🎵"), 1))]), X("div", Ic, [
			X("div", Lc, [X("span", Rc, A(i.value), 1), a.value ? (J(), Y("span", {
				key: 0,
				class: he(["source-badge", o.value])
			}, A(o.value === "apple_tv" ? "TV" : "Music"), 3)) : Z("", !0)]),
			X("h3", zc, A(s.value), 1),
			X("p", Bc, A(c.value), 1)
		])]), e.beam ? (J(), Y("div", Vc, [X("div", Hc, [n[2] ||= X("span", { class: "speaker-icon" }, "🔊", -1), X("span", Uc, A(u.value) + "%", 1)]), X("div", Wc, [X("button", {
			onClick: n[0] ||= (e) => d("down"),
			class: "btn-vol btn-vol-down",
			"aria-label": "Volume Down"
		}, " Vol - "), X("button", {
			onClick: n[1] ||= (e) => d("up"),
			class: "btn-vol btn-vol-up",
			"aria-label": "Volume Up"
		}, " Vol + ")])])) : Z("", !0)])], 2));
	}
}), [["__scopeId", "data-v-41ffeb33"]]), Kc = { class: "media-orchestrator-root" }, qc = { key: 1 }, Jc = {
	key: 2,
	class: "media-orchestrator-header"
}, Yc = { class: "media-orchestrator-view-selector" }, Xc = ["onClick"], Zc = {
	key: 3,
	class: "media-orchestrator-stage"
}, Qc = {
	key: 0,
	class: "media-orchestrator-room-title"
}, $c = {
	key: 2,
	class: "home-view-player-grid"
}, el = {
	key: 4,
	class: "media-orchestrator-empty"
}, tl = "media_player.bedroom_clock", nl = "conductor_media", rl = /*#__PURE__*/ kc(/* @__PURE__ */ Pr({
	__name: "MediaOrchestrator",
	setup(e) {
		let { connect: t } = Ks(), n = [
			"apple_tv",
			"tv",
			"chromecast",
			"roku",
			"shield",
			"fire_tv"
		], r = [
			"sonos",
			"speaker",
			"soundbar",
			"receiver",
			"beam",
			"arc",
			"move"
		], i = /* @__PURE__ */ Qt(null), a = $(() => i.value?.[tl]), o = /* @__PURE__ */ Qt([]), s = /* @__PURE__ */ Qt([]), c = /* @__PURE__ */ Qt([]), l = /* @__PURE__ */ Qt("all"), u = !0, d = null, f = (e) => e || "unassigned", p = (e) => (e || "").toLowerCase(), m = (e, t) => t.some((t) => e.includes(t)), h = (e) => {
			let t = p(e.entity_id), r = p(e.attributes.friendly_name);
			return m(t, n) || m(r, n);
		}, g = (e) => {
			let t = p(e.entity_id), n = p(e.attributes.friendly_name);
			return m(t, r) || m(n, r);
		};
		Xr(async () => {
			try {
				let e = await t();
				if (!u) return;
				d = sc(e, (e) => {
					i.value = e;
				});
				let [n, r, a] = await Promise.all([
					e.sendMessagePromise({ type: "config/area_registry/list" }),
					e.sendMessagePromise({ type: "config/device_registry/list" }),
					e.sendMessagePromise({ type: "config/entity_registry/list" })
				]);
				o.value = n || [], s.value = r || [], c.value = a || [];
			} catch (e) {
				console.error("Failed to initialize HA connection:", e);
			}
		}), ei(() => {
			u = !1, d?.();
		});
		let _ = $(() => s.value.reduce((e, t) => (e[t.id] = t.area_id, e), {})), v = $(() => c.value.reduce((e, t) => (e[t.entity_id] = t, e), {})), y = $(() => {
			let e = { unassigned: "Unassigned" };
			for (let t of o.value) e[t.area_id] = t.name;
			return e;
		}), b = $(() => i.value ? c.value.filter((e) => {
			let t = [...e.labels || [], ...e.label_ids || []];
			return e.entity_id.startsWith("media_player.") && !e.hidden_by && t.includes(nl);
		}).map((e) => e.entity_id).map((e) => i.value?.[e]).filter((e) => !!e) : []), x = $(() => {
			let e = {};
			for (let t of b.value) {
				let n = v.value[t.entity_id], r = n?.area_id, i = n?.device_id ? _.value[n.device_id] : null;
				e[t.entity_id] = f(r || i);
			}
			return e;
		}), S = $(() => {
			let e = b.value;
			if (!e.length) return [];
			let t = e.map((e) => e.entity_id), n = /* @__PURE__ */ new Set(), r = [];
			for (let a of e) {
				let o = a.entity_id;
				if (n.has(o)) continue;
				let s = Array.isArray(a.attributes.sonos_group) ? a.attributes.sonos_group : [], c = Array.isArray(a.attributes.group_members) ? a.attributes.group_members : [], l = [];
				if (s.length <= 1 && c.length <= 1) {
					let t = e.find((e) => {
						let t = Array.isArray(e.attributes.sonos_group) ? e.attributes.sonos_group : [], n = Array.isArray(e.attributes.group_members) ? e.attributes.group_members : [];
						return e.entity_id !== o && (t.includes(o) || n.includes(o));
					});
					t && (l = [...Array.isArray(t.attributes.sonos_group) ? t.attributes.sonos_group : [], ...Array.isArray(t.attributes.group_members) ? t.attributes.group_members : []]);
				}
				let u = [
					o,
					...s,
					...c,
					...l
				], d = [...new Set(u)].filter((e) => t.includes(e));
				if (d.length > 1) {
					let e = d.find((e) => {
						let t = i.value?.[e];
						return t?.state === "playing" || t?.state === "paused";
					}) || d[0] || o;
					if (o !== e) {
						n.add(o);
						continue;
					}
					let t = i.value?.[e] || a, s = d.filter((t) => t !== e).map((e) => i.value?.[e]).filter((e) => !!e);
					r.push({
						id: e,
						data: t,
						groupMembers: s,
						areaKey: x.value[e] || "unassigned"
					}), d.forEach((e) => n.add(e));
					continue;
				}
				r.push({
					id: o,
					data: a,
					groupMembers: [],
					areaKey: x.value[o] || "unassigned"
				}), n.add(o);
			}
			return r;
		}), C = $(() => {
			let e = {};
			for (let t of S.value) {
				let n = t.areaKey;
				e[n] || (e[n] = {
					key: n,
					label: y.value[n] || "Unassigned",
					unified: null,
					players: []
				}), e[n].players.push(t);
			}
			for (let [t, n] of Object.entries(e)) {
				let e = b.value.filter((e) => (x.value[e.entity_id] || "unassigned") === t), r = e.find((e) => h(e)) || null, i = e.find((e) => g(e) && e !== r) || null;
				r && i && (n.unified = {
					beam: i,
					atv: r
				}, n.players = n.players.filter((e) => e.id !== r.entity_id && e.id !== i.entity_id));
			}
			return Object.values(e).sort((e, t) => e.label.localeCompare(t.label));
		}), w = $(() => [{
			key: "all",
			label: "All Zones"
		}, ...C.value.map((e) => ({
			key: e.key,
			label: e.label
		}))]), T = $(() => w.value.some((e) => e.key === l.value) ? l.value : "all"), ee = $(() => T.value === "all" ? C.value : C.value.filter((e) => e.key === T.value)), te = $(() => ee.value.some((e) => e.unified || e.players.some((e) => e.id !== tl || e.groupMembers.length > 0))), ne = (e) => {
			l.value = e;
		};
		return (e, t) => (J(), Y("div", Kc, [
			a.value ? (J(), $a(Ac, {
				key: 0,
				entity: a.value,
				"entity-id": tl
			}, null, 8, ["entity"])) : i.value ? (J(), Y("p", qc, "Bedroom Clock was not found.")) : Z("", !0),
			si(e.$slots, "default", {}, void 0, !0),
			C.value.length ? (J(), Y("div", Jc, [t[0] ||= X("h2", { class: "home-view-zones-title" }, "Active Zones", -1), X("div", Yc, [(J(!0), Y(G, null, oi(w.value, (e) => (J(), Y("button", {
				key: e.key,
				class: he(["media-orchestrator-view-btn", { "is-active": T.value === e.key }]),
				onClick: (t) => ne(e.key)
			}, A(e.label), 11, Xc))), 128))])])) : Z("", !0),
			te.value ? (J(), Y("div", Zc, [(J(!0), Y(G, null, oi(ee.value, (e) => (J(), Y("div", {
				key: e.key,
				class: "media-orchestrator-room-section"
			}, [
				T.value === "all" ? (J(), Y("h3", Qc, A(e.label), 1)) : Z("", !0),
				e.unified ? (J(), $a(Gc, {
					key: 1,
					beam: e.unified.beam || void 0,
					atv: e.unified.atv || void 0,
					"room-name": e.label
				}, null, 8, [
					"beam",
					"atv",
					"room-name"
				])) : Z("", !0),
				e.players.length > 0 ? (J(), Y("div", $c, [(J(!0), Y(G, null, oi(e.players.filter((e) => e.id !== tl || e.groupMembers.length > 0), (e) => (J(), $a(Ac, {
					key: e.id,
					"entity-id": e.id,
					entity: e.data,
					"group-members": e.groupMembers
				}, null, 8, [
					"entity-id",
					"entity",
					"group-members"
				]))), 128))])) : Z("", !0)
			]))), 128))])) : i.value ? Z("", !0) : (J(), Y("div", el, "Waiting for Home Assistant…"))
		]));
	}
}), [["__scopeId", "data-v-05dcfc98"]]), il = { class: "home-view-page" }, al = { class: "home-view-container" }, ol = {
	class: "room-links",
	"aria-label": "Rooms"
}, sl = ["href"], cl = /*#__PURE__*/ kc(/* @__PURE__ */ Pr({
	__name: "HomeView",
	setup(e) {
		let { baseUrl: t } = Ks(), n = [
			["Living Room", "living_room"],
			["Master Bedroom", "master_bedroom"],
			["Office", "office"],
			["Dining Room", "dining_room"],
			["Backyard", "backyard"],
			["Back Door", "back_door"],
			["Front Yard", "front_yard"],
			["Basement", "basement"],
			["System", "system"]
		].map(([e, n]) => ({
			name: e,
			url: new URL("/home/areas-" + n, t).href
		}));
		return (e, t) => (J(), Y("main", il, [X("div", al, [t[0] ||= X("div", { class: "home-view-header" }, [X("h1", { class: "home-view-title" }, "Conductor")], -1), oo(rl, null, {
			default: yr(() => [X("nav", ol, [(J(!0), Y(G, null, oi(tn(n), (e) => (J(), Y("a", {
				key: e.url,
				href: e.url
			}, A(e.name), 9, sl))), 128))])]),
			_: 1
		})])]));
	}
}), [["__scopeId", "data-v-47eb53e1"]]), ll = class extends HTMLElement {
	connection;
	app;
	mountPoint = document.createElement("div");
	constructor() {
		super();
		let e = this.attachShadow({ mode: "open" }), t = document.createElement("link");
		t.rel = "stylesheet", t.href = new URL(
			/* @vite-ignore */
			"./conductor-card.css",
			import.meta.url
		).href, e.append(t, this.mountPoint);
	}
	set hass(e) {
		this.connection !== e.connection && (this.app?.unmount(), this.app = void 0, this.connection = e.connection, this.mountApp());
	}
	setConfig() {}
	connectedCallback() {
		this.mountApp();
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = void 0;
	}
	mountApp() {
		let e = this.connection;
		!this.isConnected || !e || this.app || (this.app = zs(cl), this.app.provide(Gs, {
			connect: () => Promise.resolve(e),
			baseUrl: window.location.origin
		}), this.app.mount(this.mountPoint));
	}
};
customElements.get("conductor-card") || customElements.define("conductor-card", ll);
//#endregion
