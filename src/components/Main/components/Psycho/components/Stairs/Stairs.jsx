import React, { useMemo } from 'react';
import Lamp from "./Lamp/Lamp"
import './Stairs.css';

const Stairs = () => {
    const stairs = useMemo(() => {
        const offsets = [
            0, -10, -20, -10, 0, 10,
            20, 30, 40, 50, 40, 30,
            20, 10, 0, -10, -20, -10,
            0, 10, 20, 30, 40, 50
        ];



        const colors = [
            `radial-gradient(ellipse at 20% 30%, #77766e 0%, transparent 65%),
     radial-gradient(circle at 80% 75%, #454640 0%, transparent 60%),
     linear-gradient(135deg, #64645e, #50514c)`,

            `radial-gradient(ellipse at 75% 20%, #858278 0%, transparent 55%),
     radial-gradient(circle at 15% 85%, #3f413d 0%, transparent 70%),
     linear-gradient(160deg, #66665f, #55564f)`,

            `radial-gradient(circle at 40% 65%, #4a4b45 0%, transparent 65%),
     radial-gradient(ellipse at 90% 15%, #79786e 0%, transparent 60%),
     linear-gradient(120deg, #60615a, #4c4d48)`,

            `radial-gradient(ellipse at 10% 80%, #817e72 0%, transparent 55%),
     radial-gradient(circle at 70% 35%, #42443f 0%, transparent 65%),
     linear-gradient(145deg, #62625b, #53544e)`
        ];

        return offsets.map((offset, idx) => ({
            id: idx,
            offsetX: `${offset}px`,
            color: colors[Math.floor(Math.random() * colors.length)]
        }));
    }, []);

    return (
        <div className="stairs">
            <Lamp posX="0px" posY="-50px" scale="1" className="lamp-left" />
            <Lamp posX="100%" posY="-18vmin" scale=".65" className="lamp-right" />
            <Lamp posX="110%" posY="40%" scale="1.25" className="lamp-right" />
            {/* <Lamp posX="0px" posY="-250px" scale=".5" className="lamp-left" /> */}
            {stairs.map(stair => (
                <div
                    key={stair.id}
                    className="stair"
                    style={{
                        "--offset-x": stair.offsetX,
                        "--stair-color": stair.color
                    }}
                />
            ))}
        </div>
    );
};

export default Stairs;
