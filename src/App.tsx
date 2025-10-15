import { useState } from "react";
import example from "./assets/example.json";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
    const [count, setCount] = useState(0);
    console.log(8, example);
    console.log(import.meta.env.VITE_APP_NAME); // "My App"
    console.log(import.meta.env.VITE_APP_VERSION); // "1.0.0"
    console.log(import.meta.env.VITE_API_URL); // "https://api.example.com"
    console.log(import.meta.env.VITE_API_TIMEOUT); // "5000"
    console.log(import.meta.env.VITE_DATABASE_HOST); // "localhost"
    console.log(import.meta.env.VITE_FEATURES_ENABLE_ANALYTICS); // "true"

    return (
        <div className="App">
            <div>
                <a href="https://vitejs.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://reactjs.org" target="_blank">
                    <img
                        src={reactLogo}
                        className="logo react"
                        alt="React logo"
                    />
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <div>{example.a}</div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </div>
    );
}

export default App;
