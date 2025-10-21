import React, { use, useEffect, useState } from 'react'

function StopWatch() {

  const [isRunning, setIsRunning] = useState(false);
  const [milliSecond, setMilliSecond] = useState(0);
  const [second, setSecond] = useState(0);
  const [minute, setMinute] = useState(0);
  const [hour, setHour] = useState(0);

  useEffect(() => {

    if (isRunning) {
      let secondInterval = setInterval(() => {

        if (second == 59) {

          setMinute(minute + 1)
          setSecond(0)


          if (minute == 59) {
            setMinute(0)
            setHour(hour + 1)
            if (hour == 13) {
              setHour(1)
            }
          }

        } else {
          setSecond(second + 1)
        }

      }, 1000)

      return () => { clearInterval(secondInterval) }
    }

  }, [isRunning, second])


  return (
    <div className='container'>
      <div className="d-flex w-100 flex-row justify-content-center pt-5">
        <h1 className='pt-5'>
          {String(hour).padStart(2, "0")}:
          {String(minute).padStart(2, "0")}:
          {String(second).padStart(2, "0")}
        </h1>
      </div>
      <div className='text-center'>
        <button onClick={() => { setIsRunning(!isRunning) }}>Start</button>
        <button onClick={() => { setSecond(0), setMinute(0), setHour(0), setIsRunning(false) }}>Reset</button>
      </div>
    </div>

  )
}

export default StopWatch