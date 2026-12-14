import React from 'react';
import { MansionNose } from "./components"
import { Panels, Shingles } from "../"
import './MansionFront.css'



const MansionFront = ({ panels }) => {


    return (
        <div className={`mansion-side mansion-front`}>
            <div className={`mansion-side-roof-container roof-front`}>
                <div className="mansion-side-roof">
                    <Shingles count={300} />
                </div>
            </div>
            <div className="mansion-side-house">
                <div className="side-panels-container">
                    <Panels count={25} />
                </div>
                <div className="mansion-front-windows">
                    <div className="front-windows-row">
                        <div className="window scene-window">
                            <div className="window-frame"></div>
                            <div className="window-trim"></div>
                            <div className="window-glass">
                                <div className="window-horiz-frame"></div>
                            </div>
                        </div>
                        <div className="window">
                            <div className="window-frame"></div>
                            <div className="window-trim"></div>
                            <div className="window-glass">
                                <div className="window-horiz-frame"></div>
                            </div>
                        </div>
                    </div>
                    <div className="front-windows-row">
                        <div className="window">
                            <div className="window-frame"></div>
                            <div className="window-trim"></div>
                            <div className="window-glass">
                                <div className="window-horiz-frame"></div>
                            </div>
                        </div>
                        <div className="window">
                            <div className="window-frame"></div>
                            <div className="window-trim"></div>
                            <div className="window-glass">
                                <div className="window-horiz-frame"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <MansionNose />
        </div>
    )
}

export default MansionFront;