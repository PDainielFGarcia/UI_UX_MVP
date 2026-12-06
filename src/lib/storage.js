const KEY = "islu-enrollment-mvp";

const defaults = {
  activeUserId: "u1",
  selectedSubjectIds: [],
  selectedScheduleId: null,
  customizedSections: null,
  daysOff: ["Sat"],
  preferredTime: "any",
  enrollmentSubmitted: false,
  referenceNumber: null,
  submittedAt: null,
  currentStep: 0,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaults };
    const parsed = { ...defaults, ...JSON.parse(raw) };
    if (!parsed.daysOff) {
      parsed.daysOff = parsed.avoidSaturday === false ? [] : ["Sat"];
    }
    if (!parsed.activeUserId) parsed.activeUserId = "u1";
    return parsed;
  } catch {
    return { ...defaults };
  }
}

export function saveState(partial) {
  const current = loadState();
  const next = { ...current, ...partial };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearEnrollment() {
  localStorage.removeItem(KEY);
}
