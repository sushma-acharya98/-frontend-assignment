import { useState } from "react";
import Image from "next/image";

const cardOne = () => {
  const [hovered, setHovered] = useState(false);
  const [index, setIndex] = useState(0);

  const firstCard = {
    image: "/images/card-1.svg"
  };

  const hoverCards = [
    {
      text: "Clarity unlocked — stickers, sips, and skills all in one go!",
      image: "/images/person.png",
    },
    {
      text: "Explore guided learning paths with ease.",
      image: "/images/person.png",
    },
  ];

  const hasMultiple = hoverCards.length > 1;
  const isFirstSlide = index === 0;

  const next = () => {
    if (index < hoverCards.length - 1) {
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
        className={`absolute inset-0 bg-[#F45B5B] rounded-[30px] p-[35px] pt-[58px] pb-[58px] pl-[206px] flex items-center gap-6 transition-all duration-500 ${
          isFirstSlide && !hovered
            ? "translate-x-0 opacity-100 z-10"
            : "-translate-x-16 opacity-0 pointer-events-none"
        }`}
      >
        <Image
          src={firstCard.image}
          width={258}
          height={339}
          alt="Card1 image"
          loading="lazy"
          className="absolute left-[-49px] bottom-[-60px] float"
        />

        <div>
          <h2 className="text-white text-[32px] leading-[1.2] font-bold mb-[10px]">
            Start with Clarity
          </h2>
          <p className="text-white text-[24px] leading-[1.2] font-medium mb-[32px]">
            Step into a better learning path.
          </p>
          <p className="text-white text-[18px] leading-[1.2] max-w-md">
            Overwhelmed by too many learning options? SkillShikshya provides a
            clear, curated roadmap from the start.
          </p>
        </div>
      </div>

      <div
        className={`absolute inset-0 bg-[#F45B5B] p-6 transition-all duration-500 flex items-center ${
          hovered || !isFirstSlide
            ? "translate-x-0 opacity-100 z-20"
            : "translate-x-0 opacity-0 pointer-events-none"
        }`}
        style={{
          borderRadius: "28px",
        }}
      >
        <img
          src={hoverCards[index].image}
          alt="person"
          className="absolute bottom-0 left-6 w-[220px]"
        />

        <div className="ml-[240px] text-white font-semibold text-lg max-w-xs">
          {hoverCards[index].text}
        </div>

        <div className="absolute top-6 left-[200px] bg-white text-orange-500 px-3 py-1 rounded-full text-xs font-bold rotate-[-15deg]">
          WOW
        </div>
        <div className="absolute bottom-6 right-24 bg-white text-orange-500 px-3 py-1 rounded-full text-xs font-bold rotate-[10deg]">
          WOW
        </div>

        {hasMultiple && (
          <>
            <button
              onClick={prev}
              disabled={index === 0}
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full shadow flex items-center justify-center ${
                index === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black"
              }`}
            >
              ←
            </button>

            <button
              onClick={next}
              disabled={index === hoverCards.length - 1}
              className={`absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full shadow flex items-center justify-center ${
                index === hoverCards.length - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black"
              }`}
            >
              →
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default cardOne;
