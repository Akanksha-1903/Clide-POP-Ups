import WeekdayPopup from "./popups/WeekdayPopup";
import DailyPopup from "./popups/DailyPopup";
import WeeklyPopup from "./popups/WeeklyPopup";
import MonthlyPopup from "./popups/MonthlyPopup";
import YearlyPopup from "./popups/YearlyPopup";
import CustomPopup from "./popups/CustomPopup";

 function RecurrenceModal({ activePopup, onClose }) {
  if (!activePopup) return null;

  const map = {
    weekday: <WeekdayPopup onClose={onClose} />,
    daily: <DailyPopup onClose={onClose} />,
    weekly: <WeeklyPopup onClose={onClose} />,
    monthly: <MonthlyPopup onClose={onClose} />,
    yearly: <YearlyPopup onClose={onClose} />,
    custom: <CustomPopup onClose={onClose} />,
  };

  return map[activePopup];
}

export default RecurrenceModal;