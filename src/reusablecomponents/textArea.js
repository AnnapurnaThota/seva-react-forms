import React from "react";

const TextAreaField = ({ label, name, value, placeholder, onChange, required }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      
      {label && (
        <label style={{ fontWeight: "bold", display: "block" }}>
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}

      <textarea
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        rows={4}
        style={{
          width: "260px",
          padding: "6px",
          marginTop: "5px"
        }}
      />
    </div>
  );
};

export default TextAreaField;