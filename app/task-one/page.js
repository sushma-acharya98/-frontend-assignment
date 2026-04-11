"use client"

import Card1 from "./../components/card/card1";
import Card2 from "./../components/card/card2";
import Card3 from "./../components/card/card3";
import Card4 from "./../components/card/card4";

const topData = {
    subtitle: "Your SkillShikshya Journey",
    title: {
        one: (
            <>
                <span className="text-[#1DA077]">Step</span> In.
            </>
        ),
        two: (
            <>
                <span className="text-[#1DA077]">Skill</span> Up.
            </>
        ),
        three: (
            <>
                <span className="text-[#1DA077]">Stand</span> Out.
            </>
        ),
    },
};

const taskOne = () => {
    return (
        <>
            <div className="max-w-[1213] mx-auto bg-white pt-20">
                <p className="text-sm text-[24px] text-[#414141]">
                    {topData.subtitle}
                </p>
                <h1 className="mt-2 text-[32px] font-bold leading-snug">
                    <span className="text-[#2B2B2B]">{topData.title.one}</span>
                    <span className="text-[#2B2B2B]">{topData.title.two}</span>
                    <span className="text-[#2B2B2B]">{topData.title.three}</span> 🚀
                </h1>

                <div className="mt-8 grid gap-y-10 gap-x-8 sm:grid-cols-2">
                    <Card1 />
                    <Card2 />
                    <Card3 />
                    <Card4 />
                </div>
            </div>
        </>
    );
}

export default taskOne