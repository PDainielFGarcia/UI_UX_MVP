import { Icon } from "../lib/icons";

export default function Placeholder({ title = "Coming Soon" }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto mb-4">
        <Icon name="info" className="w-8 h-8 text-slate-500" />
      </div>
      <h1 className="text-xl font-bold text-slate-900 mb-2">{title}</h1>
      <p className="text-sm text-slate-600">
        This section is part of the full student portal. The Online Enrollment MVP is fully
        interactive — use the sidebar or bottom nav to return to Enrollment.
      </p>
    </div>
  );
}
