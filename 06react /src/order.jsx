import { useState } from "react";

export function Counter(){
    const [count, setCount] = useState(0);

    const serveMoney = () => {
        setCount((prev) => prev + 1)
    };
    
    return(
        <div>
            <h2>Money Counter</h2>
            <p>You have served {count} Money in Rupees</p>
            <button onClick={serveMoney}>Serve Money</button>
        </div>
    )
}