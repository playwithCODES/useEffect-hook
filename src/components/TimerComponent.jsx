import React, { useState } from 'react'
import { useEffect } from 'react';

const TimerComponent = () => {
    const[seconds, setSeconds]=useState(0);
    useEffect(() => {
        const intervalId=setInterval(()=>{
            console.log("setInterval executed");
            setSeconds(seconds=>seconds+1);
        },1000);
        return () => {
            console.log("Time to Stop");
            clearInterval(intervalId);
        };
    }, []);
    // It will only run on first render
  return (
    <div>
      Seconds:{seconds}
    </div>
  )
}

export default TimerComponent
