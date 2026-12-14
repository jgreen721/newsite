import React, { useMemo } from 'react';
import './Shingles.css'

const Shingles = ({ count }) => {
    let shingleColors = [
        "linear-gradient(180deg, #626773, #363b45)",
        "linear-gradient(180deg, #494c54, #252830)",
        "linear-gradient(180deg, #566475, #303b49)",
        "linear-gradient(180deg, #77736d, #48443f)",
        "linear-gradient(180deg, #5c5b65, #34323c)"
    ];

    let shingles = useMemo(() => {
        return Array.from({ length: count }).map((_, idx) => {
            return {
                id: idx + 1,
                color: shingleColors[Math.floor(Math.random() * shingleColors.length)]
            }

        })
    }, []);


    return (
        <div className="shingles">

            {shingles.map(shingle => (
                <div key={shingle.id} style={{ background: shingle.color }} className="shingle"></div>
            ))}
        </div>
    )
};

export default Shingles;