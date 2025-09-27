import React from 'react'
import { useState, useEffect } from 'react';

const ResizeComponent = () => {
    const [windowWidth, setWindowWidth]=useState(window.innerWidth);
    
    useEffect(() => {
        const handleResize=()=>setWindowWidth(window.innerWidth);

        window.addEventListener("Resize",handleResize )

        return () => {
               window.removeEventListener("Resize",handleResize )
        };
    }, []);
    // It will run only on first render
  return (
    <div>
      <h1>Window Width:{windowWidth}</h1>
    </div>
  )
}

export default ResizeComponent
