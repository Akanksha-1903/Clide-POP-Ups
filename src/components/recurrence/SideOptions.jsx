function SideOptions({ onSelect }) {
  const options = [
    "Does not repeat",
    "Every weekday (Mon - Fri)",
    "Daily",
    "Weekly",
    "Monthly",
    "Yearly",
    "Custom",
  ];

  return (
    <div className="side-menu">
      {options.map((opt) => (
        <div
          key={opt}
          className="side-item"
          onClick={() =>
            onSelect(
              opt.includes("weekday")
                ? "weekday"
                : opt.toLowerCase().split(" ")[0]
            )
          }
        >
          {opt}
        </div>
      ))}
    </div>
  );
}

export default SideOptions;
