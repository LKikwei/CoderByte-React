import { useState } from "react"

export default function LiveParagraph() {
    const [value, setValue] = useState("");

    const onKeyUp = (event) => {
        setValue(event.target.value);
    }

    return(
        <>
            <input type="text" onChange={(event) => onKeyUp(event)} value={value}/>
            <p>{`You've entered: ${value}`}</p>
        </>

    )
}