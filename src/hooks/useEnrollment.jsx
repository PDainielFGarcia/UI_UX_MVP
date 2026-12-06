import { useState, useEffect, useCallback, createContext, useContext, useMemo } from "react";
import { loadState, saveState } from "../lib/storage";
import {
  demoUsers,
  generateSchedules,
  historyForUser,
  resolveSubjects,
} from "../data/mockData";

const EnrollmentContext = createContext(null);

const RECOMMENDED_BY_STATUS = {
  IRREGULAR: ["GMATH", "IT211", "IT212", "IT212L", "IT311", "IT311L", "IT315", "CFE105A"],
  REGULAR: ["IT211", "IT212", "IT212L", "IT213", "IT213L", "IT311", "IT311L", "CFE105A"],
};

export function EnrollmentProvider({ children }) {
  const [state, setState] = useState(() => {
    const s = loadState();
    if (!s.daysOff) s.daysOff = s.avoidSaturday === false ? [] : ["Sat"];
    if (!s.activeUserId) s.activeUserId = "u1";
    return s;
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  const activeUser = useMemo(
    () => demoUsers.find((u) => u.id === state.activeUserId) || demoUsers[0],
    [state.activeUserId]
  );

  const history = useMemo(() => historyForUser(activeUser), [activeUser]);

  const subjects = useMemo(() => resolveSubjects(history), [history]);

  const student = useMemo(
    () => ({
      id: activeUser.id,
      name: activeUser.name,
      program: activeUser.program,
      yearLevel: activeUser.yearLevel,
      status: activeUser.status,
      maxLoad: activeUser.maxLoad,
      enrollmentPeriod: activeUser.enrollmentPeriod,
      semester: activeUser.semester,
    }),
    [activeUser]
  );

  const update = useCallback((partial) => {
    setState((s) => ({ ...s, ...partial }));
  }, []);

  const switchUser = useCallback((userId) => {
    setState({
      activeUserId: userId,
      selectedSubjectIds: [],
      selectedScheduleId: null,
      customizedSections: null,
      daysOff: ["Sat"],
      preferredTime: "any",
      enrollmentSubmitted: false,
      referenceNumber: null,
      submittedAt: null,
      currentStep: 0,
    });
  }, []);

  const selectedSubjects = useMemo(
    () => subjects.filter((s) => state.selectedSubjectIds.includes(s.id)),
    [subjects, state.selectedSubjectIds]
  );

  const totalUnits = useMemo(
    () => selectedSubjects.reduce((sum, s) => sum + s.units, 0),
    [selectedSubjects]
  );

  const scheduleResult = useMemo(
    () => generateSchedules(state.selectedSubjectIds, state.daysOff || ["Sat"]),
    [state.selectedSubjectIds, state.daysOff]
  );

  const scheduleOptions = scheduleResult.options || [];
  const unplaceableSubjects = scheduleResult.unplaceable || [];

  const toggleSubject = (id) => {
    const sub = subjects.find((s) => s.id === id);
    if (!sub || sub.status === "locked") return;

    setState((s) => {
      const has = s.selectedSubjectIds.includes(id);
      let nextIds;
      if (has) {
        nextIds = s.selectedSubjectIds.filter((x) => x !== id);
      } else {
        const newUnits = subjects
          .filter((x) => s.selectedSubjectIds.includes(x.id) || x.id === id)
          .reduce((sum, x) => sum + x.units, 0);
        if (newUnits > student.maxLoad) return s;
        nextIds = [...s.selectedSubjectIds, id];
      }
      return { ...s, selectedSubjectIds: nextIds, selectedScheduleId: null };
    });
  };

  const useRecommended = () => {
    const pool =
      activeUser.status === "REGULAR"
        ? RECOMMENDED_BY_STATUS.REGULAR
        : RECOMMENDED_BY_STATUS.IRREGULAR;
    const ids = pool.filter((id) => {
      const sub = subjects.find((s) => s.id === id);
      return sub && sub.status !== "locked";
    });
    setState((s) => ({
      ...s,
      selectedSubjectIds: ids,
      selectedScheduleId: null,
    }));
  };

  const selectSchedule = (id) => {
    setState((s) => ({
      ...s,
      selectedScheduleId: id,
      customizedSections: null,
    }));
  };

  const toggleDayOff = (day) => {
    setState((s) => {
      const current = s.daysOff || ["Sat"];
      const has = current.includes(day);
      const next = has ? current.filter((d) => d !== day) : [...current, day];
      if (next.length >= 6) return s;
      return { ...s, daysOff: next, selectedScheduleId: null };
    });
  };

  const submitEnrollment = () => {
    const ref = `SLU-2026-IRR-${String(Math.floor(Math.random() * 90000) + 10000)}`;
    setState((s) => ({
      ...s,
      enrollmentSubmitted: true,
      referenceNumber: ref,
      submittedAt: new Date().toISOString(),
      currentStep: 5,
    }));
  };

  const resetEnrollment = () => {
    setState((s) => ({
      ...s,
      selectedSubjectIds: [],
      selectedScheduleId: null,
      customizedSections: null,
      daysOff: ["Sat"],
      preferredTime: "any",
      enrollmentSubmitted: false,
      referenceNumber: null,
      submittedAt: null,
      currentStep: 0,
    }));
  };

  const value = {
    ...state,
    student,
    subjects,
    demoUsers,
    activeUser,
    scheduleOptions,
    unplaceableSubjects,
    selectedSubjects,
    totalUnits,
    update,
    switchUser,
    toggleSubject,
    useRecommended,
    selectSchedule,
    toggleDayOff,
    submitEnrollment,
    resetEnrollment,
  };

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollment() {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) throw new Error("useEnrollment must be used within EnrollmentProvider");
  return ctx;
}
