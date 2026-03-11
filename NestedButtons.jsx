import React from "react";

function NestedButtons() {

  const handleOuterClick = () => {
    alert("Outer button clicked!");
  };

  const handleInnerClick = (event) => {
    event.stopPropagation();   // Stops event from reaching outer button
    alert("Inner button clicked!");
  };

  return (
    <div>
      <h2>Event Propagation Example</h2>

      <button
        onClick={handleOuterClick}
        style={{ padding: "20px", backgroundColor: "#add8e6" }}
      >
        Outer Button

        <button
          onClick={handleInnerClick}
          style={{ marginLeft: "10px", padding: "10px", backgroundColor: "#90ee90" }}
        >
          Inner Button
        </button>

      </button>

    </div>
  );
}
export default NestedButtons;
