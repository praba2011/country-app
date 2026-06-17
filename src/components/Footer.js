import React from 'react';

function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '1rem', background: 'black', color: 'white', marginTop: 'auto' }}>
      <p>&copy; {new Date().getFullYear()} Rest Countries App</p>
    </footer>
  );
}

export default Footer;