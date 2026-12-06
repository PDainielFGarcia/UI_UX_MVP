import { useEnrollment } from "../../hooks/useEnrollment";
import { subjects as allSubjects } from "../../data/mockData";
import { Icon } from "../../lib/icons";

function openRegistrationPdf({ student, selectedSubjects, schedule, referenceNumber, submittedAt, totalUnits }) {
  const dateStr = submittedAt
    ? new Date(submittedAt).toLocaleString("en-US", {
        month: "long", day: "numeric", year: "numeric",
        hour: "numeric", minute: "2-digit",
      })
    : "—";

  const rows = (schedule?.sections || [])
    .map((sec) => {
      const sub = selectedSubjects.find((s) => s.id === sec.subjectId)
        || allSubjects.find((s) => s.id === sec.subjectId);
      return `<tr>
        <td>${sec.classCode}</td>
        <td>${sub?.code || sec.subjectId}</td>
        <td>${sub?.title || ""}</td>
        <td>${sub?.units ?? ""}</td>
        <td>${sec.days}</td>
        <td>${sec.time}</td>
        <td>${sec.room}</td>
        <td>${sec.instructor}</td>
      </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8"/>
<title>Registration Form — ${referenceNumber || "draft"}</title>
<style>
  body { font-family: system-ui, sans-serif; color: #0f172a; padding: 32px; max-width: 900px; margin: 0 auto; }
  h1 { font-size: 18px; margin: 0 0 4px; }
  h2 { font-size: 13px; margin: 20px 0 8px; color: #0f2744; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
  .muted { color: #64748b; font-size: 12px; }
  .badge { display: inline-block; background: #fef3c7; color: #92400e; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 8px; }
  th, td { border: 1px solid #e2e8f0; padding: 6px 8px; text-align: left; }
  th { background: #f1f5f9; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; font-size: 13px; }
  .label { color: #64748b; font-size: 11px; }
  @media print {
    body { padding: 12px; }
    .no-print { display: none; }
  }
</style>
</head><body>
  <div class="no-print" style="margin-bottom:16px;">
    <button onclick="window.print()" style="background:#1e3a5f;color:#fff;border:0;padding:8px 16px;border-radius:6px;font-weight:600;cursor:pointer;">
      Print / Save as PDF
    </button>
    <button onclick="window.close()" style="margin-left:8px;padding:8px 16px;border-radius:6px;border:1px solid #cbd5e1;cursor:pointer;">Close</button>
  </div>
  <h1>SAINT LOUIS UNIVERSITY</h1>
  <p class="muted">iSLU Student Portal — Enrollment Registration Form</p>
  <p style="margin:12px 0;"><span class="badge">Pending Adviser/Dean Approval</span></p>
  <div class="grid">
    <div><div class="label">Reference number</div><strong>${referenceNumber || "—"}</strong></div>
    <div><div class="label">Submitted</div>${dateStr}</div>
    <div><div class="label">Student</div>${student.name}</div>
    <div><div class="label">Program / Year</div>${student.program} · ${student.yearLevel}</div>
    <div><div class="label">Status</div>IRREGULAR / REGULAR · ${student.status}</div>
    <div><div class="label">Load</div>${selectedSubjects.length} subjects · ${totalUnits} units</div>
    <div><div class="label">Schedule option</div>Option ${schedule?.id || "—"} · ${schedule?.name || "—"}</div>
    <div><div class="label">Semester</div>First Semester, 2026–2027</div>
  </div>
  <h2>Class schedule</h2>
  <table>
    <thead>
      <tr>
        <th>Class Code</th><th>Course</th><th>Description</th><th>Units</th>
        <th>Days</th><th>Time</th><th>Room</th><th>Instructor</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="muted" style="margin-top:24px;">
    System-generated enrollment request. Official enrollment is subject to adviser/dean approval and payment posting.<br/>
    iSLU · Saint Louis University
  </p>
  <script>setTimeout(function(){ window.print(); }, 300);</script>
</body></html>`;

  const w = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
  if (!w) {
    alert("Please allow pop-ups to download/print the registration form as PDF.");
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

export default function Success() {
  const {
    student,
    selectedSubjects,
    totalUnits,
    referenceNumber,
    submittedAt,
    scheduleOptions,
    selectedScheduleId,
    resetEnrollment,
    update,
  } = useEnrollment();

  const schedule =
    scheduleOptions.find((o) => o.id === selectedScheduleId) || scheduleOptions[0] || null;

  const dateStr = submittedAt
    ? new Date(submittedAt).toLocaleString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "—";

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <p className="text-xs text-slate-500 mb-2">Home / Online Enrollment / Enrollment submitted</p>
      <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Enrollment submitted</h1>
      <p className="text-sm text-slate-600 mt-1 mb-5">
        Your enrollment request is now with your adviser.
      </p>

      <div className="bg-white rounded-lg border border-slate-200 p-3 mb-4">
        <div className="flex gap-1">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-1.5 flex-1 rounded-full bg-emerald-500" />
          ))}
        </div>
        <p className="text-xs text-emerald-700 font-medium mt-2 text-center">All steps submitted</p>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 flex items-center gap-2 text-sm font-semibold">
          <Icon name="check" className="w-4 h-4" />
          Enrollment Request Submitted
        </div>
        <div className="p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <Icon name="check" className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">Enrollment submitted!</h2>
          <p className="text-sm text-slate-600 mb-4">
            Your request has been sent to your program adviser. You are not officially enrolled yet.
          </p>
          <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Pending Adviser/Dean Approval
          </span>
          <div className="text-left max-w-sm mx-auto space-y-1">
            <p className="text-xs text-slate-500">Reference number</p>
            <p className="text-lg font-bold text-slate-900 tracking-wide">
              {referenceNumber || "SLU-2026-IRR-001284"}
            </p>
            <p className="text-xs text-slate-500">Submitted {dateStr}</p>
          </div>
          <div className="mt-4 bg-slate-50 rounded-lg p-3 text-left text-sm">
            <p className="font-semibold text-slate-900">{student.name}</p>
            <p className="text-slate-600 text-xs">
              {student.program} · {student.yearLevel} · First Semester 2026–2027
            </p>
            <p className="text-slate-700 mt-1">
              {selectedSubjects.length} subjects · {totalUnits} units
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 mt-5 justify-center">
            <button
              type="button"
              onClick={() =>
                openRegistrationPdf({
                  student,
                  selectedSubjects,
                  schedule,
                  referenceNumber,
                  submittedAt,
                  totalUnits,
                })
              }
              className="bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2.5 rounded-md flex items-center justify-center gap-2"
            >
              <Icon name="download" className="w-4 h-4" />
              Download Registration Form (PDF)
            </button>
            <button
              type="button"
              onClick={() => update({ currentStep: 6 })}
              className="bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2.5 rounded-md"
            >
              View My Schedule
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden mb-4">
        <div className="bg-[#0f2744] text-white px-4 py-2.5 text-sm font-semibold">
          Enrollment Progress
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
          {[
            { n: 1, label: "Submitted", sub: "Request received", done: true },
            { n: 2, label: "Adviser Approval", sub: "Awaiting adviser / dean", active: true },
            { n: 3, label: "Payment", sub: "After approval" },
            { n: 4, label: "Officially Enrolled", sub: "After payment posting" },
          ].map((s) => (
            <div key={s.n}>
              <div
                className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-sm font-bold ${
                  s.done
                    ? "bg-emerald-500 text-white"
                    : s.active
                    ? "bg-amber-400 text-slate-900"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {s.done ? <Icon name="check" className="w-4 h-4" /> : s.n}
              </div>
              <p className="font-semibold mt-1.5 text-slate-800">{s.label}</p>
              <p className="text-slate-500">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Review past steps after enrolling */}
      <div className="bg-white rounded-lg border border-slate-200 p-4 mb-4">
        <p className="text-sm font-semibold text-slate-800 mb-2">Review your enrollment process</p>
        <p className="text-xs text-slate-500 mb-3">
          You can revisit each step in read-only mode. Your submitted choices stay saved.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => update({ currentStep: 1 })} className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
            1 · Subjects
          </button>
          <button type="button" onClick={() => update({ currentStep: 2 })} className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
            2 · Prerequisites
          </button>
          <button type="button" onClick={() => update({ currentStep: 3 })} className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
            3 · Schedule
          </button>
          <button type="button" onClick={() => update({ currentStep: 4 })} className="text-xs font-medium px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
            4 · Confirm
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 justify-end">
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Clear this enrollment and start over? This cannot be undone.")) {
              resetEnrollment();
            }
          }}
          className="border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-5 py-2.5 rounded-md text-sm"
        >
          Start new enrollment
        </button>
        <button
          type="button"
          onClick={() => update({ currentStep: 0 })}
          className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-2.5 rounded-md text-sm"
        >
          Back to Enrollment Dashboard
        </button>
      </div>
    </div>
  );
}
