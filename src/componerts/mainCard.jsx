import { useEffect, useMemo } from "react";
import confetti from "canvas-confetti";
import sisterImg from "../assets/sister.jpg";

const MainCard = () => {
    const hearts = useMemo(
        () =>
            Array.from({ length: 18 }).map(() => ({
                left: Math.random() * 100,
                delay: Math.random() * 8,
                duration: 6 + Math.random() * 6,
                size: 14 + Math.random() * 20,
            })),
        []
    );

    const celebrate = () => {
        const end = Date.now() + 2000;
        const colors = ["#ff4d6d", "#ffdde1", "#ee9ca7", "#ffffff"];

        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60,
                spread: 70,
                origin: { x: 0 },
                colors,
            });

            confetti({
                particleCount: 4,
                angle: 120,
                spread: 70,
                origin: { x: 1 },
                colors,
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            celebrate();
        }, 1200);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="birthday-bg">
            {hearts.map((heart, index) => (
                <span
                    key={index}
                    className="floating-heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.duration}s`,
                        animationDelay: `${heart.delay}s`,
                    }}
                >
                    ❤️
                </span>
            ))}

            <div className="glass-card">
                <h1 className="typing-text">
                    Happy Birthday, Dear Sister! 🎉
                </h1>

                <div className="flex justify-center items-center h-full">
                    <img
                        src={sisterImg}
                        alt="For my sister"
                        className="birthday-avatar my-5"
                    />
                </div>

                <div className="birthday-message">
                    <p className="text-lg font-medium">
                        Dear Purno Apu, ❤️
                    </p>

                    <p>
                        On your special day, I just want to say thank you for always being
                        my guide, my friend, and my biggest supporter. May your life be
                        filled with endless happiness, good health, and beautiful memories.
                        May all your dreams come true.
                    </p>

                    <p>
                        Wishing you a wonderful birthday and an amazing year ahead! 🎂✨
                    </p>

                    <p className="birthday-signature">
                        — With love, Your Little Brother 💙
                    </p>
                </div>

                <button
                    onClick={celebrate}
                    className="birthday-button"
                >
                    🎉 Celebrate!
                </button>
            </div>
        </div>
    );
};

export default MainCard;