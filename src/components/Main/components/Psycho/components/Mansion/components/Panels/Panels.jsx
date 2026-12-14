import React, { useMemo } from 'react';
import './Panels.css'

const Panels = ({ count }) => {
    const panels = useMemo(() => {
        const woodColors = [
            "#493027", // Dark walnut
            "#583A2D", // Aged oak
            "#3D2923", // Deep weathered brown
            "#654536", // Faded reddish wood
            "#4C352B", // Smoked chestnut
        ];
        return Array.from({ length: count }, (_, idx) => {
            let color = woodColors[Math.random() * woodColors.length | 0];
            return {
                id: idx + 1,
                color,
            }
        })
    })


    return (
        <div className="side-panels-container">
            {panels.map(panel => (
                <div className="side-panel" key={panel.id} style={{ background: panel.color }}></div>
            ))}
        </div>

    )

}

export default Panels;