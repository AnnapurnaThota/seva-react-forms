import React, { useState } from "react";
import Inputfields from "../reusablecomponents/inputfields";
import RadioGroup from "../reusablecomponents/radiogroup";

function SandyaGurukulam() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    place: "",
    contact: "",
    country: "",
    email: "",
    qualification: "" ,
    
  });

  const handleChange = (e) => {                                                                                                                                                              
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>

      <Inputfields
        label="Name"
        name="name"
        value={form.name}
        placeholder="Enter Name"
        onChange={handleChange}
        required
      />

      <Inputfields
        label="Age"
        name="age"
        value={form.age}
        type="number"
        placeholder="Enter Age"
        onChange={handleChange}
        required
      />

       {/* Gender */}
      <RadioGroup
  label="Gender"
  name="gender"
  value={form.gender}
  onChange={handleChange}
  required
  options={["Male", "Female", "Transgender"]}
/>

      <Inputfields
        label="Place"
        name="place"
        value={form.place}
        placeholder="Enter Place"
        onChange={handleChange}
        required
      />

      <Inputfields
        label="Contact"
        name="contact"
        value={form.contact}
        placeholder="Enter Contact"
        onChange={handleChange}
        required
      />

      {/* Country */}
      <Inputfields
        label="Country"
        name="country"
        value={form.country}
        placeholder="Enter your country name"
        onChange={handleChange}
        required
        options={["India", "UAE", "USA", "UK"]}
      />
     
       <Inputfields
        label="Email ID"
        name="email"
        value={form.email}
        placeholder="Enter Email"
        onChange={handleChange}
        required
      />

      {/* Qualification */}
      <Inputfields
        label="Educational Qualification"
        name="qualification"
        value={form.qualification}
        placeholder="Enter Qualification"
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default SandyaGurukulam;