import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', marginTop: '2rem', backgroundColor: 'white' }}>
      <h1>About This Application</h1>
      <p>This web application allows users to explore detailed information about countries around the globe. You can search by country name, country code, or capital city.</p>
      <p>Built using React, React Router, and the public Rest Countries API.</p>
    </div>
  );
};

export default About;