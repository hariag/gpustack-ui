import { platformCall as e } from "../utils/index.es.js";
//#region src/lib/config/hotkeys.ts
var t = e(), n = {
	CREATE: ["Alt+Ctrl+N", "Alt+Meta+N"],
	CLEAR: ["Alt+Ctrl+K", "Alt+Meta+K"],
	RIGHT: ["Ctrl+RIGHT", "Meta+RIGHT"],
	SAVE: ["Ctrl+S", "Meta+S"],
	SUBMIT: ["Enter", "Enter"],
	ENTER: ["Enter", "Enter"],
	SHIFT: ["Shift", "Shift"],
	CTRL: ["Ctrl", "Meta"],
	OPTION: ["Alt", "Option"],
	SAVEAS: ["Alt+Ctrl+S", "Alt+Meta+S"],
	OPEN: ["Alt+Ctrl+O", "Alt+Meta+O"],
	UNDO: ["Ctrl+Z", "Meta+Z"],
	CANCEL: ["Ctrl+W", "Meta+W"],
	DELETE: ["delete"],
	COPY: ["Ctrl+C", "Meta+C"],
	REFRESH: ["Ctrl+R", "Meta+R"],
	EDIT: ["Ctrl+E", "Meta+E"],
	SEARCH: ["Ctrl+K", "Meta+K"],
	RESET: ["Alt+Ctrl+R", "Alt+Meta+R"],
	INPUT: ["Ctrl+K", "Meta+K"],
	NEW1: ["Ctrl+1", "Meta+1"],
	NEW2: ["Ctrl+2", "Meta+2"],
	NEW3: ["Ctrl+3", "Meta+3"],
	NEW4: ["Ctrl+4", "Meta+4"],
	FOCUS: ["/", "/"],
	ADD: ["Alt+Ctrl+Enter", "Alt+Meta+Enter"],
	ESC: ["Esc", "Esc"]
}, r = Object.entries(n).map(([e, n]) => {
	let r = t.isMac && n[1] || n[0];
	return {
		keybinding: r,
		command: e,
		textKeybinding: t.isMac ? r.replace("Meta", "Cmd").replace("Alt", "Option") : r.replace("Ctrl", "Ctrl"),
		iconKeybinding: t.isMac ? r.replace("Meta", "⌘").replace("Alt", "⌥") : r.replace("Ctrl", "Ctrl")
	};
}).reduce((e, t) => (e[t.command] = t, e), {});
//#endregion
export { r as KeyMap, n as default };
