import { useState } from "react";
import SideOptions from "./SideOptions";
import RecurrenceModal from "./RecurrenceModal";

function RecurrenceManager() {
  const [activePopup, setActivePopup] = useState("weekday");

  return (
    <div className="layout">
      <SideOptions onSelect={setActivePopup} />
      <RecurrenceModal
        activePopup={activePopup}
        onClose={() => setActivePopup(null)}
      />
    </div>
  );
}

export default RecurrenceManager;