import React from "react";
import countryData from "../api/countryData.json";

const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title my-40">
        Here are the Interesting Facts <br /> we're proud of
      </h2>

      <div className="gradient-cards">
        {countryData.map((data) => (
          <div key={data.id} className="card">
            <div className="container-card bg-blue-box">
              <p className="card-title">{data.countryName}</p>
              <p>
                <span className="card-description">Capital:</span>
                {data.capital}
              </p>
              <p>
                <span className="card-description">Population:</span>
                {data.population}
              </p>
              <p>
                <span className="card-description">Interesting Facts:</span>
                {data.interestingFact}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
