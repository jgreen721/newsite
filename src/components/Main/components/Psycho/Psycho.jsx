import React, { useMemo } from 'react';
import { Mansion, Grass, Stairs, Fog } from "./components"
import './Psycho.css'




const Psycho = () => {

    return (
        <div className="psycho-scene-container">
            <div className="mansion-layer">
                <Mansion />
            </div>
            <div className="grass-layer">
                <Fog />
                <Stairs />
                <div className="grass-container-1"></div>
                <div className="grass-container-2"></div>
                <div className="grass-container-3"></div>
                <Grass />
            </div>
        </div>
    );
};

export default Psycho;