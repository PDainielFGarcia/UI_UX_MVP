import { useEnrollment } from "../../hooks/useEnrollment";
import { academicHistory } from "../../data/mockData";
import { Icon } from "../../lib/icons";
import StepHeader from "./StepHeader";

export default function ReviewPrerequisites() {
  const { selectedSubjects, totalUnits, student, update } = useEnrollment();

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <StepHeader
        current={2}
        title="Prerequisite checker"
        subtitle="Check your requirements before choosing sections."
        breadcrumbs="Home / Online Enrollment / Prerequisite checker"
      />

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="check" className="w-4 h-4" />
          Prerequisite Review
        </div>
        <div className="p-4">
          <p className="text-sm text-slate-600 mb-4">
            Your eligible subjects are ready. Retakes are allowed; advanced subjects stay locked until their prerequisites are passed.
          </p>

          <div className="space-y-3">
            {selectedSubjects.map((s) => {
              const prereqs = s.prerequisites || [];
              return (
                <div
                  key={s.id}
                  className="border border-slate-200 rounded-lg p-3 sm:p-4 bg-slate-50/50"
                >
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    {s.code} · {s.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm">
                    {prereqs.length === 0 ? (
                      <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                        No prerequisite
                      </span>
                    ) : (
                      prereqs.map((p) => {
                        const st = academicHistory[p] || "not_taken";
                        const label =
                          st === "passed"
                            ? "Passed"
                            : st === "failed"
                            ? "Failed"
                            : st === "incomplete"
                            ? "INC"
                            : "Not taken";
                        const cls =
                          st === "passed"
                            ? "bg-emerald-100 text-emerald-800"
                            : st === "failed" || st === "incomplete"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-slate-200 text-slate-700";
                        return (
                          <span key={p} className={`px-2 py-0.5 rounded font-medium ${cls}`}>
                            {p} · {label}
                          </span>
                        );
                      })
                    )}
                    <Icon name="chevron-right" className="w-3.5 h-3.5 text-slate-400" />
                    <span
                      className={`px-2 py-0.5 rounded font-medium ${
                        s.status === "failed"
                          ? "bg-rose-100 text-rose-700"
                          : s.status === "incomplete"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {s.code} ·{" "}
                      {s.status === "failed"
                        ? "Failed · Retake"
                        : s.status === "incomplete"
                        ? "INC / unfinished"
                        : "Not yet taken"}
                    </span>
                  </div>
                  <p className="text-emerald-700 text-xs sm:text-sm font-medium mt-2 flex items-center gap-1">
                    <Icon name="check" className="w-3.5 h-3.5" />
                    You can enroll in this subject
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sticky bottom-20 lg:bottom-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => update({ currentStep: 1 })}
            className="text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded-md"
          >
            ← Back
          </button>
          <p className="text-sm font-semibold text-slate-800">
            Units: {totalUnits} / {student.maxLoad}
          </p>
        </div>
        <button
          onClick={() => update({ currentStep: 3 })}
          className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-2.5 rounded-md text-sm flex items-center justify-center gap-2"
        >
          Next: Choose Schedule
          <Icon name="chevron-right" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
