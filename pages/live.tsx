import { useEffect, useRef, useState } from "react";
import Layout from "../components/Layout";
import styles from "../styles/pages/live.module.css";

export default function Live() {
    const [count, setCount] = useState(0);
    const [log, setLog] = useState<string[]>([]);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8080");

        ws.onopen = () => {
            setLog((prev) => ["Connected to WebSocket", ...prev]);
        };

        ws.onmessage = (e) => {
            try {
                const data = JSON.parse(e.data);
                if (data.count !== undefined) {
                    setCount(data.count);
                    setLog((prev) =>
                        [`New count: ${data.count}`, ...prev].slice(0, 10)
                    );
                    createParticles();
                }
            } catch {}
        };

        return () => ws.close();
    }, []);

    const createParticles = () => {
        if (!containerRef.current) return;
        const container = containerRef.current;

        const rect = container.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = 150;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement("div");
            particle.className = styles.particle;
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;
            container.appendChild(particle);

            const angle = Math.random() * 2 * Math.PI;
            const distance = Math.random() * 100 + 50;
            const duration = Math.random() * 0.6 + 0.4;

            particle.animate(
                [
                    { transform: "translate(0, 0)", opacity: 1 },
                    {
                        transform: `translate(${
                            Math.cos(angle) * distance
                        }px, ${Math.sin(angle) * distance}px)`,
                        opacity: 0,
                    },
                ],
                {
                    duration: duration * 1000,
                    easing: "ease-out",
                    fill: "forwards",
                }
            );

            setTimeout(() => particle.remove(), duration * 1000);
        }
    };

    return (
        <Layout>
            <div ref={containerRef} className={styles.container}>
                <h1>Live Counter (Local WebSocket)</h1>
                <p style={{ color: "#646464" }}>
                    Страница Live представляет собой интерактивный счетчик,
                    который отображает данные, получаемые через WebSocket.
                    Каждый новый приходящий счетчик запускает эффект
                    разноцветных неоновых частиц, создавая динамичную и
                    визуально эффектную реакцию на события. Внизу страницы выводится лог последних
                    событий с плавной анимацией появления сообщений, что
                    демонстрирует работу с динамическими данными и их
                    визуализацией. Дизайн выдержан в темной цветовой гамме с
                    контрастными неоновыми акцентами, а плавные эффекты частиц и
                    анимации текста показывают умение работать с WebSocket, DOM,
                    анимациями и современными подходами к интерактивному UX.
                </p>
                <div className={styles.counter}>{count}</div>
                <div className={styles.log}>
                    {log.map((msg, i) => (
                        <div key={i} className={styles.logItem}>
                            {msg}
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
