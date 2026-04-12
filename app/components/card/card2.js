import { useState } from "react";
import Image from "next/image";

const cardTwo = () => {
    const [hovered, setHovered] = useState(false);
    const [index, setIndex] = useState(0);

    const secondCard = {
        image: "/images/card-2.svg"
    };

    const hoverCards2 = [
        {
            text: "Focused faces—learning mode: ON!",
            image: "/images/card2-person1.png",
        },
        {
            text: "Laptops, lessons, and a whole lot of growth!",
            image: "/images/card2-person2.png",
        },
    ];

    const arrowButton = {
        prev: "/images/prev-arrow.svg",
        next: "/images/next-arrow.svg",
    }

    const hasMultiple = hoverCards2.length > 1;
    const isFirstSlide = index === 0;

    const next = () => {
        if (index < hoverCards2.length - 1) {
        setIndex(index + 1);
        }
    };

    const prev = () => {
        if (index > 0) {
        setIndex(index - 1);
        }
    };

    return (
        <div
        className="relative w-[592px] h-[341px]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        >
            <div
                className={`absolute inset-0 bg-[#5492A0] rounded-[30px] p-[35px] pt-[58px] pb-[58px] pr-[206px] flex items-center gap-6 transition-all duration-500 ${
                isFirstSlide && !hovered
                    ? "translate-x-0 opacity-100 z-10"
                    : "-translate-x-16 opacity-0 pointer-events-none"
                }`}
            >
                <Image
                    src={secondCard.image}
                    width={245}
                    height={431}
                    alt="Card1 image"
                    loading="lazy"
                    className="absolute right-[-6px] bottom-[-110px] float"
                />

                <div>
                    <h2 className="text-white text-[32px] leading-[1.2] font-bold mb-[10px]">
                    Learn by Doing
                    </h2>
                    <p className="text-white text-[24px] leading-[1.2] font-medium mb-[32px]">
                    Practical skills, real projects.
                    </p>
                    <p className="text-white text-[18px] leading-[1.2] max-w-md">
                    Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.
                    </p>
                </div>
            </div>

            <div
                className={`absolute inset-0 bg-[#5492A0] p-6 transition-all duration-500 flex items-start justify-start w-full ${
                hovered || !isFirstSlide
                    ? "translate-x-0 opacity-100 z-20"
                    : "translate-x-0 opacity-0 pointer-events-none"
                }`}
                style={{
                borderRadius: "30px",
                }}
            >
                <div className="text-white font-bold text-[20px] max-w-xs">
                {hoverCards2[index].text}
                </div>
                <Image
                    src={hoverCards2[index].image}
                    width={572}
                    height={329}
                    alt="Card1 hover image"
                    loading="lazy"
                    className="absolute bottom-0 left-0"
                />

                {hasMultiple && (
                <>
                    <button
                        onClick={prev}
                        disabled={index === 0}
                        className={`absolute left-[-30px] bg-white top-1/2 -translate-y-1/2 w-[106px] h-[106px] rounded-full flex items-center justify-end cursor-pointer ${
                            index === 0
                            ? "text-gray-400 cursor-not-allowed"
                            : "bg-white text-black"
                        }`}
                    >
                    <Image
                        src={arrowButton.prev}
                        width={75}
                        height={88}
                        alt=""
                        loading="lazy"
                        className=""
                    />
                    </button>

                    <button
                        onClick={next}
                        disabled={index === hoverCards2.length - 1}
                        className={`absolute right-[-30px] top-1/2 bg-white -translate-y-1/2 w-[106px] h-[106px] rounded-full flex items-center justify-center cursor-pointer ${
                            index === hoverCards2.length - 1
                            ? "text-gray-400 cursor-not-allowed"
                            : "bg-white text-black"
                        }`}
                    >
                    <Image
                        src={arrowButton.next}
                        width={75}
                        height={88}
                        alt=""
                        loading="lazy"
                        className=""
                    />
                    </button>
                </>
                )}
            </div>
        </div>
    );
};

export default cardTwo;
