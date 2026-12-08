import './ColorPicker.css';
import {useState} from 'react';

function ColorPicker() {

    const [color, setColor] = useState('ffffff');

    return (
        <div className="colorPicker" style={{ backgroundColor: color}}>
            <h2>Color Picker</h2>
            <input type="color" name="color" id="color-input" value={color} onChange={(e)=>setColor(e.target.value)}/>
        </div>
    )
}

export default ColorPicker;