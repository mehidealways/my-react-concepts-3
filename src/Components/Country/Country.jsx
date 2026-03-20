import React from 'react';
import './Country.css';
const country = ({ country }) => {
  console.log(country.capital.capital);
  return (
    <div className="Country">
      <img src={country.flags.flags.png} alt="" />
      <h2>Name:{country.name.common}</h2>
      <p>Population: {country.population.population}</p>
      <p>Capital:{country.capital.capital}</p>
    </div>
  );
};

export default country;
