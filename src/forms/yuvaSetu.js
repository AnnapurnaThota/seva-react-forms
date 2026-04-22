import React, { useState } from "react";
import Inputfields from "../reusablecomponents/inputfields";
import RadioGroup from "../reusablecomponents/radiogroup";
import TextAreaField from "../reusablecomponents/textArea";
import CheckboxGroup from "../reusablecomponents/checkbox";

function YuvaSetu() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    place: "",
    contact: "",
    profession: "",
    course: "",
    college: "",
    company: "",
    workDetails: "",
    attendedGita: "",
    sevaInterest: [],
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
    options
    ={["Male", "Female", "Transgender"]}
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

      {/* attended Gita */}
        <RadioGroup
        label="Have you attended 18 days Gita sessions?"
        
        name="attendedGita"
        value={form.attendedGita}
        placeholder="Yes/No"
        onChange={handleChange}
        required
        options={["Yes", "No"]}
      />    
      
      {/* key take away from Gita */}
        <TextAreaField
        label="What are your Key take away or realizations from the sessions?"
        name="keyTakeAway"
        value={form.keyTakeAway}
        placeholder="Enter your key take away from Gita sessions"
        onChange={handleChange}
      />
      {/* What inspired you to join Yuvasetu? */}
      <Inputfields
        label="What inspired you to join Yuvasetu?"
        name="inspiration"
        value={form.inspiration}
        placeholder="Enter your inspiration to join Yuvasetu"
        onChange={handleChange}
        />
         {/*What kind of seva would you like to engage in? */}
        <CheckboxGroup
  label="What kind of seva would you like to engage in?"
  name="sevaInterest"
  options={[
    "Onsite Seva",
    "Social media handling",
    "Promotions",
    "Website Management",
    "Event supporting",
    "Other kind of seva"
  ]}
  values={form.sevaInterest}
  onChange={handleChange}
/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default YuvaSetu;