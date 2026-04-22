import React from "react";

const RadioGroup = ({ label, name, value, options, onChange, required }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      
      {label && (
        <label style={{ fontWeight: "bold", display: "block" }}>
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}

      {options.map((opt, index) => (
        <label key={index} style={{ marginRight: "15px" }}>
          <input
            type="radio"
            name={name}
            value={opt}
            checked={value === opt}
            onChange={onChange}
          />
          {" "}{opt}
        </label>
      ))}
    </div>
  );
};

export default RadioGroup;