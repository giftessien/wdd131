const year = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

if (year) {
    year.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}

const temples = [

    {
        templeName: "Aba Nigeria Temple",
        location: "Aba, Nigeria",
        dedicated: "2005, August 7",
        area: 11500,
        imageUrl: "https://giftessien.github.io/wdd131/images/aba-nigeria.jpg",
        classification: "small"
    },

    {
        templeName: "Accra Ghana Temple",
        location: "Accra, Ghana",
        dedicated: "2004, January 11",
        area: 17500,
        imageUrl: "https://giftessien.github.io/wdd131/images/accra-ghana.jpg",
        classification: "small"
    },

    {
        templeName: "Adelaide Australia Temple",
        location: "Marden, Australia",
        dedicated: "2000, June 15",
        area: 10700,
        imageUrl: "https://giftessien.github.io/wdd131/images/adelaide-australia.jpg",
        classification: "small"
    },

    {
        templeName: "Albuquerque New Mexico Temple",
        location: "Albuquerque, New Mexico",
        dedicated: "2000, March 5",
        area: 34245,
        imageUrl: "https://giftessien.github.io/wdd131/images/albuquerque.jpg",
        classification: "large"
    },

    {
        templeName: "Anchorage Alaska Temple",
        location: "Anchorage, Alaska",
        dedicated: "1999, January 9",
        area: 11937,
        imageUrl: "https://giftessien.github.io/wdd131/images/anchorage.jpg",
        classification: "small"
    }

];


const templesContainer = document.querySelector(".temples-container");

if (templesContainer) {

    temples.forEach(function (temple) {

        const templeCard = document.createElement("figure");

        templeCard.classList.add("temple-card", temple.classification);

        templeCard.innerHTML = `
            <img
                src="${temple.imageUrl}"
                alt="${temple.templeName}"
                loading="lazy"
                width="400"
                height="250"
            >

            <figcaption>
                <h2>${temple.templeName}</h2>

                <p><strong>Location:</strong> ${temple.location}</p>

                <p><strong>Dedicated:</strong> ${temple.dedicated}</p>

                <p><strong>Area:</strong> ${temple.area.toLocaleString()} sq ft</p>
            </figcaption>
        `;

        templesContainer.appendChild(templeCard);

    });

}
