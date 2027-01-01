import e from "./useCoreUIContext.es.js";
import { useMemo as t } from "react";
//#region src/lib/hooks/useIntl.ts
var n = () => {
	let { hooks: n } = e(), r = n.useIntl();
	return t(() => ({
		...r,
		locale: r.locale || "en-US"
	}), [r]);
};
//#endregion
export { n as default };
