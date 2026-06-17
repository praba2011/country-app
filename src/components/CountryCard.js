import React from 'react';
import { Link } from 'react-router-dom';

function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.cca3}`} className="country-card">
      <img 
        src={country.flags?.png} 
        alt={`Flag of ${country.name?.common}`} 
        className="country-flag" 
        loading="lazy" /* Performance boost for images! */
      />
      <div className="country-info">
        <h3>{country.name?.common}</h3>
        <p><strong>Capital:</strong> <span>{country.capital ? country.capital[0] : 'N/A'}</span></p>
        <p><strong>Region:</strong> <span>{country.region}</span></p>
        <p><strong>Code:</strong> <span>{country.cca3}</span></p>
      </div>
    </Link>
  );
}

export default CountryCard;