import { useEffect, useRef } from "react";
import Layout from "../components/Layout";
import styles from "../styles/pages/home.module.css";

type HomeProps = { posts: any[] };

export default function Home({ posts }: HomeProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const verticalRef = useRef<HTMLDivElement | null>(null);
    const horizontalRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        const vertical = verticalRef.current;
        const horizontal = horizontalRef.current;
        if (!container || !vertical || !horizontal) return;

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let posX = targetX;
        let posY = targetY;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            targetX = e.clientX - rect.left;
            targetY = e.clientY - rect.top;
        };

        const animate = () => {
            posX += (targetX - posX) * 0.1;
            posY += (targetY - posY) * 0.1;

            vertical.style.left = `${posX}px`;
            horizontal.style.top = `${posY}px`;

            requestAnimationFrame(animate);
        };

        const handleClick = (e: MouseEvent) => {
            if (!container) return;
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            for (let i = 0; i < 80; i++) {
                const particle = document.createElement("div");
                particle.className = styles.particle;

                const hue = Math.random() * 360;
                particle.style.background = `hsl(${hue}, 100%, 50%)`;
                particle.style.boxShadow = `0 0 8px hsl(${hue}, 100%, 50%)`;

                particle.style.left = `${x}px`;
                particle.style.top = `${y}px`;
                container.appendChild(particle);

                const angle = Math.random() * 2 * Math.PI;
                const speed = Math.random() * 300 + 50;
                const duration = Math.random() * 0.8 + 0.7;

                particle.animate(
                    [
                        {
                            transform: `translate(0px, 0px) scale(1)`,
                            opacity: 1,
                        },
                        {
                            transform: `translate(${
                                Math.cos(angle) * speed
                            }px, ${Math.sin(angle) * speed}px) scale(0.5)`,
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

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("click", handleClick);
        animate();

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("click", handleClick);
        };
    }, []);

    return (
        <Layout>
            <div ref={containerRef} className={styles.container}>
                <div className={styles["grid-overlay"]}></div>
                <div
                    ref={verticalRef}
                    className={styles["highlight-vertical"]}
                ></div>
                <div
                    ref={horizontalRef}
                    className={styles["highlight-horizontal"]}
                ></div>
                <h1>The React Framework for the Web</h1>
                <p>Добро пожаловать в тестовое приложение на Next.js!</p>
                <p className={styles.coloredParagraph}>
                    <span>Страница </span>
                    <span className={styles.highlight}>Home</span>
                    <span>
                        {" "}
                        представляет собой интерактивный опыт с уникальной
                        визуализацией. В качестве фонового эффекта реализована{" "}
                    </span>
                    <span className={styles.highlight}>сетка с подсветкой</span>
                    <span>
                        , которая реагирует на движение курсора пользователя,
                        создавая ощущение живого пространства. Пересечение{" "}
                    </span>
                    <span className={styles.highlight}>
                        вертикальных и горизонтальных линий
                    </span>
                    <span>
                        {" "}
                        подсвечивается при наведении мыши, а при клике по экрану
                        запускается эффект разлетающихся{" "}
                    </span>
                    <span className={styles.highlight}>частиц</span>
                    <span>
                        , имитирующих мини-взрыв, что добавляет динамики и
                        интерактивности. Все элементы анимации плавно
                        перемещаются и изменяются, демонстрируя навыки работы с{" "}
                    </span>
                    <span className={styles.highlight}>
                        DOM, CSS-анимациями и requestAnimationFrame
                    </span>
                    <span>. Страница оформлена в стиле </span>
                    <span className={styles.highlight}>киберпанка</span>
                    <span>
                        {" "}
                        с контрастным темным фоном и неоновыми акцентами, что
                        подчеркивает визуальную составляющую.
                    </span>
                </p>
            </div>
        </Layout>
    );
}
