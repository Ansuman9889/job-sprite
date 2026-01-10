import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const onMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            // Detect hover on interactive elements
            const target = e.target;
            // Traverse up to find clickable parents (links, buttons, inputs, etc.)
            const clickable = target.closest('a, button, input, textarea, [role="button"], .group');

            // Expand cursor on clickable elements
            setIsHovering(!!clickable);
        };

        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference"
            animate={{
                x: mousePos.x - (isHovering ? 20 : 6),
                y: mousePos.y - (isHovering ? 20 : 6),
                width: isHovering ? 40 : 12,
                height: isHovering ? 40 : 12,
            }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
                mass: 0.5
            }}
        />
    );
};

export default CustomCursor;
