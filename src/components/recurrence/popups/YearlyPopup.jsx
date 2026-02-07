import Modal from "../../common/Modal";
import { useState } from "react";

function YearlyPopup({ onClose }) {
  const [startDate, setStartDate] = useState("");
  const [repeatCount, setRepeatCount] = useState(1);
  const [repeatType, setRepeatType] = useState("Week");
  const [endDate, setEndDate] = useState("");

  const [startMonth, setStartMonth] = useState("March");
  const [startCount, setCount] = useState(8);

  const [repeatTime, setRepeatTime] = useState("First");
  const [startDay, setStartDay] = useState("Monday");
  const [setMonth, setEndMonth] = useState("March");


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

        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            <input type="Radio" value="on day" />
            On
            {/* Months */}
            <select
              value={startMonth}
              onChange={(e) => setStartMonth(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px", marginLeft: "20px" }}
            >
              <option>Jan</option>
              <option>Feb</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>Aug</option>
              <option>Sup</option>
              <option>Oct</option>
              <option>Nov</option>
              <option>Dec</option>
            </select>
            <input
              type="number"
              min={1}
              value={startCount}
              onChange={(e) => setCount(e.target.value)}
              className="date-input date-field"
              style={{ height: "18px", width: "40px", marginLeft: "20px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "8px" }}>
            <input type="radio" />
            On the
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

            <select
              value={startDay}
              onChange={(e) => setStartDay(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px", marginLeft: "20px", marginRight: "10px" }}
            >
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
              <option>Sunday</option>
            </select>
            of
            <select
              value={setMonth}
              onChange={(e) => setEndMonth(e.target.value)}
              className="repeat-select date-field"
              muted
              style={{ height: "25px", width: "80px", marginLeft: "10px" }}
            >
              <option>Jan</option>
              <option>Feb</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>Jun</option>
              <option>July</option>
              <option>Aug</option>
              <option>Sup</option>
              <option>Oct</option>
              <option>Nov</option>
              <option>Dec</option>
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

        <p className="summary">Occurs every year on day 8 of March</p>
      </div>
    </Modal>
  );
}

export default YearlyPopup;

function Row({ label, value }) {
  return (
    <div className="row">
      <span>{label}</span>
      <span className="box">{value}</span>
    </div>
  );
}
