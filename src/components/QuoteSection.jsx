import React, { useState, useEffect } from 'react';
import './QuoteSection.css';

const QuoteSection = () => {
    const [quote, setQuote] = useState({ content: "Hope is the thing with feathers that perches in the soul.", author: "Emily Dickinson" });
    const [loading, setLoading] = useState(true);
    const [isAnimating, setIsAnimating] = useState(false);

    // Fallback quotes in case API fails
    const fallbackQuotes = [
        { content: "The human spirit is stronger than anything that can happen to it.", author: "C.C. Scott" },
        { content: "Once you choose hope, anything’s possible.", author: "Christopher Reeve" },
        { content: "Courage is not the absence of fear, but the triumph over it.", author: "Nelson Mandela" },
        { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
    ];

    const fetchQuote = async () => {
        setIsAnimating(true);
        // Short delay to show animation even if API is instant
        setTimeout(() => setIsAnimating(false), 500);

        try {
            const response = await fetch('https://api.quotable.io/random?tags=inspirational');
            if (!response.ok) throw new Error("API call failed");
            const data = await response.json();
            setQuote({ content: data.content, author: data.author });
        } catch (error) {
            console.warn("API failed, using fallback:", error);
            const randomFallback = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
            setQuote(randomFallback);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
        const interval = setInterval(fetchQuote, 30000); // Auto-refresh every 30s
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="quote-section">
            <div className={`quote-card ${isAnimating ? 'fade-refresh' : ''}`}>
                {loading ? (
                    <div className="loading-spinner"></div>
                ) : (
                    <>
                        <div className="quote-icon">❝</div>
                        <p className="quote-text">{quote.content}</p>
                        <p className="quote-author">— {quote.author}</p>
                        <button
                            onClick={fetchQuote}
                            className="refresh-quote-btn"
                            title="Get new quote"
                        >
                            ⟳ New Quote
                        </button>
                    </>
                )}
            </div>
        </section>
    );
};

export default QuoteSection;
