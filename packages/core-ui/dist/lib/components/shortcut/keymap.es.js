import { KeyMap as e } from "../../config/hotkeys.es.js";
//#region src/lib/components/shortcut/keymap.ts
var t = [
	{
		scope: "playground",
		command: "shortcuts.playground.newmessage",
		keybinding: e.CREATE.iconKeybinding
	},
	{
		scope: "playground",
		command: "shortcuts.playground.clearmessage",
		keybinding: e.CLEAR.iconKeybinding
	},
	{
		scope: "playground",
		command: "shortcuts.playground.toggleparams",
		keybinding: e.RIGHT.iconKeybinding
	},
	{
		scope: "models",
		command: "shortcuts.models.newmodelHF",
		keybinding: e.NEW1.iconKeybinding
	},
	{
		scope: "models",
		command: "shortcuts.models.newmodelLM",
		keybinding: e.NEW2.iconKeybinding
	},
	{
		scope: "models",
		command: "shortcuts.models.search",
		keybinding: e.SEARCH.iconKeybinding
	},
	{
		scope: "resources",
		command: "shortcuts.resources.addworker",
		keybinding: e.CREATE.iconKeybinding
	},
	{
		scope: "API keys",
		command: "shortcuts.apikeys.new",
		keybinding: e.CREATE.iconKeybinding
	},
	{
		scope: "users",
		command: "shortcuts.users.new",
		keybinding: e.CREATE.iconKeybinding
	}
];
//#endregion
export { t as default };
