import Image from "next/image";

const cardFour = () => {
    const fourthCard = {
        image: "/images/card-4.svg",
    };

    return (
        <div
        className="relative w-[592px] h-[341px]"
        >
            <div
                className={`absolute inset-0 bg-[#A88964] rounded-[30px] p-[35px] pt-[58px] pb-[58px] pr-[206px] flex items-center gap-6 transition-all duration-500`}
            >
                <Image
                src={fourthCard.image}
                width={340}
                height={348}
                alt="Card1 image"
                loading="lazy"
                className="absolute right-[-49px] bottom-[-60px] float"
                />

                <div>
                    <h2 className="text-white text-[32px] leading-[1.2] font-bold mb-[10px]">
                    Achieve & Showcase
                    </h2>
                    <p className="text-white text-[24px] leading-[1.2] font-medium mb-[32px]">
                    Build your portfolio, get job-ready.
                    </p>
                    <p className="text-white text-[18px] leading-[1.2] max-w-md">
                    Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default cardFour;
