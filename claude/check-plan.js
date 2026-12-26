// Checks the paycheck plan's arithmetic on fixed dates, without a browser. Run: node claude/check-plan.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const code = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>")).split("// ---- Logging ----")[0];
// Runs the app's own functions at a chosen moment with the given saved data
function at(now, data) {
  class D extends Date { constructor(...a) { a.length ? super(...a) : super(now); } static now() { return new Date(now).getTime(); } }
  const c = vm.createContext({ Date: D, Guard: {}, document: {}, localStorage: {} });
  return new vm.Script(code + ";S=Object.assign(fresh(),DATA);({b:budgets(),phase:phase(),i:dayIndex(),holiday,runsOut})".replace("DATA", JSON.stringify(data))).runInContext(c);
}
const sum = a => a.reduce((n, c) => n + c, 0), use = (when, c) => ({ t: new Date(when).getTime(), c, ed: false });
const base = { plan: "pay", start: "2027-03-05" };
let r = at("2027-03-05T18:00", base);
assert.deepStrictEqual([...r.b], [125, 150, 150, 75, 75, 75, 75, 75, 150, 150, 75, 75, 75, 75]); assert.equal(sum(r.b), 1400);
r = at("2027-03-05T23:00", { ...base, log: [use("2027-03-05T18:00", 200)] });
assert(sum(r.b.slice(1)) <= 1200 && sum(r.b.slice(1)) > 1185 && r.b[1] > r.b[3] && r.b[3] < 75, "going over shrinks the days left, days off stay bigger");
r = at("2027-03-08T18:00", base); assert.equal(r.b[3], 75, "saving does not raise later days");
r = at("2027-03-06T18:00", { ...base, log: [use("2027-03-05T18:00", 1500)] }); assert(r.b.slice(1).every(c => c === 0), "an empty jar gives zeros");
r = at("2027-03-10T12:00", { ...base, offs: { "2027-03-11": true } }); assert(r.b[6] > r.b[5] && r.b[5] < 75, "a day off added by hand is balanced");
assert.equal(at("2027-03-19T12:00", base).i, 0); assert.equal(at("2027-02-20T12:00", base).i, 1);
assert.equal(at("2027-03-19T12:00", { ...base, log: [use("2027-03-10T18:00", 900)] }).b[0], 125, "last paycheck's use does not count");
for (const [t, p] of [["08T07:30", "pre"], ["08T08:00", "work"], ["08T16:59", "work"], ["08T17:00", "eve"], ["09T02:00", "eve"], ["07T10:00", "day"]]) assert.equal(at("2027-03-" + t, base).phase, p, t);
const days2027 = [...Array(365).keys()].map(k => new Date(Date.UTC(2027, 0, 1 + k)).toISOString().slice(0, 10)).filter(d => r.holiday(d));
assert.deepStrictEqual(days2027, ["2027-01-01", "2027-01-18", "2027-02-15", "2027-05-31", "2027-06-18", "2027-06-19", "2027-07-04", "2027-07-05", "2027-09-06", "2027-10-11", "2027-11-11", "2027-11-25", "2027-12-24", "2027-12-25", "2027-12-31"]);
assert(sum(at("2027-01-01T18:00", { ...base, start: "2027-01-01" }).b) <= 1400, "holidays stay within the total");
assert.deepStrictEqual([...at("2027-03-05T18:00", { plan: "strict", start: "2027-03-05" }).b], [150, 150, 150, 100, 100, 100, 100, 75, 75, 75, 75, 75, 75, 75]);
console.log("Verdict: PASS");
