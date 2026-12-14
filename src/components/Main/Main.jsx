import React from 'react';
import { Psycho } from "./components"
import './Main.css'

const Main = () => {
    return (
        <div className="main-container">
            <div className="main-animate-container">
                <Psycho />
            </div>
        </div>
    );
};

export default Main;