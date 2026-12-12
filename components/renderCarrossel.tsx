import { useState, useEffect, useCallback } from "react"

interface RenderImgsProps {
    images: string[]
}

export default function RenderImgs({images}: RenderImgsProps) {
    const [index, setIndex] = useState<number>(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const goLeft = useCallback(() => {
        setIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        )
    }, [images.length])

    const goRight = useCallback(() => {
        setIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        )
    }, [images.length])

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!isModalOpen) return
        if (e.key === 'Escape') {
            setIsModalOpen(false)
        } else if (e.key === 'ArrowLeft') {
            goLeft()
        } else if (e.key === 'ArrowRight') {
            goRight()
        }
    }, [isModalOpen, goLeft, goRight])

    useEffect(() => {
        if (isModalOpen) {
            document.addEventListener('keydown', handleKeyDown)
            document.body.style.overflow = 'hidden'
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = 'unset'
        }
    }, [isModalOpen, handleKeyDown])

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    return (
        <>
            <div className="carousel-container" onClick={openModal} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openModal()}>
                <button className="carousel-btn left" onClick={(e) => { e.stopPropagation(); goLeft() }} aria-label="Previous image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>

                <div className="carousel-track">
                    <img
                        src={images[index]}
                        alt={`Project screenshot ${index + 1}`}
                        className="carousel-img"
                    />
                </div>

                <button className="carousel-btn right" onClick={(e) => { e.stopPropagation(); goRight() }} aria-label="Next image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>

                <div className="carousel-indicators">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            className={`carousel-dot ${i === index ? 'active' : ''}`}
                            onClick={(e) => { e.stopPropagation(); setIndex(i) }}
                            aria-label={`Go to image ${i + 1}`}
                        />
                    ))}
                </div>

                <div className="carousel-hint">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                        <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                    <span>Clique para ampliar</span>
                </div>
            </div>

            {isModalOpen && (
                <div className="image-modal" onClick={closeModal} role="dialog" aria-modal="true" aria-label="Imagem ampliada">
                    <div className="modal-backdrop" />
                    <button className="modal-close" onClick={closeModal} aria-label="Fechar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                    <button className="modal-btn left" onClick={(e) => { e.stopPropagation(); goLeft() }} aria-label="Imagem anterior">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                    <div className="modal-content">
                        <img
                            src={images[index]}
                            alt={`Project screenshot ${index + 1}`}
                            className="modal-img"
                        />
                    </div>
                    <button className="modal-btn right" onClick={(e) => { e.stopPropagation(); goRight() }} aria-label="Próxima imagem">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>
                    <div className="modal-indicators">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                className={`modal-dot ${i === index ? 'active' : ''}`}
                                onClick={(e) => { e.stopPropagation(); setIndex(i) }}
                                aria-label={`Ir para imagem ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}