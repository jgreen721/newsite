import React from 'react';
import './Lamp.css'

const Lamp = ({ className, posX, posY, scale }) => {
    return (
        <div style={{ '--pos-x': posX, '--pos-y': posY, "--scale": scale }} className={`lamp-container ${className}`}>
            <div className="lamp-post"></div>
            <div className="lamp-top-container">
                <div className="lamp-top">
                    <div className="lamp-shade-container">
                        <div className="lamp-shade-top"></div>
                        <div className="lampshade"></div>
                        <div className="lampshade-lightbulb"></div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Lamp;