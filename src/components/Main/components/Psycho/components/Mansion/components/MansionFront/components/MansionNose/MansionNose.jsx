import React from 'react';
import { Panels, Shingles } from "../../../"
import './MansionNose.css'


const MansionNose = () => {


    return (
        <div className="mansion-nose-container">

            {/* FRONT NOSE SIDE SECTION */}
            <div className="mansion-nose-side-section">
                {/* Mansion Nose Roof  */}
                <div className="mansion-nose-roof-container front-nose-roof-container">
                    <div className="mansion-nose-roof-trim"></div>
                    <div className="mansion-nose-roof">
                        <Shingles count={115} />
                        <div className="nose-roof-window-container">
                            <div className="nose-roof-window-top"></div>
                            <div className="nose-roof-window"></div>
                        </div>
                    </div>
                </div>
                <div className="mansion-nose-upper-trim">
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                </div>

                <div className="mansion-nose-house-side">
                    <div className="mansion-nose-side-panel">
                        <Panels count={50} />
                    </div>
                    <div className="mansion-nose-house-window-section">

                        <div className="mansion-nose-window left-nose-window"></div>
                        <div className="mansion-nose-window center-nose-window">
                            <div className="center-window-curtain center-window-curtain-left"></div>
                            <div className="center-window-curtain center-window-curtain-right"></div>
                        </div>
                        <div className="mansion-nose-window right-nose-window"></div>

                    </div>
                    <div className="awning-container front-awning-container">
                        <div className="awning front-awning">
                            <Shingles count={100} />
                        </div>

                    </div>
                    <div className="porch-beams">
                        <div className="porch-beam"></div>
                        <div className="porch-beam"></div>
                    </div>
                    <div className="mansion-nose-front-porch">
                        <div className="door"></div>
                    </div>
                </div>
            </div>


            {/* LEFT SIDE SECTION  */}

            < div className="mansion-nose-side-section left-nose-side-section" >
                <div className="mansion-nose-roof-container left-nose-roof-container">
                    <div className="mansion-nose-roof-trim"></div>
                    <div className="mansion-nose-roof">
                        <Shingles count={115} />

                    </div>
                </div>
                <div className="mansion-nose-upper-trim">
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                </div>

                <div className="mansion-nose-house-side">
                    <div className="mansion-nose-side-panels">
                        <Panels count={50} />
                    </div>

                    <div className="awning-container left-awning-container">
                        <div className="awning left-awning">
                            <Shingles count={100} />
                        </div>
                    </div>
                    <div className="porch-beams">
                        <div className="porch-beam"></div>
                        <div className="porch-beam"></div>
                        <div className="porch-spindles">
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                        </div>
                    </div>
                </div>
            </div >



            {/* RIGHT SIDE SECTION  */}

            < div className="mansion-nose-side-section right-nose-side-section" >
                <div className="mansion-nose-roof-container left-nose-roof-container">
                    <div className="mansion-nose-roof-trim"></div>
                    <div className="mansion-nose-roof">
                        <Shingles count={115} />

                    </div>
                </div>
                <div className="mansion-nose-upper-trim">
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                    <div className="trim-posts-section">
                        <div className="trim-post"></div>
                        <div className="trim-post"></div>
                    </div>
                </div>

                <div className="mansion-nose-house-side">
                    <div className="mansion-nose-side-panels">
                        <Panels count={50} />
                    </div>

                    <div className="awning-container right-awning-container">
                        <div className="awning left-awning">
                            <Shingles count={100} />
                        </div>
                    </div>
                    <div className="porch-beams">
                        <div className="porch-beam"></div>
                        <div className="porch-beam"></div>
                        <div className="porch-spindles">
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                            <div className="spindle"></div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    )
}

export default MansionNose;