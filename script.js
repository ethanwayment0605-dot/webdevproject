function showCareerIdea() {
    const ideas = [
        "Apply for an MLB finance internship.",
        "Create a sports finance budget in Excel.",
        "Build a Tableau dashboard comparing MLB payrolls.",
        "Connect with BYU alumni in sports business.",
        "Apply for NFL finance internships.",
        "Research accounting jobs with professional sports teams."
    ];

    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];

    document.getElementById("idea").textContent = randomIdea;
}