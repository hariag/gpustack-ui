function e(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n], i = e[n + 1] || " ";
		r === "$" && i >= "0" && i <= "9" && (r = "\\$"), t += r;
	}
	return t;
}
function t(e) {
	return e.replaceAll(/(```[\S\s]*?```|`.*?`)|\\\[([\S\s]*?[^\\])\\]|\\\((.*?)\\\)/g, (e, t, n, r) => t || (n ? `$$${n}$$` : r ? `$${r}$` : e));
}
function n(e) {
	return e.replaceAll("$\\ce{", "$\\\\ce{").replaceAll("$\\pu{", "$\\\\pu{");
}
//#endregion
export { t as escapeBrackets, e as escapeDollarNumber, n as escapeMhchem };
