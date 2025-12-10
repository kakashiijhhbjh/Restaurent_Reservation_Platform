import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
             At Kakashi's Restaurent, we believe great food is more than a meal — it is an experience crafted with passion, precision, and heart. Our culinary philosophy blends fresh ingredients, vibrant flavors, and a dedication to quality that brings people together. From thoughtfully prepared dishes to a warm and welcoming atmosphere, every detail is designed to make your visit unforgettable. Whether you're enjoying a comforting classic or exploring something new, we strive to deliver taste, creativity, and excellence on every plate. Welcome to a dining experience where flavor meets perfection.
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;