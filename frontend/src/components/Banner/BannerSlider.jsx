import { useState, useEffect } from "react";
import "./BannerSlider.css";

function BannerSlider({ banners }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!banners?.length) return;
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % banners.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [banners]);

    if (!banners?.length) return null;

    // Figma layout — 3 banners: left small, center big, right small
    if (banners.length >= 3) {
        return (
            <div className="banner-grid">
                {/* Left small banner */}
                <div className="banner-side">
                    <img
                        src={`http://localhost:5000${banners[0].image}`}
                        alt={banners[0].title}
                    />
                </div>

                {/* Center big banner */}
                <div className="banner-main">
                    <img
                        src={`http://localhost:5000${banners[1].image}`}
                        alt={banners[1].title}
                    />
                    {/* Dots for slider feel */}
                    <div className="banner-dots">
                        {banners.map((_, i) => (
                            <span
                                key={i}
                                className={`bdot ${i === current ? "active" : ""}`}
                                onClick={() => setCurrent(i)}
                            />
                        ))}
                    </div>
                    {/* Arrows */}
                    <button className="barrow left"
                        onClick={() =>
                            setCurrent((p) => (p - 1 + banners.length) % banners.length)
                        }>‹</button>
                    <button className="barrow right"
                        onClick={() =>
                            setCurrent((p) => (p + 1) % banners.length)
                        }>›</button>
                </div>

                {/* Right small banner */}
                <div className="banner-side">
                    <img
                        src={`http://localhost:5000${banners[2].image}`}
                        alt={banners[2].title}
                    />
                </div>
            </div>
        );
    }

    // Fallback: simple slider if less than 3 banners
    return (
        <div className="banner-slider">
            <div
                className="slides"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {banners.map((b, i) => (
                    <div className="slide" key={i}>
                        <img
                            src={`http://localhost:5000${b.image}`}
                            alt={b.title}
                        />
                    </div>
                ))}
            </div>
            <div className="dots">
                {banners.map((_, i) => (
                    <span
                        key={i}
                        className={`dot ${i === current ? "active" : ""}`}
                        onClick={() => setCurrent(i)}
                    />
                ))}
            </div>
            <button className="arrow left"
                onClick={() =>
                    setCurrent((p) => (p - 1 + banners.length) % banners.length)
                }>‹</button>
            <button className="arrow right"
                onClick={() =>
                    setCurrent((p) => (p + 1) % banners.length)
                }>›</button>
        </div>
    );
}

export default BannerSlider;