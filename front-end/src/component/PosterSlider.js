import React, { useEffect, useState } from "react";
import "../css/PosterSlider.css"; // Add styles here

const posters = [
  {
    title: "Your Campus Shopping Made Easy",
    description:
      "Welcome to our platform designed exclusively for university hostelers. Discover a hassle-free way to buy essential items right from your campus.",
  },
  {
    title: "Buy & Sell Second-hand Products",
    description:
      "Get the best deals on bikes, gadgets, and more. Sell your old items in just a few clicks!",
  },
  {
    title: "Fast & Secure Transactions",
    description:
      "Experience seamless buying and selling with our trusted platform designed for students.",
  },
];

const PosterSlider = () => {
  const [posterIndex, setPosterIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosterIndex((prevIndex) => (prevIndex + 1) % posters.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="poster">
      <div className="shop fade-in">
        <h1>{posters[posterIndex].title}</h1>
        <p>{posters[posterIndex].description}</p>
      </div>
    </section>
  );
};

export default PosterSlider;
