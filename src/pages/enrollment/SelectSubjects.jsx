import { useState } from "react";
import { useEnrollment } from "../../hooks/useEnrollment";
import { academicHistory } from "../../data/mockData";
import { Icon } from "../../lib/icons";
import StepHeader from "./StepHeader";

const FILTERS = [
  { id: "retake", label: "Failed Subjects · RE-TAKE" },
  { id: "incomplete", label: "Unfinished / INC / Dropped" },
  { id: "next", label: "Next Subjects in My Curriculum" },
  { id: "all", label: "All" },
];

function prereqLabel(prereqs) {
  if (!prereqs || prereqs.length === 0) return { text: "None", ok: true };
  const parts = prereqs.map((p) => {
    const st = academicHistory[p];
    if (st === "passed") return { code: p, st: "Passed", ok: true };
    if (st === "failed") return { code: p, st: "Failed", ok: false };
    if (st === "incomplete") return { code: p, st: "INC", ok: false };
    return { code: p, st: "Not taken", ok: false };
  });
  const allOk = parts.every((x) => x.ok);
  return {
    text: parts.map((x) => `${x.code} · ${x.st}`).join(", "),
    ok: allOk,
    parts,
  };
}

export default function SelectSubjects() {
  const {
    subjects,
    selectedSubjectIds,
    totalUnits,
    student,
    toggleSubject,
    useRecommended,
    update,
  } = useEnrollment();
  const [filter, setFilter] = useState("all");

  const filtered = subjects.filter((s) => {
    if (filter === "all") return true;
    return s.category === filter;
  });

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <StepHeader
        current={1}
        title="Select subjects"
        subtitle="Choose eligible subjects from your curriculum. Locked subjects cannot be selected."
        breadcrumbs="Home / Online Enrollment / Select subjects"
      />

      <div className="flex flex-wrap gap-2 mb-3">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`text-xs sm:text-sm px-3 py-1.5 rounded-md font-medium transition-colors ${
              filter === f.id
                ? "bg-blue-800 text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <p className="text-xs text-slate-500">
          Recommended load: 16.5 units (retakes + eligible 3rd-year subjects). Prerequisites checked live.
        </p>
        <button
          onClick={useRecommended}
          className="bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-md whitespace-nowrap"
        >
          Use recommended load (16.5 units)
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="grid" className="w-4 h-4" />
          Available Subjects
        </div>

        {/* Desktop table */}
        <div className="hidden md:block table-scroll">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="w-10 px-3 py-2.5"></th>
                <th className="text-left px-3 py-2.5 font-semibold">Course Number</th>
                <th className="text-left px-3 py-2.5 font-semibold">Description</th>
                <th className="text-left px-3 py-2.5 font-semibold">Units</th>
                <th className="text-left px-3 py-2.5 font-semibold">Year/Sem</th>
                <th className="text-left px-3 py-2.5 font-semibold">Prerequisite</th>
                <th className="text-left px-3 py-2.5 font-semibold">Status / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => {
                const selected = selectedSubjectIds.includes(s.id);
                const locked = s.status === "locked";
                const pr = prereqLabel(s.prerequisites);
                return (
                  <tr
                    key={s.id}
                    className={`${locked ? "bg-slate-50 opacity-75" : selected ? "bg-blue-50/50" : "hover:bg-slate-50"}`}
                  >
                    <td className="px-3 py-3">
                      <button
                        disabled={locked}
                        onClick={() => toggleSubject(s.id)}
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                          locked
                            ? "border-slate-300 bg-slate-100 cursor-not-allowed"
                            : selected
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-300 hover:border-blue-500"
                        }`}
                      >
                        {selected && <Icon name="check" className="w-3.5 h-3.5" />}
                        {locked && <Icon name="lock" className="w-3 h-3 text-slate-400" />}
                      </button>
                    </td>
                    <td className="px-3 py-3 font-semibold text-slate-900">{s.code}</td>
                    <td className="px-3 py-3 text-slate-700">{s.title}</td>
                    <td className="px-3 py-3">{s.units}</td>
                    <td className="px-3 py-3">{s.yearSem}</td>
                    <td className={`px-3 py-3 ${pr.ok ? "text-slate-600" : "text-rose-600 font-medium"}`}>
                      {pr.text}
                    </td>
                    <td className="px-3 py-3">
                      {locked ? (
                        <span className="inline-flex items-center gap-1 text-rose-600 text-xs font-medium">
                          <Icon name="lock" className="w-3 h-3" /> Locked
                          <span className="text-slate-500 font-normal">· {s.tag}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-medium">
                          <Icon name="check" className="w-3 h-3" /> Eligible
                          {s.tag && <span className="text-slate-500 font-normal">· {s.tag}</span>}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-slate-100">
          {filtered.map((s) => {
            const selected = selectedSubjectIds.includes(s.id);
            const locked = s.status === "locked";
            const pr = prereqLabel(s.prerequisites);
            return (
              <div
                key={s.id}
                className={`p-4 ${locked ? "opacity-70" : ""} ${selected ? "bg-blue-50/40" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <button
                    disabled={locked}
                    onClick={() => toggleSubject(s.id)}
                    className={`w-8 h-8 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                      locked
                        ? "border-slate-300 bg-slate-100"
                        : selected
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-300"
                    }`}
                  >
                    {selected && <Icon name="check" className="w-4 h-4" />}
                    {locked && <Icon name="lock" className="w-3.5 h-3.5 text-slate-400" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900">{s.code}</p>
                    <p className="text-sm text-slate-700">{s.title}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {s.units} units · Year/Sem {s.yearSem}
                    </p>
                    <p className={`text-xs mt-0.5 ${pr.ok ? "text-slate-500" : "text-rose-600"}`}>
                      Prerequisite: {pr.text}
                    </p>
                    <div className="mt-1.5">
                      {locked ? (
                        <span className="inline-flex items-center gap-1 text-rose-600 text-xs font-medium">
                          <Icon name="lock" className="w-3 h-3" /> Locked · {s.tag}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-medium">
                          <Icon name="check" className="w-3 h-3" /> Eligible
                          {s.status === "failed" && " · RE-TAKE"}
                          {s.status === "incomplete" && " · INC"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sticky bottom-20 lg:bottom-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => update({ currentStep: 0 })}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded border border-slate-200"
          >
            ← Back
          </button>
          <p className="text-sm font-semibold text-slate-800">
            Units: {totalUnits} / {student.maxLoad}
          </p>
        </div>
        <button
          disabled={selectedSubjectIds.length === 0}
          onClick={() => update({ currentStep: 2 })}
          className="bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold px-5 py-2.5 rounded-md text-sm flex items-center justify-center gap-2"
        >
          Next: Review Prerequisites
          <Icon name="chevron-right" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
