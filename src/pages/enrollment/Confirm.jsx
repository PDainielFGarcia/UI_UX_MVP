import { useEnrollment } from "../../hooks/useEnrollment";
import { subjects } from "../../data/mockData";
import { Icon } from "../../lib/icons";
import StepHeader from "./StepHeader";

export default function Confirm() {
  const {
    selectedSubjects,
    totalUnits,
    student,
    scheduleOptions,
    selectedScheduleId,
    update,
    submitEnrollment,
    enrollmentSubmitted,
  } = useEnrollment();

  const schedule =
    scheduleOptions.find((o) => o.id === (selectedScheduleId || scheduleOptions[0]?.id)) ||
    scheduleOptions[0];

  if (!schedule) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-600 mb-4">No schedule selected.</p>
        <button
          onClick={() => update({ currentStep: 3 })}
          className="bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-semibold"
        >
          ← Back to Choose Schedule
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <StepHeader
        current={4}
        title="Review and confirm"
        subtitle="Check your subjects, schedule, and estimated assessment."
        breadcrumbs="Home / Online Enrollment / Review and confirm"
      />

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="grid" className="w-4 h-4" />
          Enrollment Summary
        </div>
        <div className="p-4 text-sm">
          <p className="font-semibold text-slate-900">
            {student.name} · {student.program} · {student.yearLevel}
          </p>
          <p className="text-slate-500 text-xs mt-0.5">
            First Semester, 2026–2027 · Irregular student
          </p>
          <p className="mt-3 font-medium text-slate-800">
            Selected: {selectedSubjects.length} subjects | {totalUnits} units
          </p>
          <p className="text-blue-800 font-semibold mt-1">
            Option {schedule.id} · {schedule.name}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="grid" className="w-4 h-4" />
          Class Schedule
        </div>
        <div className="table-scroll">
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="text-left px-3 py-2 font-semibold">Class Code</th>
                <th className="text-left px-3 py-2 font-semibold">Course</th>
                <th className="text-left px-3 py-2 font-semibold">Description</th>
                <th className="text-left px-3 py-2 font-semibold">Units</th>
                <th className="text-left px-3 py-2 font-semibold">Days</th>
                <th className="text-left px-3 py-2 font-semibold">Time</th>
                <th className="text-left px-3 py-2 font-semibold">Room</th>
                <th className="text-left px-3 py-2 font-semibold">Instructor</th>
                <th className="text-left px-3 py-2 font-semibold">Slots</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.sections.map((sec) => {
                const sub = subjects.find((s) => s.id === sec.subjectId);
                return (
                  <tr key={sec.classCode} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5">{sec.classCode}</td>
                    <td className="px-3 py-2.5 font-semibold">{sub?.code || sec.subjectId}</td>
                    <td className="px-3 py-2.5">{sub?.title || "—"}</td>
                    <td className="px-3 py-2.5">{sub?.units ?? "—"}</td>
                    <td className="px-3 py-2.5">{sec.days}</td>
                    <td className="px-3 py-2.5">{sec.time}</td>
                    <td className="px-3 py-2.5">{sec.room}</td>
                    <td className="px-3 py-2.5">{sec.instructor}</td>
                    <td className="px-3 py-2.5 text-emerald-700">{sec.slots}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 text-sm font-semibold">
          Selected Sections
        </div>
        <div className="divide-y divide-slate-100">
          {schedule.sections.map((sec) => {
            const sub = subjects.find((s) => s.id === sec.subjectId);
            return (
              <div key={sec.classCode} className="p-3">
                <p className="font-semibold text-slate-900 text-sm">
                  {sub?.code || sec.subjectId} · {sub?.title}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {sub?.units} units · {sec.days} · {sec.time}
                </p>
                <p className="text-xs text-slate-500">
                  {sec.room} · {sec.instructor} · {sec.slots} slots left
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sticky bottom-20 lg:bottom-4 shadow-sm">
        <button
          onClick={() => update({ currentStep: 3 })}
          className="text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded-md order-2 sm:order-1"
        >
          ← Back
        </button>
        {enrollmentSubmitted ? (
          <button
            onClick={() => update({ currentStep: 5 })}
            className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-6 py-2.5 rounded-md text-sm order-1 sm:order-2"
          >
            Back to submission
          </button>
        ) : (
          <button
            onClick={submitEnrollment}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-md text-sm order-1 sm:order-2"
          >
            Confirm Enrollment
          </button>
        )}
      </div>
    </div>
  );
}
