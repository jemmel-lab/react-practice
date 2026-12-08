import { useState, useRef, useEffect } from "react";

function StopWatch() {

    const [isRunning, setIsRunning] = useState(false);
    const [currTime, setCurrTime] = useState(0);
    const intervalIdRef = useRef(null);

    useEffect(()=>{
        if(isRunning) {
            intervalIdRef.current = setInterval(()=>{
                setCurrTime(prevCurrTIme => prevCurrTIme + .01)
            }, 10)
        }
        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
            }
        };
    },[isRunning])

    function formatTime() {
        const minutes = Math.floor(currTime / 60);
        const seconds = Math.floor(currTime % 60);
        const milliseconds = Math.floor((currTime % 1) * 100);

        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
    }

    return (
        <div className="stop-watch">
            <h2>Stopwatch</h2>
            <span>{formatTime()}</span>
            <div className="controls">
                <button type="button" onClick={()=>setIsRunning(true)} disabled={isRunning}>Start</button>
                <button type="button" onClick={()=>setIsRunning(false)} disabled={!isRunning}>Pause</button>
                <button type="button" onClick={()=>{setCurrTime(0);setIsRunning(false)}} disabled={currTime <= 0}>Reset</button>
            </div>
        </div>
    )
}

export default StopWatch;