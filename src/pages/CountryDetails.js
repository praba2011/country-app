import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function CountryDetails() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Explicitly requesting all needed fields including latlng and maps
    fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,capital,region,subregion,population,currencies,languages,latlng,maps`)
      .then(res => {
        if (!res.ok) throw new Error("Country fetch failed");
        return res.json();
      })
      .then(data => {
        // BUG FIX: Safely handles whether the API returns an Array or a single Object
        const countryData = Array.isArray(data) ? data[0] : data;
        setCountry(countryData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching country: ", err);
        setCountry(null);
        setLoading(false);
      });
  }, [code]);

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Loading Details...</h2>;
  if (!country) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Country not found</h2>;

  // Extract latitude and longitude for the map safely
  const [lat, lng] = country.latlng || [0, 0];
  
  // Using an open-source map embed link based on the coordinates
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng-2}%2C${lat-2}%2C${lng+2}%2C${lat+2}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backButton}>
        &larr; Back to Home
      </Link>
      
      <div style={styles.detailsLayout}>
        {/* Left Side: Flag and Info */}
        <div style={styles.infoCard}>
          <img src={country.flags?.svg || country.flags?.png} alt={`Flag of ${country.name.common}`} style={styles.flag} />
          <h1 style={styles.title}>{country.name.common}</h1>
          <h4 style={styles.subtitle}>{country.name.official}</h4>
          
          <div style={styles.specs}>
            <p><strong>Capital:</strong> {country.capital ? country.capital[0] : 'None'}</p>
            <p><strong>Region:</strong> {country.region} {country.subregion ? `(${country.subregion})` : ''}</p>
            <p><strong>Population:</strong> {country.population?.toLocaleString()}</p>
            <p><strong>Currencies:</strong> {
              country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A'
            }</p>
            <p><strong>Languages:</strong> {
              country.languages ? Object.values(country.languages).join(', ') : 'N/A'
            }</p>
          </div>
          
          {/* External Map Link as a fallback button */}
          <a href={country.maps?.googleMaps} target="_blank" rel="noreferrer" style={styles.mapLink}>
            Open in Google Maps &rarr;
          </a>
        </div>
        
        {/* Right Side: Embedded Map Viewer */}
        <div style={styles.mapCard}>
          <h3 style={styles.mapTitle}>Geographical Location</h3>
          <div style={styles.mapWrapper}>
            <iframe
              title={`Map of ${country.name.common}`}
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight="0"
              marginWidth="0"
              src={mapEmbedUrl}
              style={{ border: 'none', borderRadius: '12px', background: '#f3f4f6' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Attractive visual styling matched to the premium UI theme
const styles = {
  container: { padding: '2rem 5%', maxWidth: '1400px', margin: '0 auto' },
  backButton: { display: 'inline-block', marginBottom: '1.5rem', textDecoration: 'none', color: '#4F46E5', fontWeight: '600', transition: '0.2s' },
  detailsLayout: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '3rem', marginTop: '1rem' },
  infoCard: { background: '#ffffff', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' },
  flag: { width: '100%', maxHeight: '250px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #f0f0f0', marginBottom: '1.5rem' },
  title: { fontSize: '2rem', fontWeight: '800', color: '#111827', marginBottom: '0.2rem' },
  subtitle: { fontSize: '1rem', color: '#6B7280', marginBottom: '1.5rem', fontWeight: '400' },
  specs: { display: 'flex', flexDirection: 'column', gap: '0.8rem', borderTop: '1px solid #f3f4f6', paddingTop: '1.5rem', marginBottom: '1.5rem' },
  mapLink: { display: 'inline-block', textAlign: 'center', background: '#4F46E5', color: '#ffffff', padding: '0.8rem 1.5rem', borderRadius: '50px', textDecoration: 'none', fontWeight: '600', width: '100%', transition: 'background 0.2s' },
  mapCard: { background: '#ffffff', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' },
  mapTitle: { fontSize: '1.3rem', fontWeight: '700', marginBottom: '1.5rem', color: '#111827' },
  mapWrapper: { width: '100%', flexGrow: 1, minHeight: '400px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }
};

export default CountryDetails;