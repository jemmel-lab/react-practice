import './Counter.css';
import { useState } from 'react';

function Counter() {

    const [counter, setCounter] = useState(0);

    function handleResetCounter() {
        setCounter(0)
    }

    function handleCounterChange(num) {
        if((counter + num) <= 0) {
            return
        }
        setCounter(prevCounter => prevCounter + num)
    }

    return (
        <div className="counter">
            <h2>Counter</h2>
            <span>{counter}</span>
            <div className="controls">
                <button type="button" onClick={()=>handleCounterChange(-1)}>-</button>
                <button type="button" onClick={handleResetCounter}>Reset</button>
                <button type="button" onClick={()=>handleCounterChange(1)}>+</button>
            </div>
        </div>
    )
}

export default Counter;