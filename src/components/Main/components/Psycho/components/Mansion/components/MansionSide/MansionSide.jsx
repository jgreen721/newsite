import React from 'react';
import { Panels, Shingles } from "../"
import './MansionSide.css'

const MansionSide = ({ side }) => {


    return (
        <div className={`mansion-side mansion-${side}`}>
            <div className={`mansion-side-roof-container roof-${side}`}>
                <div className="mansion-side-roof">
                    <Shingles count={300} />
                </div>
            </div>
            <div className="mansion-side-house">

                <Panels count={20} />
                <div className="side-windows">
                    <div className="side-window">
                        <div className="window-frame"></div>
                        <div className="side-window-trim"></div>
                        <div className="side-window-glass">
                            <div className="side-window-horiz-frame"></div>
                        </div>
                    </div>
                    <div className="side-window">
                        <div className="window-frame"></div>
                        <div className="side-window-trim"></div>
                        <div className="side-window-glass">
                            <div className="side-window-horiz-frame"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MansionSide;