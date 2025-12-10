import { useState, useCallback, useMemo } from "react"

const style = {
    letterContainer: {
        overflow: "auto",
        marginBottom: "10px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    },
    letter: {
        float: "left",
        padding: "10px 10px",
        background: "#c9e4ed",
        borderRadius: "5px",
        marginRight: "5px",
        marginTop: "5px",
        cursor: "pointer",
    },
    outputString: {
        marginTop: "20px",
        textAlign: "center",
    },
}

const Tile = ({ letter, outputArray, setOutputArray }) => {
    // Determine if the letter is currently selected
    const isSelected = outputArray.includes(letter);

    const onClick = useCallback(() => {
        if (isSelected) {
            // Case 1: Letter is already in the array -> Remove it (Deselect)
            const newOutputArray = outputArray.filter(item => item !== letter);
            setOutputArray(newOutputArray);
        } else {
            // Case 2: Letter is NOT in the array -> Add it (Select)
            // Note: We use the existing outputArray structure for immutability
            setOutputArray([...outputArray, letter]);
        }
    }, [letter, outputArray, setOutputArray, isSelected]);

    // Optional: Visually indicate selection status
    const buttonStyle = {
        ...style.letter,
        backgroundColor: isSelected ? 'lightblue' : 'white',
        fontWeight: isSelected ? 'bold' : 'normal',
    };

    return (
        <button type="button" onClick={onClick} style={buttonStyle}>
            {letter}
        </button>
    );
};

const Application = () => {
    const [outputArray, setOutputArray] = useState([]);

    const alphabetArray = useMemo(() => {
        const arr = []
        for (let i = 65; i <= 90; i++) {
            const char = String.fromCharCode(i)
            arr.push(char)
        }
        return arr
    }, []);


    return (
        <section>
            <aside style={style.letterContainer} id="letterContainer">
                {alphabetArray.map((letter, index) => (
                    <Tile
                        letter={letter}
                        key={index}
                        outputArray={outputArray}
                        setOutputArray={setOutputArray}
                    />
                ))}
            </aside>
            <div style={style.outputString} id="outputString">
                {outputArray.join("")}
            </div>
        </section>
    )
}

export default Application;