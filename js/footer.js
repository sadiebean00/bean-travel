document.addEventListener("DOMContentLoaded", function () {
    const footer = document.createElement("footer");

    footer.className = "site-footer";
    footer.innerHTML = `
        <div class="container">
            <h5>Bean Travels</h5>
            <p>Exploring the world, one adventure at a time.</p>

            <div class="webring-container">
                <div id="webring"></div>
            </div>

            <p class="mt-4 mb-0">
                &copy; 2026 Bean Travels. All rights reserved.
            </p>
        </div>
    `;

    document.body.appendChild(footer);

    const webringScript = document.createElement("script");
    webringScript.src = "https://webring.rdhosted.com/script.js";
    document.body.appendChild(webringScript);
});