import React, { useMemo } from 'react';
import './Grass.css'

const grassColors = [
    // Dying greens
    "#69734A",
    "#788052",
    "#85895B",
    "#626D45",
    "#92936A",

    // Green-brown transition
    "#85805A",
    "#92845C",
    "#777451",
    "#9A9066",
    "#746C49",

    // Dry, dead grass
    "#A38C60",
    "#B39A6D",
    "#C0A77A",
    "#99805A",
    "#AD956F",

    // Dark, weathered blades
    "#595A3D",
    "#6C6043",
    "#786648",
    "#514F37"
];

const Grass = () => {


    const grassBlades = useMemo(() => {
        return Array.from({ length: 100 }, (_, idx) => {
            let height = Math.random() * 25 + 15;
            let color = grassColors[Math.random() * grassColors.length | 0];
            let grassDir = Math.random() > .5 ? 'left' : 'right';
            return {
                id: idx + 1,
                height: `${height}vmin`,
                width: `${height / 2}vmin`,
                left: Math.random() > .5 ? `${Math.random() * 55}%` : `${Math.random() * 15 + 85}%`,
                top: `${Math.random() * 100}%`,
                radius: `${Math.random() * 50 + 15}%`,
                color,
                borderClass: Math.random() > .5 ? `grass-blade-${grassDir}` : `grass-blade-${grassDir}`,
                animation: Math.random() > .5 ? `blowing-grass-${grassDir}` : '',
                duration: `${Math.random() * 10 + 4}s`
            }
        })
    }, [])
    return (
        <div className="grass-blades-container">
            {grassBlades.map(blade => (
                <div key={blade.id} className={`grass-blade ${blade.borderClass} ${blade.animation}`} style={{ height: blade.height, width: blade.width, "--color": blade.color, left: blade.left, top: blade.top, "--radius": blade.radius, "--duration": blade.duration }}></div>
            ))}
        </div>
    );
};

export default Grass;