import React, { useState } from "react";
import Ellipse1 from "../assets/images/Ellipse -1.png"
import Ellipse2 from "../assets/images/Ellipse -2.png"
import Ellipse3 from "../assets/images/Ellipse -3.png"
import Ellipse4 from "../assets/images/Ellipse -4.png"
import Ellipse5 from "../assets/images/Ellipse 1.png"


const birthdayData = [
  {
    id: 1,
    name: "Griffin Wooldridge",
    age: 20,
    image: Ellipse1,
  },
  {
    id: 2,
    name: "Hester Hogan",
    age: 23,
    image: Ellipse2,
  },
  {
    id: 3,
    name: "Danny Winget",
    age: 25,
    image: Ellipse3,
  },
  {
    id: 4,
    name: "Joshua Vergara",
    age: 23,
    image: Ellipse4,
  },
  {
    id: 5,
    name: "Jon Rettinger",
    age: 20,
    image: Ellipse5,
  },
];

function BirthdayList() {
  const [people, setPeople] = useState(birthdayData);

  const clearAll = () => {
    setPeople([]);
  };

  return (
    <div style={{ width: "500px", margin: "50px auto", textAlign: "center" }}>
      <h2 style={{fontFamily: "baloo_paaji_2bold", fontSize: "50px"}}>{people.length} birthdays today</h2>
      {people.map((person) => (
        <div
          key={person.id}
          style={{
            display: "flex",
            alignItems: "center",
            margin: "20px 0",
            textAlign: "left",
            fontFamily: "baloo_paaji_2bold",
            fontSize: "25px"
          }}
        >
          <img
            src={person.image}
            alt={person.name}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              marginRight: "15px",
            }}
          />
          <div style={{display:"block"}}>
            <h4 style={{ margin: "0" }}>{person.name}</h4>
            <p style={{ margin: "0", color: "gray" }}>{person.age} years</p>
          </div>
        </div>
      ))}
      <button
        onClick={clearAll}
        style={{
          backgroundColor: "#d63384",
          color: "white",
          border: "none",
          padding: "10px 223px",
          borderRadius: "5px",
          cursor: "pointer",
          fontFamily: "baloo_paaji_2bold", 
          marginTop: "40px"
        }}
      >
        Clear All
      </button>
    </div>
  );
}

export default BirthdayList;