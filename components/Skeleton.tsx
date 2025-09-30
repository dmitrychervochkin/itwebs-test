type SkeletonProps = {
    count?: number;
};

export default function Skeleton({ count = 5 }: SkeletonProps) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        background: "#1e1e1e",
                        height: "100px",
                        borderRadius: "12px",
                        marginBottom: "20px",
                        animation: "pulse 1.2s infinite",
                    }}
                />
            ))}
        </>
    );
}
