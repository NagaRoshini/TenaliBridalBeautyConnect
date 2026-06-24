function recommendPackage() {

    let style =
        document.getElementById("style").value;

    let skin =
        document.getElementById("skin").value;

    let events =
        parseInt(
            document.getElementById("events").value
        );

    let budget =
        parseInt(
            document.getElementById("budget").value
        );

    let score = 0;

    if (style === "Traditional")
        score += 25;

    if (style === "Destination")
        score += 15;

    if (skin === "Dry")
        score += 20;

    if (events >= 2)
        score += 20;

    if (budget >= 10000)
        score += 15;

    if (budget >= 15000)
        score += 20;

    let packageName = "";
    let description = "";

    if (score < 50) {

        packageName =
            "💐 Budget Bridal Package";

        description =
            "Affordable bridal makeup, hairstyling and saree draping.";

    }

    else if (score < 80) {

        packageName =
            "✨ Premium Bridal Package";

        description =
            "HD Makeup, Hairstyling, Saree Draping and Bridal Touch-Up.";

    }

    else {

        packageName =
            "👑 Luxury Bridal Package";

        description =
            "Premium Makeup, Luxury Styling, Pre-Bridal Care and Photography Support.";

    }

    document.getElementById("result").innerHTML =

        `
        <h3>${packageName}</h3>

        <p><strong>Match Score:</strong> ${score}%</p>

        <p>${description}</p>
        `;
}