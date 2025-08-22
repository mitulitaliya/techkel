import React, { useEffect } from 'react';
import WOW from 'wowjs';

function App() {
  useEffect(() => {
    new WOW.WOW({
      live: false // disables continuous scanning for new elements
    }).init();
  }, []);

  return (
    <div>
      <h1 className="wow fadeInDown">Hello, WOW.js in React!</h1>
      <p className="wow fadeInUp" data-wow-delay="0.5s">
        This is animated using WOW.js
      </p>
    </div>
  );
}

export default App;
