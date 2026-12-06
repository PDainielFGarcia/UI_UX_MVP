import { useState, useEffect } from "react";
import { useEnrollment } from "../../hooks/useEnrollment";
import { Icon } from "../../lib/icons";
import StepHeader from "./StepHeader";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

function parseTime(t) {
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return 8;
  let h = parseInt(m[1], 10);
  if (m[3].toUpperCase() === "PM" && h !== 12) h += 12;
  if (m[3].toUpperCase() === "AM" && h === 12) h = 0;
  return h;
}

function dayMatches(daysStr, dayLabel) {
  const d = (daysStr || "").toUpperCase().replace(/\s/g, "");
  if (d === "MWF" || d.includes("MWF")) return ["Mon", "Wed", "Fri"].includes(dayLabel);
  if (d === "TTH" || d.includes("TTH")) return ["Tue", "Thu"].includes(dayLabel);
  if (d === "W") return dayLabel === "Wed";
  if (d === "F") return dayLabel === "Fri";
  if (d === "T") return dayLabel === "Tue";
  if (d === "TH") return dayLabel === "Thu";
  if (d === "M") return dayLabel === "Mon";
  return false;
}

export default function ChooseSchedule() {
  const {
    scheduleOptions,
    unplaceableSubjects,
    selectedScheduleId,
    selectSchedule,
    totalUnits,
    student,
    update,
    daysOff,
    toggleDayOff,
    selectedSubjects,
  } = useEnrollment();
  const [showPrefs, setShowPrefs] = useState(true);

  useEffect(() => {
    if (scheduleOptions.length > 0 && !scheduleOptions.find((o) => o.id === selectedScheduleId)) {
      selectSchedule(scheduleOptions[0].id);
    }
  }, [scheduleOptions, selectedScheduleId, selectSchedule]);

  const active =
    scheduleOptions.find((o) => o.id === selectedScheduleId) || scheduleOptions[0] || null;

  const offList = daysOff || ["Sat"];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <StepHeader
        current={3}
        title="Smart schedule suggestions"
        subtitle="Build a class schedule that works for you."
        breadcrumbs="Home / Online Enrollment / Smart schedule suggestions"
      />

      {unplaceableSubjects?.length > 0 && (
        <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 mb-4">
          <p className="font-semibold text-rose-900 text-sm">
            Some subjects cannot fit your day-off preferences
          </p>
          <p className="text-sm text-rose-800 mt-1">
            No available sections for:{" "}
            <span className="font-semibold">{unplaceableSubjects.join(", ")}</span>.
            Uncheck a day off below, or remove these subjects, to get schedules that include them.
          </p>
        </div>
      )}

      {/* Preferences always available — even when no schedules match */}
      <div className="mb-4">
        <button
          onClick={() => setShowPrefs(!showPrefs)}
          className="bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Icon name="filter" className="w-4 h-4" />
          {showPrefs ? "Hide preferences" : "Filter preferences"}
        </button>
        {(showPrefs || scheduleOptions.length === 0) && (
          <div className="mt-3 bg-white border border-slate-200 rounded-lg p-4 max-w-md space-y-3">
            <p className="text-sm font-semibold text-slate-800">Days off (no classes)</p>
            <p className="text-xs text-slate-500">
              Select any days you want free. Schedules that place a class on those days are excluded.
              Adjust these anytime — results update immediately.
            </p>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((d) => {
                const on = offList.includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDayOff(d)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${
                      on
                        ? "bg-blue-800 text-white border-blue-800"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500">
              Active day off: {offList.length ? offList.join(", ") : "None"}
            </p>
          </div>
        )}
      </div>

      {scheduleOptions.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center mb-4">
          <p className="font-semibold text-amber-900">No conflict-free schedules found</p>
          <p className="text-sm text-amber-800 mt-1">
            {unplaceableSubjects?.length
              ? "Every selected subject conflicts with your day-off choices, or sections overlap. Adjust days off above, or change your subject selection."
              : "Try removing a subject, or uncheck some day-off preferences above."}
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            <button
              onClick={() => update({ currentStep: 1 })}
              className="bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-md"
            >
              ← Adjust subjects
            </button>
          </div>
        </div>
      ) : (
        <>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            We found {scheduleOptions.length} conflict-free schedule
            {scheduleOptions.length !== 1 ? "s" : ""} for your selected subjects
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Compare options, then select the schedule you prefer.
            {offList.length > 0
              ? ` Day off: ${offList.join(", ")}.`
              : " No day-off preference set."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
            {scheduleOptions.map((opt) => {
              const selected = (selectedScheduleId || scheduleOptions[0]?.id) === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => selectSchedule(opt.id)}
                  className={`text-left rounded-lg border-2 p-4 transition-all ${
                    selected
                      ? "border-blue-600 bg-blue-50/50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      Option {opt.id} · {opt.name}
                    </p>
                    {selected && (
                      <span className="text-xs font-semibold text-emerald-700 flex items-center gap-0.5">
                        <Icon name="check" className="w-3.5 h-3.5" /> Selected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-emerald-700 font-medium mt-1">
                    {opt.units} units · {opt.conflicts} conflicts
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {opt.days} days · {opt.timeRange}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 italic">Why: {opt.why}</p>
                  <p className="text-xs text-blue-700 mt-2 font-medium">Tap to preview this schedule</p>
                </button>
              );
            })}
          </div>

          {active && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
              <div className="xl:col-span-2 bg-white rounded-lg border border-slate-200 overflow-hidden">
                <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
                  <Icon name="grid" className="w-4 h-4" />
                  Weekly View · Option {active.id} · {active.name}
                </div>
                <div className="table-scroll p-2">
                  <div className="min-w-[600px]">
                    <div className="grid grid-cols-7 text-xs font-semibold text-slate-600 border-b">
                      <div className="p-2"></div>
                      {DAYS.map((d) => (
                        <div
                          key={d}
                          className={`p-2 text-center ${offList.includes(d) ? "bg-slate-100 text-slate-400" : ""}`}
                        >
                          {d}
                          {offList.includes(d) && (
                            <span className="block text-[9px] font-normal">off</span>
                          )}
                        </div>
                      ))}
                    </div>
                    {HOURS.map((h) => (
                      <div key={h} className="grid grid-cols-7 border-b border-slate-100 min-h-[36px]">
                        <div className="p-1 text-[10px] text-slate-400 text-right pr-2">
                          {h > 12 ? `${h - 12} PM` : h === 12 ? "12 PM" : `${h} AM`}
                        </div>
                        {DAYS.map((d) => {
                          const block = active.sections.find((sec) => {
                            const start = parseTime(sec.time);
                            return dayMatches(sec.days, d) && start === h;
                          });
                          return (
                            <div key={d} className={`p-0.5 ${offList.includes(d) ? "bg-slate-50" : ""}`}>
                              {block && (
                                <div className="bg-blue-700 text-white text-[10px] leading-tight rounded px-1 py-0.5 truncate">
                                  {block.subjectId} · {block.room}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hidden xl:block bg-white rounded-lg border border-slate-200 overflow-hidden h-fit">
                <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
                  <Icon name="settings" className="w-4 h-4" />
                  Schedule Preferences
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">Days off</p>
                    <div className="flex flex-wrap gap-1.5">
                      {DAYS.map((d) => {
                        const on = offList.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => toggleDayOff(d)}
                            className={`px-2 py-1 rounded text-xs font-medium border ${
                              on
                                ? "bg-blue-800 text-white border-blue-800"
                                : "bg-slate-50 text-slate-600 border-slate-200"
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded px-3 py-2 text-xs">
                    Active: {offList.length ? offList.join(", ") : "None"}
                  </div>
                  <p className="text-xs text-slate-500">
                    Schedules are generated from section offerings and checked for time conflicts and your day-off choices.
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sticky bottom-20 lg:bottom-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => update({ currentStep: 2 })}
            className="text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded-md"
          >
            ← Back
          </button>
          <p className="text-sm font-semibold text-slate-800">
            Units: {totalUnits} / {student.maxLoad}
          </p>
        </div>
        <button
          disabled={!active}
          onClick={() => {
            if (!selectedScheduleId && scheduleOptions[0]) selectSchedule(scheduleOptions[0].id);
            update({ currentStep: 4 });
          }}
          className="bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold px-5 py-2.5 rounded-md text-sm flex items-center justify-center gap-2"
        >
          Select This Schedule
          <Icon name="chevron-right" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
