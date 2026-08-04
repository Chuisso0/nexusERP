import { useState, useEffect } from "react";

export default function CountUp({ target, duration = 1000, prefix = "", suffix = "", isCurrency = false }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTimestamp = null;
        const endValue = Number(target) || 0;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Desaceleração suave (ease-out)
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);

            setCount(easeOutProgress * endValue);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    }, [target, duration]);

    const formatValue = (val) => {
        if (isCurrency) {
            return val.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        }
        return Math.floor(val).toLocaleString("pt-BR");
    };

    return (
        <span>
            {prefix}{formatValue(count)}{suffix}
        </span>
    );
}