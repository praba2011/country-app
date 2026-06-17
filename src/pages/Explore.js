import React, { useState, useEffect, useMemo } from 'react';
import CountryCard from '../components/CountryCard';

function Explore() {
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCriteria, setSearchCriteria] = useState('name');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,cca3,cca2,capital,flags,region')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setCountries(data);
        } else {
          setCountries([]);
          setError("Received unexpected data format from the API.");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data: ", err);
        setError("Failed to fetch countries. Please try again later.");
        setLoading(false);
      });
  }, []);

  const filteredCountries = useMemo(() => {
    const safeCountries = Array.isArray(countries) ? countries : [];
    const query = searchQuery.toLowerCase().trim();
    
    if (!query) return safeCountries;

    return safeCountries.filter(country => {
      if (searchCriteria === 'name') {
        return country.name?.common?.toLowerCase().includes(query);
      } else if (searchCriteria === 'code') {
        return country.cca3?.toLowerCase().includes(query) || country.cca2?.toLowerCase().includes(query);
      } else if (searchCriteria === 'capital') {
        return country.capital && country.capital[0]?.toLowerCase().includes(query);
      }
      return true;
    });
  }, [countries, searchQuery, searchCriteria]);

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '4rem' }}>Loading Explorer...</h2>;
  if (error) return <h2 style={{ color: 'red', textAlign: 'center', marginTop: '4rem' }}>{error}</h2>;

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="search-container">
        <input 
          type="text" 
          className="search-input"
          placeholder={`Search by ${searchCriteria}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select 
          className="search-select"
          value={searchCriteria} 
          onChange={(e) => {
            setSearchCriteria(e.target.value);
            setSearchQuery(''); 
          }}
        >
          <option value="name">Name</option>
          <option value="code">Country Code</option>
          <option value="capital">Capital</option>
        </select>
      </div>

      <div className="countries-grid">
        {filteredCountries.length > 0 ? (
          filteredCountries.map(country => (
            <CountryCard key={country.cca3} country={country} />
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: '#6B7280' }}>No countries match your search.</p>
        )}
      </div>
    </div>
  );
}

export default Explore;