import Image from "next/image";

const cardFour = () => {
    const thirdCard = {
        image: "/images/card-1.svg",
    };

    return (
        <div
        className="relative w-[592px] h-[341px]"
        >
            <div
                className={`absolute inset-0 bg-[#A88964] rounded-[30px] p-[35px] pt-[58px] pb-[58px] pr-[206px] flex items-center gap-6 transition-all duration-500`}
            >
                <Image
                src={thirdCard.image}
                width={258}
                height={339}
                alt="Card1 image"
                loading="lazy"
                className="absolute right-[-49px] bottom-[-60px] float"
                />

                <div>
                    <h2 className="text-white text-[32px] leading-[1.2] font-bold mb-[10px]">
                    Get Mentored & Supported
                    </h2>
                    <p className="text-white text-[24px] leading-[1.2] font-medium mb-[32px]">
                    You're not learning alone.
                    </p>
                    <p className="text-white text-[18px] leading-[1.2] max-w-md">
                    Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default cardFour;
