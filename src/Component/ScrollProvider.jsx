import React from 'react';
import { ReactLenis } from 'lenis/react'


const ScrollProvider = ({children}) => {
    return (
        <ReactLenis 
      root 
      options={{ 
        lerp: 0.1,
        duration: 1.5,
        smoothWheel: true,
        smoothTouch: false,
      }}
    >
      {children}
    </ReactLenis>
    );
};

export default ScrollProvider;