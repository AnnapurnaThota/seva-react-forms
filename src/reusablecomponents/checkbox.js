import React from "react";

const CheckboxGroup = ({ label, name, options, values, onChange }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      
      <label style={{ fontWeight: "bold", display: "block" }}>
        {label}
      </label>

      {options.map((opt, index) => (
        <label key={index} style={{ display: "block" }}>
          <input
            type="checkbox"
            name={name}
            value={opt}
            checked={values.includes(opt)}
            onChange={onChange}
          />
          {" "}{opt}
        </label>
      ))}
    </div>
  );
};

export default CheckboxGroup;