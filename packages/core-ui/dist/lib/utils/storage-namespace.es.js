var e = "tokenflash:", t = "_xWXJKJ_S1Sna_", n = (t) => `${e}${t}`;
function r(e) {
	return {
		get(t) {
			try {
				return e()?.getItem(n(t)) ?? null;
			} catch {
				return null;
			}
		},
		set(t, r) {
			try {
				e()?.setItem(n(t), r);
			} catch {}
		},
		remove(t) {
			try {
				e()?.removeItem(n(t));
			} catch {}
		}
	};
}
var i = r(() => typeof window > "u" ? void 0 : window.localStorage), a = r(() => typeof window > "u" ? void 0 : window.sessionStorage);
function o(e) {
	let t = {
		getItem(t, r) {
			let i = null;
			try {
				i = e()?.getItem(n(t)) ?? null;
			} catch {
				return r;
			}
			if (i == null) return r;
			try {
				return JSON.parse(i);
			} catch {
				return r;
			}
		},
		setItem(t, r) {
			try {
				e()?.setItem(n(t), JSON.stringify(r));
			} catch {}
		},
		removeItem(t) {
			try {
				e()?.removeItem(n(t));
			} catch {}
		}
	};
	return typeof window < "u" && typeof window.addEventListener == "function" && (t.subscribe = (t, r, i) => {
		let a;
		try {
			a = e();
		} catch {
			return () => {};
		}
		if (!a) return () => {};
		let o = n(t), s = (e) => {
			if (e.storageArea !== a || e.key !== o) return;
			let t;
			try {
				t = e.newValue == null ? i : JSON.parse(e.newValue);
			} catch {
				t = i;
			}
			r(t);
		};
		return window.addEventListener("storage", s), () => window.removeEventListener("storage", s);
	}), t;
}
var s = o(() => typeof window > "u" ? void 0 : window.localStorage);
//#endregion
export { t as NS_STORE_NAME, e as STORAGE_PREFIX, n as nsKey, i as nsLocal, s as nsLocalJSONStorage, a as nsSession };
