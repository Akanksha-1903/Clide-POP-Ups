import Modal from "../../common/Modal";
import { useState } from "react";

function MonthlyPopup({ onClose }) {
  const [startDate, setStartDate] = useState("");
  const [repeatCount, setRepeatCount] = useState(1);
  const [repeatType, setRepeatType] = useState("Month");
  const [endDate, setEndDate] = useState("");

  const [repeatTime, setRepeatTime] = useState("First");
  const [repeatDay, setDay] = useState("Saturday");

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

        {/*options*/}
        <div style={{marginLeft: "100px"}}>
          <label style={{ display: "block", marginBottom: "8px" }}>
            <input type="radio" value="On day" />
            On day
            
            {/* Number box */}
            <input
              type="number"
              min="1"
              value={repeatCount}
              onChange={(e) => setRepeatCount(e.target.value)}
              className="repeat-input date-field"
              style={{ height: "18px", width: "40px", marginLeft: "20px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "8px" }}>
            <input type="radio" value="On day" />
            On day

            {/* First */}
            <select
              value={repeatTime}
              onChange={(e) => setRepeatTime(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px", marginLeft: "20px" }}
            >
              <option>First</option>
              <option>Second</option>
              <option>Third</option>
              <option>Fourth</option>
            </select>

            {/* Days */}
            <select
              value={repeatDay}
              onChange={(e) => setDay(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px", marginLeft: "20px" }}
            >
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
            </select>
          </label>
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

        <p className="summary">
          Occurs every month on second Saturday starting
        </p>
      </div>
    </Modal>
  );
}

export default MonthlyPopup;

function Row({ label, value }) {
  return (
    <div className="row">
      <span>{label}</span>
      <span className="box">{value}</span>
    </div>
  );
}
