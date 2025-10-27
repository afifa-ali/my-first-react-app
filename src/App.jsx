import { useState } from "react";                 // Importing useState hook (though not used in this file yet)
import GeneralInfo from "./GeneralInfo";  // Importing the GeneralInfo component
import Education from "./Education";      // Importing the Education component
import Experience from "./Experience";    // Importing the Experience component

export default function App() {                   // Defining the main App component
  return (                                        // Returning JSX — what shows up on screen
    <div className="app">                         
      <h1>CV Builder</h1>                         
      <GeneralInfo />                             
      <Education />                               
      <Experience />                              
    </div>
  );
}


