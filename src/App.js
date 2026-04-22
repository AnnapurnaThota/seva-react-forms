import{ useState } from "react";
import SandyaGurukulam from "./forms/sandyaGurukulam";
import YuvaSetu from "./forms/yuvaSetu";

function App() {
  return (
    <>
    <div className="App">
      <h1>Sandya Gurukulam Registration Form</h1>
      <SandyaGurukulam />
    </div>
    <div className="App">
      <h1>Yuva Setu Registration Form</h1>
      <YuvaSetu/>
    </div>
    </>
  );
}

export default App;