import { useState, useEffect } from 'react'
import './SimpleTimer.css'
const SimpleTimer = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(()=> {
    const intervalId = setInterval(() => {
        setCurrentDate(new Date());

    }, 1000);
    return () => clearInterval(intervalId)

  }, [])

  return (
    <div className='timer-container'>
        <div className='timer-box'>
            <div className='timer-title'>Timer</div>
            <div className='timer-time'>{currentDate.toLocaleTimeString()}</div>
        </div>
      
    </div>
  )
}

export default SimpleTimer;
