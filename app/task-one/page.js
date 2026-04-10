"use client"

const costData = [
    {
        title: "Start with Clarity",
        subtitle: "Step into a better learning path.",
        description:
        "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
        bgColor: "#ef4444",
    },
    {
        title: "Learn by Doing",
        subtitle: "Practical skills, real projects.",
        description:
        "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
        bgColor: "#0f766e",
    },
    {
        title: "Get Mentored",
        subtitle: "You’re not learning alone.",
        description:
        "Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.",
        bgColor: "#7c3aed",
    },
    {
        title: "Achieve & Showcase",
        subtitle: "Build portfolio, get job-ready.",
        description:
        "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
        bgColor: "#a16207",
    },
    ];

    const TaskOne = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8">
        <p className="text-sm text-gray-500">Your SkillShikshya Journey</p>

        <h1 className="mt-2 text-3xl font-bold leading-snug">
            <span className="text-green-600">Step In.</span>{" "}
            <span className="text-green-600">Skill Up.</span>{" "}
            <span className="text-gray-900">Stand Out.</span> 🚀
        </h1>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {costData.map((item, index) => (
            <div
                key={index}
                className="rounded-xl text-white p-5"
                style={{ backgroundColor: item.bgColor }}
            >
                <h3 className="font-semibold text-lg">{item.title}</h3>

                <p className="text-sm mt-1 opacity-90">
                {item.subtitle}
                </p>

                <p className="text-sm mt-3 leading-relaxed opacity-80">
                {item.description}
                </p>
            </div>
            ))}
        </div>
        </div>
    );
};

export default TaskOne;