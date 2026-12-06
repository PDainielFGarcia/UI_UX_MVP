import { useEnrollment } from "../../hooks/useEnrollment";
import { subjects } from "../../data/mockData";
import { Icon } from "../../lib/icons";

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

export default function ViewSchedule() {
  const {
    student,
    selectedSubjects,
    totalUnits,
    scheduleOptions,
    selectedScheduleId,
    referenceNumber,
    enrollmentSubmitted,
    update,
  } = useEnrollment();

  const schedule =
    scheduleOptions.find((o) => o.id === selectedScheduleId) || scheduleOptions[0] || null;

  if (!schedule) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-600 mb-4">No schedule available yet.</p>
        <button
          onClick={() => update({ currentStep: enrollmentSubmitted ? 5 : 0 })}
          className="bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-semibold"
        >
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <p className="text-xs text-slate-500 mb-2">Home / Online Enrollment / My Schedule</p>
      <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">My Schedule</h1>
      <p className="text-sm text-slate-600 mb-4">
        {student.name} · {selectedSubjects.length} subjects · {totalUnits} units
        {referenceNumber ? ` · Ref ${referenceNumber}` : ""}
      </p>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="calendar" className="w-4 h-4" />
          Option {schedule.id} · {schedule.name} · {schedule.timeRange}
        </div>
        <div className="table-scroll p-2">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-7 text-xs font-semibold text-slate-600 border-b">
              <div className="p-2"></div>
              {DAYS.map((d) => (
                <div key={d} className="p-2 text-center">{d}</div>
              ))}
            </div>
            {HOURS.map((h) => (
              <div key={h} className="grid grid-cols-7 border-b border-slate-100 min-h-[36px]">
                <div className="p-1 text-[10px] text-slate-400 text-right pr-2">
                  {h > 12 ? `${h - 12} PM` : h === 12 ? "12 PM" : `${h} AM`}
                </div>
                {DAYS.map((d) => {
                  const block = schedule.sections.find((sec) => {
                    const start = parseTime(sec.time);
                    return dayMatches(sec.days, d) && start === h;
                  });
                  return (
                    <div key={d} className="p-0.5">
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

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 text-sm font-semibold">Class List</div>
        <div className="table-scroll">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="text-left px-3 py-2">Course</th>
                <th className="text-left px-3 py-2">Days</th>
                <th className="text-left px-3 py-2">Time</th>
                <th className="text-left px-3 py-2">Room</th>
                <th className="text-left px-3 py-2">Instructor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.sections.map((sec) => {
                const sub = subjects.find((s) => s.id === sec.subjectId);
                return (
                  <tr key={sec.classCode}>
                    <td className="px-3 py-2.5 font-semibold">
                      {sub?.code || sec.subjectId}
                      <span className="block text-xs font-normal text-slate-500">{sub?.title}</span>
                    </td>
                    <td className="px-3 py-2.5">{sec.days}</td>
                    <td className="px-3 py-2.5">{sec.time}</td>
                    <td className="px-3 py-2.5">{sec.room}</td>
                    <td className="px-3 py-2.5">{sec.instructor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => update({ currentStep: enrollmentSubmitted ? 5 : 0 })}
          className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-2.5 rounded-md text-sm"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
