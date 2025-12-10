import { useState } from "react";

const toCelsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9;
const toFahrenheit = (celsius) => (celsius * 9 / 5) + 32;

// Handles conversion and rounding for display
const tryConvert = (temperature, convert) => {
    const input = parseFloat(temperature);

    if (isNaN(input)) {
        return "";
    }

    const output = convert(input);

    const rounded = Math.round(output * 1000) / 1000;

    return rounded.toString();
};

const scaleNames = {
    c: "Celsius",
    f: "Fahrenheit",
};

const inputGroupStyle = {
    marginBottom: "15px",
    padding: "10px",
    border: "1px solid #EEE",
    borderRadius: "4px",
    backgroundColor: "#f9f9f9",
};

const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#333'
};

const inputStyle = {
    width: '90%',
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxSizing: 'border-box'
};

const calculatorStyle = {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    textAlign: 'center'
};

const verdictStyle = {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: 'coral',
    color: 'white',
    borderRadius: '4px',
    fontWeight: 'bold'
};

const safeStyle = {
    ...verdictStyle,
    backgroundColor: 'teal'
}

const TemperatureInput = ({ scale, temperature, onTemperatureChange }) => {
    const handleChange = (event) => {
        onTemperatureChange(event.target.value, scale)
    };

    return (
        <div style={inputGroupStyle}>
            <label htmlFor={`temp-input-${scale}`} style={labelStyle}>
                Enter temperature in {scaleNames[scale]}:
            </label>
            <input
                id={`temp-input-${scale}`}
                style={inputStyle}
                type="number"
                value={temperature}
                onChange={handleChange}
            />
        </div>
    )
};

const BoilingVerdict = ({ celsius }) => {
    if (celsius >= 100) {
        return <p style={verdictStyle}>The water would boil</p>;
    }

    if (!isNaN(celsius) && celsius !== "") {
        return <p style={safeStyle}>The water would not boil</p>
    }
    return null;
}

const TempCalculator = () => {
    // State holds the value and the scale that last updated the input
    const [state, setState] = useState({ value: "", scale: "c" });

    // Single source of truth update handler passed to both children
    const handleTemperatureChange = (value, scale) => {
        setState({ value, scale });
    }

    const celsius = state.scale === "f"
        ? tryConvert(state.value, toCelsius)
        : state.value;

    const fahrenheit = state.scale === "c"
        ? tryConvert(state.value, toFahrenheit)
        : state.value;

    return (
        <div style={calculatorStyle}>
            <h2>Temperature Converter</h2>

            <TemperatureInput
                scale="c"
                temperature={celsius}
                onTemperatureChange={handleTemperatureChange}
            />

            <TemperatureInput
                scale="f"
                temperature={fahrenheit}
                onTemperatureChange={handleTemperatureChange}
            />

            <BoilingVerdict celsius={celsius} />
        </div>
    )
}

export default TempCalculator;