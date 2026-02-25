import React from "react";
import "./App.css";

function App() {
  // Personal Information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Hobbies Array
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Variable for heading color
  const headingColor = "lightblue";

  // Function to show enthusiasm
  const showMessage = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  };

  // Using FOR LOOP
  let hobbyListForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListForLoop.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  return (
    <div className="container mt-4">

      {/* Heading */}
      <h1 id="mainHeading" className="text-center p-2">
        My Personal Profile
      </h1>

      {/* Bootstrap Card */}
      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">Personal Details</h5>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Student: {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies Section */}
      <div className="mt-4">
        <h3>Hobbies (Using For Loop)</h3>
        <ul>
          {hobbyListForLoop}
        </ul>

        <h3>Hobbies (Using map())</h3>
        <ul>
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>

      {/* Button */}
      <button
        className="btn btn-primary mt-3"
        onClick={showMessage}
      >
        Show Enthusiasm
      </button>

      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>

    </div>
  );
}

export default App;