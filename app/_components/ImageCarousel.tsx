"use client"

import { useEffect, useState } from "react"

export default function ImageCarousel({ images, logo, alt, background, hovered, interval = 1000 }: {
    images: string[]
    logo: string
    alt: string
    background?: string
    hovered: boolean
    interval?: number
}) {
    const [ index, setIndex ] = useState(0)

    useEffect(() => {
        if (!hovered) {
            setIndex(0)
            return
        }
        if (images.length < 2) return
        const id = setInterval(() => setIndex((i) => (i + 1) % images.length), interval)
        return () => clearInterval(id)
    }, [ hovered, images.length, interval ])

    return (
        <div
            style={ background ? { backgroundColor: background } : undefined }
            className={ `relative aspect-16/10 w-full overflow-hidden border-b border-line bg-surface transition-[border-radius] duration-500 ease-out rounded-t-2xl` }
        >
            <div className={ `absolute inset-0 transition-[padding] duration-500 ease-out ${ hovered ? "p-6" : "p-0" }` }>
                <div className="relative h-full w-full">
                    { hovered ? images.map((src, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={ src }
                            src={ src }
                            alt={ i === 0 ? alt : "" }
                            aria-hidden={ i !== index }
                            className={ `absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700 ${ i === index ? "opacity-100" : "opacity-0" }` }
                        />
                    )) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={ logo } alt={ alt } className="absolute inset-0 m-auto h-1/2 w-auto max-w-[60%] object-contain" />
                    ) }
                </div>
            </div>
        </div>
    )
}
