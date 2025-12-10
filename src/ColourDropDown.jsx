import { useState } from "react"

export default function ColourDropDown() {
    const colours = {
        red: "Red",
        green: "Green",
        blue: "Blue",
    };

    const [colour, setColour] = useState("Red");
    const onChange = event => setColour(event.target.value);

    const style = {
        backgroundColor: colour
    };

    return (
        <>
            <select id="colour" onChange={(event) => onChange(event)} value={colour}>
                <option value={colours.red}>{colours.red}</option>
                <option value={colours.green}>{colours.green}</option>
                <option value={colours.blue}>{colours.blue}</option>
            </select>
            <p style={style}>{`You have selected: ${colour}`}</p>
        </>
    )
}