//#region src/lib/components/yaml-editor/yaml-file.ts
var e = 1024 * 1024, t = ["application/x-yaml", "text/yaml"], n = ".yaml, .yml", r = (e) => e >= 1024 * 1024 ? `${Math.round(e / 1024 / 1024 * 10) / 10}MB` : `${Math.round(e / 1024)}KB`, i = (i, a = e) => t.includes(i.type) || i.name.endsWith(".yaml") || i.name.endsWith(".yml") ? i.size > a ? {
	id: "common.file.size.limit",
	values: { size: r(a) }
} : null : {
	id: "common.file.format.limit",
	values: { formats: n }
};
//#endregion
export { e as MAX_YAML_FILE_SIZE, i as checkYamlFile };
