import { useEffect, useState } from "react";

export const useTypewriter = (text: string, speed = 50) => {
    const [displayText, setDisplayText] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        let i = 0;
        let timer: ReturnType<typeof setTimeout> | null = null;

        setDisplayText("");
        setIsComplete(false);

        const tick = () => {
            i += 1;
            setDisplayText(text.slice(0, i));
            if (i >= text.length) {
                setIsComplete(true);
                return;
            }
            timer = setTimeout(tick, speed);
        };

        timer = setTimeout(tick, speed);

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [text, speed]);

    return { displayText, isComplete };
};

export const useScrambleText = (targetText: string, speed = 30, duration = 2000) => {
    const [displayText, setDisplayText] = useState(targetText);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

    useEffect(() => {
        let startTime = Date.now();
        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            if (progress === 1) {
                setDisplayText(targetText);
                clearInterval(timer);
            } else {
                setDisplayText(
                    targetText
                        .split("")
                        .map((char, index) => {
                            if (char === " ") return " ";
                            if (index < targetText.length * progress) return char;
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join("")
                );
            }
        }, speed);

        return () => clearInterval(timer);
    }, [targetText, speed, duration]);

    return displayText;
};
