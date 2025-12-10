import { useState } from "react";

export default function ButtonToggle() {
    const [toggle, setToggle] = useState(false);

    const handleClick = (event) => {
        console.log(event.target.innerText);
        console.log(event.target);
        setToggle(!toggle)
    }

    return (
        <button type="button" onClick={(event) => handleClick(event)}>
            {toggle ? "ON" : "OFF"}
        </button>
    )
}