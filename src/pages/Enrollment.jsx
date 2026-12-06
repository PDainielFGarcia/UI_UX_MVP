import { useEnrollment } from "../hooks/useEnrollment";
import Dashboard from "./enrollment/Dashboard";
import SelectSubjects from "./enrollment/SelectSubjects";
import ReviewPrerequisites from "./enrollment/ReviewPrerequisites";
import ChooseSchedule from "./enrollment/ChooseSchedule";
import Confirm from "./enrollment/Confirm";
import Success from "./enrollment/Success";
import ViewSchedule from "./enrollment/ViewSchedule";

export default function Enrollment() {
  const { currentStep } = useEnrollment();

  if (currentStep === 6) return <ViewSchedule />;
  if (currentStep === 5) return <Success />;
  if (currentStep === 4) return <Confirm />;
  if (currentStep === 3) return <ChooseSchedule />;
  if (currentStep === 2) return <ReviewPrerequisites />;
  if (currentStep === 1) return <SelectSubjects />;
  return <Dashboard />;
}
