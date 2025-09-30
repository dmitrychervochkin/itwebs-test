import { useState } from "react";
import Layout from "../components/Layout";
import styles from "../styles/pages/profile.module.css";

export default function Profile() {
    const [isModalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState<{
        message: string;
        type: "success" | "error";
    } | null>(null);
    const [dragOver, setDragOver] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !file) {
            setToast({ message: "Заполните все поля", type: "error" });
            setTimeout(() => setToast(null), 3000);
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("name", name);
        formData.append("file", file);

        try {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "POST",
                    body: formData,
                }
            );
            if (res.ok) {
                setToast({
                    message: "Данные успешно отправлены!",
                    type: "success",
                });
                setName("");
                setFile(null);
                setModalOpen(false);
            } else {
                setToast({ message: "Ошибка при отправке", type: "error" });
            }
        } catch {
            setToast({ message: "Ошибка сети", type: "error" });
        } finally {
            setLoading(false);
            setTimeout(() => setToast(null), 3000);
        }
    };

    return (
        <Layout>
            <div className={styles.container}>
                <h1>Profile Page</h1>
                <p
                    style={{
                        color: "#646464",
                        backgroundColor: "black",
                        padding: "20px",
                        borderRadius: "20px",
                    }}
                >
                    Страница Profile представляет собой демонстрацию
                    интерактивной формы через модальное окно. Пользователь может
                    открыть модалку и заполнить текстовое поле с именем и
                    загрузить аватар через файл. Реализована простая валидация:
                    если поля пустые, форма не отправляется, а при успешном
                    заполнении отображается подтверждение успешной отправки. На
                    фоне страницы движутся неоновые точки, создавая динамический
                    визуальный эффект и подчеркивая современный дизайн
                    интерфейса. Страница демонстрирует умение работать с
                    модальными окнами, управлением состоянием в React,
                    обработкой форм и файлов, а также с визуальными эффектами,
                    показывая владение фронтенд-технологиями и современными
                    подходами к UX.
                </p>
                <button
                    className={styles.openModal}
                    onClick={() => setModalOpen(true)}
                >
                    Открыть модальное окно
                </button>

                {isModalOpen && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modal}>
                            <h2>Форма профиля</h2>

                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    placeholder="Ваше имя"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />

                                <div
                                    className={`${styles.fileDrop} ${
                                        dragOver ? styles.dragOver : ""
                                    }`}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setDragOver(true);
                                    }}
                                    onDragLeave={() => setDragOver(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setDragOver(false);
                                        if (e.dataTransfer.files[0])
                                            setFile(e.dataTransfer.files[0]);
                                    }}
                                    onClick={() =>
                                        document
                                            .getElementById("fileInput")
                                            ?.click()
                                    }
                                >
                                    {file
                                        ? file.name
                                        : "Перетащите файл сюда или нажмите"}
                                </div>

                                <input
                                    id="fileInput"
                                    type="file"
                                    style={{ display: "none" }}
                                    onChange={(e) =>
                                        setFile(e.target.files?.[0] || null)
                                    }
                                />

                                {file && file.type.startsWith("image/") && (
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className={styles.filePreview}
                                    />
                                )}
                                <div>
                                    <button type="submit" disabled={loading}>
                                        {loading ? "Отправка..." : "Отправить"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(false)}
                                        className={styles.closeModal}
                                    >
                                        Закрыть
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {toast && (
                    <div
                        className={styles.toast}
                        style={{
                            background:
                                toast.type === "success"
                                    ? "#00ff2a"
                                    : "#ff3e3e",
                        }}
                    >
                        {toast.message}
                    </div>
                )}
            </div>
        </Layout>
    );
}
