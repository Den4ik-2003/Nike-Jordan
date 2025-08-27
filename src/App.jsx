import { useState, useEffect } from "react";
import "./App.css";

const colorData = [
  {
    color: "orange",
    bg: "bgOrange",
    image: "./Images/orange.png",
    i1: "./Images/o1.png",
    i2: "./Images/o2.png",
    i3: "./Images/o3.png",
    i4: "./Images/o4.png",
  },
  {
    color: "red",
    bg: "bgRed",
    image: "./Images/red.png",
    i1: "./Images/r1.png",
    i2: "./Images/r2.png",
    i3: "./Images/r3.png",
    i4: "./Images/r4.png",
  },
  {
    color: "blue",
    bg: "bgBlue",
    image: "./Images/blue.png",
    i1: "./Images/b1.png",
    i2: "./Images/b2.png",
    i3: "./Images/b3.png",
    i4: "./Images/b4.png",
  },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const current = colorData[index];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % colorData.length);
    }, 3000); 

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="container">
      <header>
        <ul className="navigation">
          <li>
            <img src="./Icons/logo.svg" alt="Logo" />
          </li>
          <li>
            <ul className="list">
              <li>MEN</li>
              <li>WOMEN</li>
              <li>BOYS</li>
              <li>GIRLS</li>
              <li>COLLECTIONS</li>
            </ul>
          </li>
          <li>
            <ul className="icons">
              <li>
                <img src="./Icons/shopping-bag.png" alt="Bag" />
              </li>
              <li>
                <img src="./Icons/search.png" alt="Search" />
              </li>
              <li>
                <img src="./Icons/menu-burger.png" alt="Burger" />
              </li>
            </ul>
          </li>
        </ul>
      </header>

      <main>
        <div className="left">
          <h1>NIKE AIR JORDAN 1 </h1>
          <h1 className={current.color}>MID TAXI</h1>
          <p className="text">
            Rediscover elegance and power with the Air Jordan 1 High OG Satin
            Bred 2023. A modern reinterpretation of a timeless legend, this
            edition combines luxurious satin with the iconic "Bred" colorway,
            symbols of victory and dominance.
          </p>
          <h3 className={current.color}>PRICE</h3>
          <h1 className="price">$125</h1>
          <input className={current.bg} type="button" value="ADD TO CART" />
        </div>
        <img src={current.image} className="image" alt="Main Product" />

        <div className="dopPhoto">
          <img src={current.i1} alt="Detail 1" />
          <img src={current.i2} alt="Detail 2" />
          <img src={current.i3} alt="Detail 3" />
          <img src={current.i4} alt="Detail 4" />
        </div>
      </main>
    </div>
  );
}
