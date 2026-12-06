import { Icon } from "../../lib/icons";

const STEPS = [
  { n: 1, label: "Select Subjects" },
  { n: 2, label: "Review Prerequisites" },
  { n: 3, label: "Choose Schedule" },
  { n: 4, label: "Confirm & Assess" },
];

export default function StepHeader({ current, title, subtitle, breadcrumbs }) {
  return (
    <div className="mb-5">
      {breadcrumbs && (
        <p className="text-xs text-slate-500 mb-2">{breadcrumbs}</p>
      )}
      <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h1>
      {subtitle && <p className="text-sm text-slate-600 mt-1">{subtitle}</p>}

      {/* Desktop stepper */}
      <div className="hidden sm:flex items-center gap-2 mt-5 bg-white rounded-lg border border-slate-200 p-3">
        {STEPS.map((step, i) => {
          const done = current > step.n;
          const active = current === step.n;
          return (
            <div key={step.n} className="flex items-center gap-2 flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  done
                    ? "bg-emerald-500 text-white"
                    : active
                    ? "bg-blue-700 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {done ? <Icon name="check" className="w-4 h-4" /> : step.n}
              </div>
              <span
                className={`text-xs sm:text-sm font-medium truncate ${
                  active ? "text-slate-900" : done ? "text-emerald-700" : "text-slate-400"
                }`}
              >
                {step.label}
              </span>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-1 ${done ? "bg-emerald-300" : "bg-slate-200"}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile progress bar */}
      <div className="sm:hidden mt-4 bg-white rounded-lg border border-slate-200 p-3">
        <div className="text-xs font-medium text-slate-700 mb-2">
          Step {current} of 4: {STEPS[current - 1]?.label}
        </div>
        <div className="flex gap-1">
          {STEPS.map((step) => (
            <div
              key={step.n}
              className={`h-1.5 flex-1 rounded-full ${
                current >= step.n ? "bg-blue-600" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
