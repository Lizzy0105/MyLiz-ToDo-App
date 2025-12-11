import React from 'react';

const Layout = ({ children }) => {
  return (
    <div style={{
      maxWidth: '480px',
      margin: '0 auto',
      minHeight: '100vh',
      position: 'relative',
      background: 'rgba(255, 255, 255, 0.5)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 0 40px rgba(0,0,0,0.05)',
      overflow: 'hidden'
    }}>
      {children}
    </div>
  );
};

export default Layout;
