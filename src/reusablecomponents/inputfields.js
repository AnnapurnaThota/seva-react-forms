import React from "react";

const Inputfields = ({ label, name, value, placeholder, onChange, type = "text", required }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      
      {/* Label */}
      {label && (
        <label style={{ fontWeight: "bold", display: "block" }}>
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}

      {/* Input */}
      <input
        name={name}
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          width: "250px",
          padding: "6px",
          marginTop: "5px"
        }}

      />
      
    </div>
  );

};

export default Inputfields;