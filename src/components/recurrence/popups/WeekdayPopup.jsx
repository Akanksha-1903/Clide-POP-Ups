import Modal from "../../common/Modal";
import { useState } from "react";

function WeekdayPopup({ onClose }) {
  const [startDate, setStartDate] = useState("");
  const [repeatCount, setRepeatCount] = useState(1);
  const [repeatType, setRepeatType] = useState("Week");
  const [endDate, setEndDate] = useState("");

  return (
    <Modal title="Set recurrence" onClose={onClose}>
      <div className="card">
        {/* start day */}
        <div className="row">
          <span>Start</span>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="date-field"
          />
        </div>

        {/* Repeat day */}
        <div className="repeat-row">
          <span className="label">Repeat every</span>

          <span className="repeat-controls">
            {/* Number box */}
            <input
              type="number"
              min="1"
              value={repeatCount}
              onChange={(e) => setRepeatCount(e.target.value)}
              className="repeat-input date-field"
              style={{ height: "18px", width: "40px" }}
              
            />

            {/* Dropdown */}
            <select
              value={repeatType}
              onChange={(e) => setRepeatType(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px" }}
            >
              <option>Day</option>
              <option>Week</option>
              <option>Month</option>
              <option>Year</option>
            </select>
          </span>
        </div>

        <div className="days" style={{ marginLeft: "100px" }}>
          {["M", "T", "W", "Th", "F", "S"].map((d, i) => (
            <span key={i} className={`day ${d === "T" ? "active" : ""}`}>
              {d}
            </span>
          ))}
        </div>

        {/* End day */}
        <div className="row">
          <span className="label">End</span>

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="date-input date-field"
            title="Select date"
            
          />
        </div>

        <p className="summary">Occurs every Monday through Friday</p>
      </div>
    </Modal>
  );
}

export default WeekdayPopup;

function Row({ label, value, muted }) {
  return (
    <div className="row">
      <span>{label}</span>
      <span className={`box ${muted ? "muted" : ""}`}>{value}</span>
    </div>
  );
}
