import { useRef as e } from "react";
//#region src/lib/components/dynamic-form/hooks/use-validate-fields.ts
function t(t) {
	let { requiredFields: n, setValidateStatusList: r } = t, i = e(!1), a = (e, t) => !e, o = (e, t) => !0;
	return {
		listMapValidator: async (e, t) => {
			if (!i.current) return Promise.resolve();
			let s = /* @__PURE__ */ new Set(), c = [];
			return (t || []).forEach((e, t) => {
				let r = {};
				Object.entries(e || {}).forEach(([e, t]) => {
					a(t, e) ? (s.add(e), n?.includes(e) ? r[e] = "error" : r[e] = "") : o(t, e) && (r[e] = "");
				}), c.push(r);
			}), r(c), s.size > 0 ? Promise.reject(`${Array.from(s).join(", ")} is required`) : Promise.resolve();
		},
		toggleValidation: (e) => {
			i.current = e;
		}
	};
}
//#endregion
export { t as default };
