import { useState, useEffect, useMemo } from "react";
import Layout from "../components/Layout";
import styles from "../styles/pages/dashboard.module.css";

type Post = {
    id: number;
    title: string;
    body: string;
};

type DashboardProps = { posts: Post[] };

export default function Dashboard({ posts }: DashboardProps) {
    const [filter, setFilter] = useState("");
    const [displayedPosts, setDisplayedPosts] = useState<Post[]>([]);
    const [count, setCount] = useState(5);
    const [loading, setLoading] = useState(true);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        setLoading(true);
        setShowButton(false);
        const timer = setTimeout(() => {
            setDisplayedPosts(posts.slice(0, count));
            setLoading(false);
            setShowButton(true);
        }, 800);
        return () => clearTimeout(timer);
    }, [count, posts]);

    const [inputValue, setInputValue] = useState("");
    useEffect(() => {
        const timer = setTimeout(() => setFilter(inputValue), 300);
        return () => clearTimeout(timer);
    }, [inputValue]);

    const filteredPosts = useMemo(
        () =>
            displayedPosts.filter((post) =>
                post.title.toLowerCase().includes(filter.toLowerCase())
            ),
        [displayedPosts, filter]
    );

    const loadMore = () => setCount((prev) => Math.min(prev + 5, posts.length));

    return (
        <Layout>
            <div className={styles.container}>
                <h1>Dashboard (SSR)</h1>
                <p style={{ color: "#646464" }}>
                    Страница Dashboard представляет собой интерактивный
                    интерфейс для отображения списка постов, получаемых через
                    SSR с API jsonplaceholder. Она демонстрирует работу с
                    фильтрацией, пагинацией и плавной анимацией элементов. В
                    верхней части находится поле фильтра, которое позволяет
                    искать посты по заголовку с debounce, обеспечивая
                    оптимизированную реакцию на ввод пользователя. Посты
                    выводятся в виде карточек в grid-сетке, каждая из которых
                    имеет эффект появления с анимацией и при наведении слегка
                    поднимается с подсветкой, создавая интерактивное ощущение.
                    При первоначальной загрузке данных отображается
                    скелетон-загрузка, чтобы пользователю было понятно, что
                    данные подгружаются, а кнопка Load More динамически
                    подгружает следующие элементы, исчезая, когда все посты
                    показаны. Дизайн страницы выдержан в темной цветовой гамме с
                    контрастными элементами, что подчеркивает аккуратную и
                    современную визуализацию данных.
                </p>
                <input
                    className={styles.filterInput}
                    type="text"
                    placeholder="Фильтр по title..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <div className={styles.postsGrid}>
                    {loading ? (
                        Array.from({ length: count }).map((_, i) => (
                            <div key={i} className={styles.skeletonCard}></div>
                        ))
                    ) : filteredPosts.length > 0 ? (
                        filteredPosts.map((post, index) => (
                            <div
                                key={post.id}
                                className={styles.postCard}
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <h2>{post.title}</h2>
                                <p>{post.body}</p>
                            </div>
                        ))
                    ) : (
                        <p>Ничего не найдено</p>
                    )}
                </div>
                {!filter && !loading && showButton && count < posts.length && (
                    <button className={styles.loadMore} onClick={loadMore}>
                        Load More
                    </button>
                )}
            </div>
        </Layout>
    );
}

export async function getServerSideProps() {
    const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=20"
    );
    const posts = await res.json();
    return { props: { posts } };
}
