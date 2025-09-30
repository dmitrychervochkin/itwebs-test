import { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/layout.module.css";
import "../styles/globals.css";

export default function Layout({ children }: { children: ReactNode }) {
    const router = useRouter();

    const links = [
        { href: "/", label: "Home" },
        { href: "/dashboard", label: "Dashboard" },
        { href: "/profile", label: "Profile" },
        { href: "/live", label: "Live" },
    ];

    return (
        <div>
            <header className={styles.header}>
                <h1>Next.js</h1>
                <nav className={styles.nav}>
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            style={{
                                color: router.pathname === href ? "white" : "",
                            }}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <div>
                    <p style={{ color: "#646464", fontSize: "12px" }}>
                        {" "}
                        Created by{" "}
                    </p>
                    <p style={{ color: "#a2a2a2" }}> dmitrychervochkin</p>
                </div>
            </header>
            <main className={styles.main}>{children}</main>
        </div>
    );
}
