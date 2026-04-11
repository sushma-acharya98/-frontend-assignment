"use client"

import Card1 from "./../components/card/card1";
import Card2 from "./../components/card/card2";
import Card3 from "./../components/card/card3";
import Card4 from "./../components/card/card4";

const topData = {
    subtitle: "Your SkillShikshya Journey",
    title : {
        one: "Step In.",
        two: "Skill Up.",
        three: "Stand Out."
    }
}

const taskOne = () => {
    return (
        <>
            <div className="max-w-[1213] mx-auto bg-white pt-20">
                <p className="text-sm text-gray-500">{topData.subtitle}</p>
                <h1 className="mt-2 text-3xl font-bold leading-snug">
                    <span className="text-green-600">{topData.title.one}</span>
                    <span className="text-green-600">{topData.title.two}</span>
                    <span className="text-gray-900">{topData.title.three}</span> 🚀
                </h1>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <Card1 />
                    <Card2 />
                    <Card3 />
                    <Card4 />
                </div>
            </div>
        </>
    )
}

export default taskOne