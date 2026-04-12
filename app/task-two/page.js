"use client";

import { useState } from "react";
import Image from "next/image";

const TaskTwo = () => {
    const [active, setActive] = useState("all");

    const arrow = (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.3417 4.50837C10.7973 4.05276 11.536 4.05276 11.9916 4.50837L16.6583 9.17504C17.1139 9.63065 17.1139 10.3693 16.6583 10.825L11.9916 15.4916C11.536 15.9472 10.7973 15.9472 10.3417 15.4916C9.8861 15.036 9.8861 14.2973 10.3417 13.8417L13.0168 11.1667L4.16667 11.1667C3.52233 11.1667 3 10.6443 3 10C3 9.35567 3.52233 8.83333 4.16667 8.83333H13.0168L10.3417 6.15829C9.8861 5.70268 9.8861 4.96398 10.3417 4.50837Z"
            fill="#F9EBEC"
        />
        </svg>
    );

    const cards = [
        {
        id: "all",
        title: "All Courses",
        count: "23",
        desc: "courses you're powering through right now.",
        },
        {
        id: "upcoming",
        title: "Upcoming Courses",
        count: "05",
        desc: "exciting new courses waiting to boost your skills.",
        },
        {
        id: "ongoing",
        title: "Ongoing Courses",
        count: "10",
        desc: "currently happening—don't miss out on the action!",
        },
    ];

    return (
        <div className="bg-[#f5f5f5] min-h-screen px-10 py-12">
            {/* Header */}
            <div className="max-w-[1213px] mx-auto mb-10">
                <p className="text-gray-500 text-sm">
                Explore our classes and master trending skills!
                </p>

                <h1 className="text-3xl font-bold mt-2">
                Dive Into{" "}
                <span className="text-green-600">What’s Hot Right Now!</span> 🔥
                </h1>
            </div>

            {/* Cards Row */}
            <div className="flex gap-6 max-w-[1213px] mx-auto">
                {cards.map((card) => {
                const isActive = active === card.id;

                return (
                    <div
                    key={card.id}
                    onClick={() => setActive(card.id)}
                    className={`
                        relative overflow-hidden cursor-pointer rounded-3xl transition-all duration-500 h-[420px]
                        ${
                        isActive
                            ? "flex-1 bg-[#C33241] text-white px-12 py-10"
                            : "w-[280px] bg-[#EDE1E1] text-[#C33241] p-8 flex-shrink-0"
                        }
                    `}
                    >
                    <div
                        className={`
                        absolute bottom-0 left-0 w-[800px] h-[800px] bg-white rounded-full
                        transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${isActive ? "scale-0 opacity-0" : "scale-100 opacity-0"}
                        `}
                        style={{ transformOrigin: "bottom left" }}
                    />

                    <div className="relative z-10 h-full">
                        {isActive ? (
                        <div className="flex flex-col gap-y-[34px] justify-between h-full">
                            {/* Top Right (NO animation) */}
                            <div className="flex items-center justify-end gap-[8px] text-lg font-semibold">
                            View all Courses {arrow}
                            </div>

                            <div className="flex gap-6 items-center">
                            {["react", "socialicon", "vue", "design"].map(
                                (icon, i) => (
                                <div
                                    key={i}
                                    className={`
                                    transition-all duration-500 ease-out
                                    ${
                                        isActive
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-6"
                                    }
                                    `}
                                    style={{
                                    transitionDelay: `${i * 120}ms`,
                                    }}
                                >
                                    <Image
                                    src={`/images/icon-${icon}.svg`}
                                    width={i === 0 ? 70 : 80}
                                    height={i === 0 ? 70 : 80}
                                    alt={icon}
                                    />
                                </div>
                                ),
                            )}
                            </div>

                            <div className="flex items-end gap-6">
                                <h2
                                    className={`
                                    relative text-[140px] font-black leading-none transition-all duration-500
                                    ${
                                        isActive
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-6"
                                    }
                                    `}
                                >
                                    {card.count}
                                    <sup className="absolute -top-1 right-[-25px] text-[60px]">
                                    +
                                    </sup>
                                </h2>

                                <div
                                    className={`
                                    transition-all duration-500
                                    ${
                                        isActive
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-6"
                                    }
                                    `}
                                    style={{ transitionDelay: "150ms" }}
                                >
                                    <h3 className="text-[32px] font-bold mb-2">
                                    {card.title}
                                    </h3>
                                    <p className="text-lg">{card.desc}</p>
                                </div>
                            </div>
                        </div>
                        ) : (
                        <div className="relative h-full flex items-end justify-center">
                            <div
                            className={`
                                absolute bottom-12 left-10 origin-left -rotate-90 w-[260px]
                                transition-all duration-500
                                ${
                                !isActive
                                    ? "opacity-100 translate-x-0"
                                    : "opacity-0 -translate-x-6"
                                }
                            `}
                            >
                            <h3 className="text-[24px] font-bold mb-2">
                                {card.title}
                            </h3>
                            <p className="text-sm">{card.desc}</p>
                            </div>

                            <h2
                                className={`
                                    relative text-[120px] font-black leading-none transition-all duration-500
                                    ${
                                    !isActive
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-6"
                                    }
                                `}
                            >
                            {card.count}
                                <sup className="absolute -top-3 right-[-20px] text-[50px]">
                                    +
                                </sup>
                            </h2>
                        </div>
                        )}
                    </div>
                    </div>
                );
                })}
            </div>
        </div>
    );
};

export default TaskTwo;
