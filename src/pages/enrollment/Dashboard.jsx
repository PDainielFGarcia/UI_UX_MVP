import { useEnrollment } from "../../hooks/useEnrollment";
import { Icon } from "../../lib/icons";
import StepHeader from "./StepHeader";

export default function Dashboard() {
  const {
    student,
    subjects,
    update,
    enrollmentSubmitted,
    referenceNumber,
    totalUnits,
    selectedSubjects,
    resetEnrollment,
  } = useEnrollment();

  const retakes = subjects.filter((s) => s.status === "failed");
  const incompletes = subjects.filter((s) => s.status === "incomplete");
  const needsRetake = retakes.length + incompletes.length > 0;
  const retakeSummary = [
    retakes.length
      ? `${retakes.length} failed subject${retakes.length > 1 ? "s" : ""} (${retakes.map((s) => s.code).join(", ")})`
      : null,
    incompletes.length
      ? `${incompletes.length} unfinished subject${incompletes.length > 1 ? "s" : ""} (${incompletes.map((s) => s.code).join(", ")})`
      : null,
  ]
    .filter(Boolean)
    .join(" and ");

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <StepHeader
        current={0}
        title="Student Online Enrollment"
        subtitle="Enroll online, with guidance at every step."
        breadcrumbs="Home / Online Enrollment"
      />

      {enrollmentSubmitted ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
          <p className="font-semibold text-emerald-900 text-sm flex items-center gap-2">
            <Icon name="check" className="w-4 h-4" />
            Enrollment request submitted
          </p>
          <p className="text-sm text-emerald-800 mt-1">
            Reference <span className="font-mono font-bold">{referenceNumber}</span>
            {" · "}
            {selectedSubjects.length} subjects · {totalUnits} units · Pending adviser approval
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => update({ currentStep: 5 })}
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-3 py-1.5 rounded-md"
            >
              View submission
            </button>
            <button
              onClick={() => update({ currentStep: 6 })}
              className="bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-3 py-1.5 rounded-md"
            >
              View My Schedule
            </button>
            <button
              onClick={() => {
                if (window.confirm("Clear this enrollment and start over?")) resetEnrollment();
              }}
              className="border border-slate-300 text-slate-700 hover:bg-white text-sm font-semibold px-3 py-1.5 rounded-md"
            >
              Start new enrollment
            </button>
          </div>
        </div>
      ) : needsRetake ? (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4 mb-4 flex gap-3">
          <Icon name="alert" className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 text-sm">Retake requirements</p>
            <p className="text-sm text-amber-700 mt-0.5">
              You have {retakeSummary} that must be retaken.
            </p>
          </div>
        </div>
      ) : null}

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="grid" className="w-4 h-4" />
          Enrollment Status
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wide bg-rose-100 text-rose-700 px-2 py-0.5 rounded">
              {student.status}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wide bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
              {enrollmentSubmitted ? "REQUEST SUBMITTED" : "ENROLLMENT OPEN"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Student</p>
              <p className="font-semibold text-slate-900">{student.name}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Program</p>
              <p className="font-semibold text-slate-900">{student.program}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Year Level</p>
              <p className="font-semibold text-slate-900">{student.yearLevel}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Enrollment Period</p>
              <p className="font-semibold text-slate-900">{student.enrollmentPeriod}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Maximum load</p>
              <p className="font-semibold text-slate-900">{student.maxLoad} units</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-0.5">Units Selected</p>
              <p className="font-semibold text-slate-900">
                {totalUnits} / {student.maxLoad}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-4">
            Your adviser will review your selected subjects and schedule before enrollment becomes official.
          </p>
        </div>
      </div>

      {!enrollmentSubmitted && (
        <>
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-6">
            <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
              <Icon name="check" className="w-4 h-4" />
              Before you begin
            </div>
            <ol className="p-4 space-y-2 text-sm text-slate-700 list-decimal list-inside">
              <li>Select failed and unfinished subjects to retake.</li>
              <li>Check prerequisites and choose eligible curriculum subjects.</li>
              <li>Compare conflict-free schedules and review your assessment.</li>
            </ol>
          </div>

          <p className="text-xs text-slate-500 mb-6">
            Need help? Contact your program adviser or the University Registrar for load adjustments and subject concerns.
          </p>

          <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sticky bottom-20 lg:bottom-4 shadow-sm">
            <p className="text-xs text-slate-500">
              FIRST SEMESTER, 2026–2027 · Online enrollment for irregular students
            </p>
            <button
              onClick={() => update({ currentStep: 1 })}
              className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-2.5 rounded-md text-sm flex items-center justify-center gap-2 transition-colors"
            >
              Start Enrollment
              <Icon name="chevron-right" className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
