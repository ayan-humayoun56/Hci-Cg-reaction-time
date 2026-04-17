import React from 'react';
import ReactionTimeLab from './components/ReactionTimeLab.jsx';

function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&family=Montserrat:wght@600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
        }

        body {
          font-family: 'Poppins', sans-serif;
          background-color: #ffffff;
          color: #1a1a2e;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
      <ReactionTimeLab />
    </>
  );
}

export default App;
