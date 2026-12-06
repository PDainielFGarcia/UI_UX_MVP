// Real BSIT Curriculum — SLU SAMCIS (Effective A.Y. 2018-2019)
// Irregular student scenario: 3rd Year, First Semester 2026-2027

export const student = {
  id: "2021-01234",
  name: "LUIS ANDREW P. ANDRES",
  program: "BS Information Technology",
  yearLevel: "3rd Year",
  status: "IRREGULAR",
  maxLoad: 21,
  enrollmentPeriod: "November 16–27, 2026",
  semester: "FIRST SEMESTER, 2026-2027",
};

/** Demo users for showcase (no backend required) */
export const demoUsers = [
  {
    id: "u1",
    name: "LUIS ANDREW P. ANDRES",
    program: "BS Information Technology",
    yearLevel: "3rd Year",
    status: "IRREGULAR",
    maxLoad: 21,
    enrollmentPeriod: "November 16–27, 2026",
    semester: "FIRST SEMESTER, 2026-2027",
    // default irregular history is academicHistory below
    historyOverrides: {},
  },
  {
    id: "u2",
    name: "MARIA CLARA SANTOS",
    program: "BS Information Technology",
    yearLevel: "2nd Year",
    status: "REGULAR",
    maxLoad: 23,
    enrollmentPeriod: "November 16–27, 2026",
    semester: "FIRST SEMESTER, 2026-2027",
    historyOverrides: {
      "GMATH": "passed",
      "IT 211": "not_taken",
      "IT 212": "not_taken",
      "IT 212L": "not_taken",
      "IT 221": "not_taken",
      "IT 221L": "not_taken",
      "IT 222": "not_taken",
      "IT 222L": "not_taken",
      "IT 223": "not_taken",
      "GENTREP": "not_taken",
      "GRVA": "not_taken",
      "NSTP-CWTS 2": "not_taken",
      "FIT AQ": "not_taken",
      "CFE 104": "not_taken",
      "CS 314": "not_taken",
      "CS 315": "not_taken",
      "GETHICS": "not_taken",
    },
    // 2nd year regular — eligible for 2nd year 1st sem load
    eligibleFocus: ["IT211", "IT212", "IT212L", "IT213", "IT213L"],
  },
  {
    id: "u3",
    name: "JOHN PAUL REYES",
    program: "BS Information Technology",
    yearLevel: "3rd Year",
    status: "REGULAR",
    maxLoad: 21,
    enrollmentPeriod: "November 16–27, 2026",
    semester: "FIRST SEMESTER, 2026-2027",
    historyOverrides: {
      "GMATH": "passed",
      "IT 211": "passed",
      "IT 212": "passed",
      "IT 212L": "passed",
    },
  },
  {
    id: "u4",
    name: "ANGELICA DOMINGO",
    program: "BS Information Technology",
    yearLevel: "3rd Year",
    status: "IRREGULAR",
    maxLoad: 18,
    enrollmentPeriod: "November 16–27, 2026",
    semester: "FIRST SEMESTER, 2026-2027",
    historyOverrides: {
      "GMATH": "passed",
      "IT 211": "passed",
      "IT 212": "incomplete",
      "IT 212L": "failed",
      "IT 213": "failed",
      "IT 213L": "not_taken",
    },
  },
  {
    id: "u5",
    name: "CARLO MENDOZA",
    program: "BS Information Technology",
    yearLevel: "4th Year",
    status: "IRREGULAR",
    maxLoad: 18,
    enrollmentPeriod: "November 16–27, 2026",
    semester: "FIRST SEMESTER, 2026-2027",
    historyOverrides: {
      "GMATH": "passed",
      "IT 211": "passed",
      "IT 212": "passed",
      "IT 212L": "passed",
      "IT 311": "passed",
      "IT 311L": "passed",
      "IT 312": "failed",
      "IT 312L": "failed",
      "IT 313": "passed",
      "IT 314": "passed",
      "IT 315": "passed",
      "CFE 105A": "passed",
      "CFE 105B": "passed",
      "FOR LANG 1": "not_taken",
    },
  },
];



/**
 * Student academic history used for prereq checks & retake flags.
 * status: "passed" | "failed" | "incomplete" | "not_taken"
 */
export const academicHistory = {
  // Year 1
  "IT 111": "passed",
  "IT 111L": "passed",
  "IT 112": "passed",
  "IT 112L": "passed",
  "IT 113": "passed",
  "GART": "passed",
  "GSELF": "passed",
  "GHIST": "passed",
  "FIT HW": "passed",
  "CFE 101": "passed",
  "IT 121": "passed",
  "IT 122": "passed",
  "IT 122L": "passed",
  "IT 123": "passed",
  "IT 123L": "passed",
  "GMATH": "failed",       // retake
  "GPCOM": "passed",
  "GCWORLD": "passed",
  "FIT CS": "passed",
  "CFE 102": "passed",
  "IT 131": "passed",
  "IT 131L": "passed",
  "GRIZAL": "passed",
  // Year 2
  "IT 211": "failed",      // retake
  "IT 212": "failed",      // retake
  "IT 212L": "incomplete", // retake / finish
  "IT 213": "passed",
  "IT 213L": "passed",
  "GSTS": "passed",
  "GENVI": "passed",
  "NSTP-CWTS 1": "passed",
  "FIT OA": "passed",
  "CFE 103": "passed",
  "IT 221": "passed",
  "IT 221L": "passed",
  "IT 222": "passed",
  "IT 222L": "passed",
  "IT 223": "passed",
  "GENTREP": "passed",
  "GRVA": "passed",
  "NSTP-CWTS 2": "passed",
  "FIT AQ": "passed",
  "CFE 104": "passed",
  "CS 314": "passed",
  "CS 315": "passed",
  "GETHICS": "passed",
  // Year 3 (current) — not yet taken unless listed
  "IT 311": "not_taken",
  "IT 311L": "not_taken",
  "IT 312": "not_taken",
  "IT 312L": "not_taken",
  "IT 313": "not_taken",
  "IT 314": "not_taken",
  "IT 315": "not_taken",
  "CFE 105A": "not_taken",
  "FOR LANG 1": "not_taken",
  "IT 321": "not_taken",
  "IT 322": "not_taken",
  "IT 322L": "not_taken",
  "IT 323": "not_taken",
  "IT 323L": "not_taken",
  "IT 324": "not_taken",
  "IT 325": "not_taken",
  "CFE 105B": "not_taken",
  "IT 331": "not_taken",
  "CFE 106A": "not_taken",
};

/** Full curriculum subjects relevant for enrollment this term */
export const subjects = [
  // ---- RETAKES ----
  {
    id: "GMATH",
    code: "GMATH",
    title: "Mathematics in the Modern World",
    units: 3,
    yearSem: "1 / 2",
    prerequisites: [],
    status: "failed",
    tag: "RE-TAKE",
    category: "retake",
  },
  {
    id: "IT211",
    code: "IT 211",
    title: "Requirements Analysis and Modeling",
    units: 3,
    yearSem: "2 / 1",
    prerequisites: ["IT 121"],
    status: "failed",
    tag: "RE-TAKE",
    category: "retake",
  },
  {
    id: "IT212",
    code: "IT 212",
    title: "Data Structures",
    units: 2,
    yearSem: "2 / 1",
    prerequisites: ["IT 113", "IT 122"],
    status: "failed",
    tag: "RE-TAKE",
    category: "retake",
  },
  {
    id: "IT212L",
    code: "IT 212L",
    title: "Data Structures (Lab)",
    units: 1,
    yearSem: "2 / 1",
    prerequisites: ["IT 113", "IT 122"],
    status: "incomplete",
    tag: "INC / unfinished",
    category: "incomplete",
  },
  // ---- ELIGIBLE 3rd YEAR / NEXT ----
  {
    id: "IT311",
    code: "IT 311",
    title: "Applications Development",
    units: 2,
    yearSem: "3 / 1",
    prerequisites: ["IT 122"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "IT311L",
    code: "IT 311L",
    title: "Applications Development (Lab)",
    units: 1,
    yearSem: "3 / 1",
    prerequisites: ["IT 122"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "IT315",
    code: "IT 315",
    title: "Technopreneurship",
    units: 3,
    yearSem: "3 / 1",
    prerequisites: ["GENTREP", "IT 211"],
    status: "eligible", // IT 211 is being retaken this term — allowed as co-enroll for irregular
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "IT314",
    code: "IT 314",
    title: "Social and Professional Issues in Information Technology",
    units: 3,
    yearSem: "3 / 1",
    prerequisites: ["GETHICS", "CS 314"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "CFE105A",
    code: "CFE 105A",
    title: "CICM in Action: Justice, Peace, and Integrity of Creation",
    units: 1.5,
    yearSem: "3 / 1",
    prerequisites: ["CFE 103", "CFE 104"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "FORLANG1",
    code: "FOR LANG 1",
    title: "Foreign Language 1",
    units: 3,
    yearSem: "4 / 1",
    prerequisites: [],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  // ---- LOCKED (prereq not met) ----
  {
    id: "IT213",
    code: "IT 213",
    title: "Network Fundamentals",
    units: 2,
    yearSem: "2 / 1",
    prerequisites: ["IT 131", "IT 123"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "IT213L",
    code: "IT 213L",
    title: "Network Fundamentals (Lab)",
    units: 1,
    yearSem: "2 / 1",
    prerequisites: ["IT 131", "IT 123"],
    status: "eligible",
    tag: "Add to curriculum load",
    category: "next",
  },
  {
    id: "IT312",
    code: "IT 312",
    title: "Web Technologies",
    units: 2,
    yearSem: "3 / 1",
    prerequisites: ["IT 212"],
    status: "locked",
    tag: "Take IT 212 first",
    category: "next",
    lockReason: "IT 212 · Failed",
  },
  {
    id: "IT312L",
    code: "IT 312L",
    title: "Web Technologies (Lab)",
    units: 1,
    yearSem: "3 / 1",
    prerequisites: ["IT 212"],
    status: "locked",
    tag: "Take IT 212 first",
    category: "next",
    lockReason: "IT 212 · Failed",
  },
  {
    id: "IT313",
    code: "IT 313",
    title: "Software Engineering",
    units: 3,
    yearSem: "3 / 1",
    prerequisites: ["IT 211", "IT 221"],
    status: "locked",
    tag: "Take IT 211 first",
    category: "next",
    lockReason: "IT 211 · Failed",
  },
];

/** Section catalog — realistic offerings for First Sem 2026-2027 */
export const sectionCatalog = {
  GMATH: [
    { classCode: "GMAT-A", days: "MWF", time: "8:00 AM – 9:00 AM", room: "D401", instructor: "Prof. M. Dela Cruz", slots: "18 / 40" },
    { classCode: "GMAT-B", days: "MWF", time: "9:00 AM – 10:00 AM", room: "D402", instructor: "Prof. M. Dela Cruz", slots: "12 / 40" },
    { classCode: "GMAT-C", days: "TTH", time: "8:00 AM – 9:30 AM", room: "D403", instructor: "Ms. R. Lopez", slots: "22 / 40" },
  ],
  IT211: [
    { classCode: "211-A", days: "MWF", time: "9:00 AM – 10:00 AM", room: "D511", instructor: "Engr. J. Ramos", slots: "15 / 35" },
    { classCode: "211-B", days: "MWF", time: "10:00 AM – 11:00 AM", room: "D512", instructor: "Engr. J. Ramos", slots: "10 / 35" },
    { classCode: "211-C", days: "TTH", time: "9:00 AM – 10:30 AM", room: "D511", instructor: "Ms. A. Bautista", slots: "20 / 35" },
  ],
  IT212: [
    { classCode: "212-A", days: "MWF", time: "10:00 AM – 11:00 AM", room: "D521", instructor: "Dr. P. Santos", slots: "14 / 30" },
    { classCode: "212-B", days: "TTH", time: "10:30 AM – 12:00 PM", room: "D522", instructor: "Dr. P. Santos", slots: "11 / 30" },
  ],
  IT212L: [
    { classCode: "212L-A", days: "W", time: "1:00 PM – 3:00 PM", room: "LAB-3", instructor: "Dr. P. Santos", slots: "12 / 25" },
    { classCode: "212L-B", days: "F", time: "1:00 PM – 3:00 PM", room: "LAB-3", instructor: "Engr. K. Tan", slots: "8 / 25" },
  ],
  IT213: [
    { classCode: "213-A", days: "MWF", time: "8:00 AM – 9:00 AM", room: "D531", instructor: "Engr. K. Tan", slots: "16 / 30" },
    { classCode: "213-B", days: "TTH", time: "8:00 AM – 9:30 AM", room: "D532", instructor: "Engr. K. Tan", slots: "14 / 30" },
  ],
  IT213L: [
    { classCode: "213L-A", days: "W", time: "3:00 PM – 5:00 PM", room: "LAB-2", instructor: "Engr. K. Tan", slots: "12 / 25" },
    { classCode: "213L-B", days: "F", time: "3:00 PM – 5:00 PM", room: "LAB-2", instructor: "Ms. A. Bautista", slots: "10 / 25" },
  ],
  IT311: [
    { classCode: "311-A", days: "MWF", time: "11:00 AM – 12:00 PM", room: "D601", instructor: "Ms. A. Bautista", slots: "16 / 30" },
    { classCode: "311-B", days: "TTH", time: "1:00 PM – 2:30 PM", room: "D602", instructor: "Ms. A. Bautista", slots: "19 / 30" },
  ],
  IT311L: [
    { classCode: "311L-A", days: "T", time: "3:00 PM – 5:00 PM", room: "LAB-5", instructor: "Ms. A. Bautista", slots: "14 / 25" },
    { classCode: "311L-B", days: "TH", time: "3:00 PM – 5:00 PM", room: "LAB-5", instructor: "Engr. K. Tan", slots: "10 / 25" },
  ],
  IT315: [
    { classCode: "315-A", days: "MWF", time: "1:00 PM – 2:00 PM", room: "D413", instructor: "Dr. P. Santos", slots: "20 / 40" },
    { classCode: "315-B", days: "TTH", time: "2:30 PM – 4:00 PM", room: "D414", instructor: "Dr. P. Santos", slots: "17 / 40" },
  ],
  IT314: [
    { classCode: "314-A", days: "MWF", time: "2:00 PM – 3:00 PM", room: "D301", instructor: "Fr. L. Reyes", slots: "25 / 40" },
    { classCode: "314-B", days: "TTH", time: "11:00 AM – 12:30 PM", room: "D302", instructor: "Fr. L. Reyes", slots: "22 / 40" },
  ],
  CFE105A: [
    { classCode: "105A-A", days: "TH", time: "10:30 AM – 12:00 PM", room: "ONLINE", instructor: "Fr. L. Reyes", slots: "30 / 50" },
    { classCode: "105A-B", days: "T", time: "10:30 AM – 12:00 PM", room: "ONLINE", instructor: "Sr. M. Cruz", slots: "28 / 50" },
  ],
  FORLANG1: [
    { classCode: "FL1-A", days: "TTH", time: "1:30 PM – 3:00 PM", room: "D821", instructor: "Ms. R. Garcia", slots: "18 / 35" },
    { classCode: "FL1-B", days: "MWF", time: "3:00 PM – 4:00 PM", room: "D822", instructor: "Ms. R. Garcia", slots: "15 / 35" },
  ],
};

/**
 * Build conflict-free schedule options from selected subject IDs.
 * Returns up to 3 options: Best Fit, Morning, Fewest Days.
 */
export function generateSchedules(selectedIds, daysOff = ["Sat"]) {
  const selected = subjects.filter((s) => selectedIds.includes(s.id) && s.status !== "locked");
  if (selected.length === 0) return { options: [], unplaceable: [] };

  // Helper: parse "8:00 AM – 9:00 AM" -> { start: minutes, end: minutes }
  function parseRange(timeStr) {
    const parts = timeStr.split("–").map((p) => p.trim());
    const toMin = (t) => {
      const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!m) return 0;
      let h = parseInt(m[1], 10);
      const min = parseInt(m[2], 10);
      const ap = m[3].toUpperCase();
      if (ap === "PM" && h !== 12) h += 12;
      if (ap === "AM" && h === 12) h = 0;
      return h * 60 + min;
    };
    return { start: toMin(parts[0]), end: toMin(parts[1] || parts[0]) };
  }

  function daysList(daysStr) {
    const d = daysStr.toUpperCase().replace(/\s/g, "");
    const out = [];
    if (d === "MWF" || d.includes("MWF")) return ["Mon", "Wed", "Fri"];
    if (d === "TTH" || d === "TTH" || d.includes("TTH")) return ["Tue", "Thu"];
    if (d === "W") return ["Wed"];
    if (d === "F") return ["Fri"];
    if (d === "T") return ["Tue"];
    if (d === "TH") return ["Thu"];
    if (d === "M") return ["Mon"];
    // fallback single letters
    if (d.includes("M")) out.push("Mon");
    if (d.includes("T") && !d.includes("TH")) out.push("Tue");
    if (d.includes("W")) out.push("Wed");
    if (d.includes("TH") || (d.includes("H") && d.includes("T"))) out.push("Thu");
    if (d.includes("F")) out.push("Fri");
    if (d.includes("S")) out.push("Sat");
    return out.length ? out : ["Mon"];
  }

  function overlaps(a, b) {
    const da = daysList(a.days);
    const db = daysList(b.days);
    const shareDay = da.some((d) => db.includes(d));
    if (!shareDay) return false;
    const ta = parseRange(a.time);
    const tb = parseRange(b.time);
    return ta.start < tb.end && tb.start < ta.end;
  }

  // Build all combinations (cartesian of section choices), filter conflict-free
  const pools = selected.map((sub) => {
    const secs = sectionCatalog[sub.id] || [];
    return secs.map((sec) => ({
      subjectId: sub.id,
      code: sub.code,
      title: sub.title,
      units: sub.units,
      ...sec,
    }));
  });

  // Subjects with no sections at all
  const noCatalog = selected.filter((_, i) => pools[i].length === 0).map((s) => s.code);
  if (pools.some((p) => p.length === 0)) {
    return { options: [], unplaceable: noCatalog };
  }

  // Limit search — take first 2 sections per subject to keep combos reasonable
  const limited = pools.map((p) => p.slice(0, 2));
  const combos = [];
  function cartesian(idx, acc) {
    if (idx === limited.length) {
      combos.push([...acc]);
      return;
    }
    for (const sec of limited[idx]) {
      acc.push(sec);
      cartesian(idx + 1, acc);
      acc.pop();
    }
  }
  cartesian(0, []);

  const valid = combos.filter((combo) => {
    for (let i = 0; i < combo.length; i++) {
      for (let j = i + 1; j < combo.length; j++) {
        if (overlaps(combo[i], combo[j])) return false;
      }
    }
    const off = Array.isArray(daysOff) ? daysOff : ["Sat"];
    if (off.length > 0) {
      if (combo.some((s) => daysList(s.days).some((d) => off.includes(d)))) return false;
    }
    return true;
  });

  // Which subjects have zero sections compatible with daysOff?
  const off = Array.isArray(daysOff) ? daysOff : ["Sat"];
  const unplaceable = selected
    .filter((sub) => {
      const secs = sectionCatalog[sub.id] || [];
      if (secs.length === 0) return true;
      if (off.length === 0) return false;
      // unplaceable if EVERY section touches a day-off
      return secs.every((sec) => daysList(sec.days).some((d) => off.includes(d)));
    })
    .map((s) => s.code);

  if (valid.length === 0) return { options: [], unplaceable };

  // Score helpers
  function earliest(combo) {
    return Math.min(...combo.map((s) => parseRange(s.time).start));
  }
  function latest(combo) {
    return Math.max(...combo.map((s) => parseRange(s.time).end));
  }
  function uniqueDays(combo) {
    const set = new Set();
    combo.forEach((s) => daysList(s.days).forEach((d) => set.add(d)));
    return set.size;
  }
  function span(combo) {
    return latest(combo) - earliest(combo);
  }
  function fmtTime(mins) {
    let h = Math.floor(mins / 60);
    const m = mins % 60;
    const ap = h >= 12 ? "PM" : "AM";
    if (h > 12) h -= 12;
    if (h === 0) h = 12;
    return `${h}:${String(m).padStart(2, "0")} ${ap}`;
  }

  const units = selected.reduce((s, x) => s + x.units, 0);

  // Rank for three strategies
  const byBalanced = [...valid].sort((a, b) => span(a) - span(b) || uniqueDays(a) - uniqueDays(b));
  const byMorning = [...valid].sort((a, b) => earliest(a) - earliest(b) || latest(a) - latest(b));
  const byFewDays = [...valid].sort((a, b) => uniqueDays(a) - uniqueDays(b) || span(a) - span(b));

  const picks = [];
  const used = new Set();

  function addPick(combo, id, name, why) {
    const key = combo.map((s) => s.classCode).sort().join("|");
    if (used.has(key)) return false;
    used.add(key);
    picks.push({
      id,
      name,
      units,
      conflicts: 0,
      days: uniqueDays(combo),
      timeRange: `${fmtTime(earliest(combo))} – ${fmtTime(latest(combo))}`,
      why,
      sections: combo.map((s) => ({
        subjectId: s.subjectId,
        classCode: s.classCode,
        days: s.days,
        time: s.time,
        room: s.room,
        instructor: s.instructor,
        slots: s.slots,
      })),
    });
    return true;
  }

  if (byBalanced[0]) addPick(byBalanced[0], "A", "Best Fit", "Balanced load across the week with minimal gaps");
  if (byMorning[0]) addPick(byMorning[0], "B", "Morning Classes", "Earliest start times; finishes sooner in the day");
  if (byFewDays[0]) addPick(byFewDays[0], "C", "Fewest School Days", "Compressed into the fewest distinct weekdays");

  // Fill remaining slots if we have unique combos left
  for (const c of valid) {
    if (picks.length >= 3) break;
    addPick(c, String.fromCharCode(65 + picks.length), "Alternative", "Another conflict-free arrangement");
  }

  return { options: picks, unplaceable };
}

// Pre-built fallback for recommended load (used before dynamic gen)
export const scheduleOptions = [];


/** Merge base academic history with per-user overrides */
export function historyForUser(user) {
  return { ...academicHistory, ...(user?.historyOverrides || {}) };
}

/**
 * Resolve subject list for a user: retakes, INC, eligible next, locked.
 * Already-passed subjects are omitted from the enrollment list.
 */
export function resolveSubjects(history) {
  return subjects
    .map((s) => {
      const code = s.code;
      const hist = history[code] || "not_taken";
      const prereqs = s.prerequisites || [];
      const prereqOk = prereqs.every((p) => history[p] === "passed");

      let status = s.status;
      let tag = s.tag;
      let category = s.category;
      let lockReason = s.lockReason;

      if (hist === "failed") {
        status = "failed";
        tag = "RE-TAKE";
        category = "retake";
        lockReason = undefined;
      } else if (hist === "incomplete") {
        status = "incomplete";
        tag = "INC / unfinished";
        category = "incomplete";
        lockReason = undefined;
      } else if (hist === "passed") {
        status = "passed";
        category = "done";
      } else {
        // not_taken
        if (!prereqOk) {
          status = "locked";
          const failedPr = prereqs.find((p) => history[p] !== "passed");
          const st = history[failedPr];
          lockReason = `${failedPr} · ${st === "failed" ? "Failed" : st === "incomplete" ? "INC" : "Not taken"}`;
          tag = `Take ${failedPr} first`;
          category = "next";
        } else {
          status = "eligible";
          tag = "Add to curriculum load";
          category = "next";
          lockReason = undefined;
        }
      }

      return { ...s, status, tag, category, lockReason };
    })
    .filter((s) => s.status !== "passed");
}


export const navItems = [
  { id: "home", label: "Home", icon: "home" },
  { id: "enrollment", label: "Online Enrollment", icon: "book", badge: "NEW" },
  { id: "schedule", label: "Schedule", icon: "calendar" },
  { id: "attendance", label: "Attendance", icon: "user-check" },
  { id: "soa", label: "Statement of Accounts", icon: "receipt" },
  { id: "grades", label: "Grades", icon: "bar-chart" },
  { id: "eval", label: "Evaluation of Faculty", icon: "clipboard" },
  { id: "tor", label: "Transcript of Records", icon: "file-text" },
  { id: "checklist", label: "Curriculum Checklist", icon: "check-square" },
  { id: "medical", label: "Medical Record", icon: "heart" },
  { id: "personal", label: "Personal Details", icon: "user" },
  { id: "journal", label: "Journal/Periodical", icon: "book-open" },
  { id: "downloadables", label: "Downloadables / About iSLU", icon: "info" },
];
