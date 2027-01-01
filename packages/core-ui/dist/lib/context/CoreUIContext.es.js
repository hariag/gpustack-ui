import { createContext as e } from "react";
import "axios";
//#region src/lib/context/CoreUIContext.ts
var t = e({
	config: {
		apiBaseUrl: "",
		iconUrl: "",
		theme: "light"
	},
	i18n: { formatMessage: (e, t) => e.id },
	locale: {
		getAllLocales: () => [],
		setLocale: () => {}
	},
	hooks: {
		useIntl: () => ({
			locale: "en-US",
			formatMessage: (e, t) => e.id
		}),
		useCurrentUser: () => void 0,
		useTableFetch: (() => {
			throw Error("useTableFetch was not provided by the host CoreUIProvider");
		})
	},
	tokens: {},
	services: { request: async (e, t) => Promise.resolve({}) }
});
//#endregion
export { t as default };
