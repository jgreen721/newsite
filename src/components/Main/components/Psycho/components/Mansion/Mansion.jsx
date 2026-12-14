import React, { useMemo } from 'react';
import { MansionSide, MansionFront } from "./components"
import './Mansion.css'
import { MansionNose } from './components/MansionFront/components';







const Mansion = () => {




    return (
        <div className="mansion-container">
            <div className="mansion">
                <MansionSide side="left" />
                {/* <MansionSide side="right" />  */}
                <MansionFront />
                <div className="mansion-side mansion-front"></div>
            </div>
            {/* <MansionNose /> */}
        </div>
    );
};

export default Mansion;