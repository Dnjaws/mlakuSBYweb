const cards = [
    {
        title: "Jalan Tunjungan",
        desc: "Nikmati suasana ikonik Surabaya dengan deretan bangunan bersejarah dan spot menarik!",
        image: "asset/carousel/168447.jpg.jpeg"
    },
    {
        title: "Museum Siola",
        desc: "Jelajahi sejarah dan perjalanan Kota Surabaya melalui berbagai koleksi bersejarah!",
        image: "asset/carousel/168457.jpg.jpeg"
    },
    {
        title: "Kali Kalimas",
        desc: "Nikmati keindahan Sungai Kalimas dengan suasana kota yang menarik untuk dijelajahi!",
        image: "asset/carousel/145820.jpg.jpeg"
    },
    {
        title: "Kopi Kickstart",
        desc: "Temukan tempat ngopi asyik untuk bersantai dan menikmati waktu bersama teman!",
        image: "asset/carousel/179284.jpg.jpeg"
    },
    {
        title: "Mall Lagoon",
        desc: "Jadikan waktu liburan lebih seru dengan berbelanja, kuliner, dan menikmati hiburan!",
        image: "asset/carousel/172669.jpg.jpeg"
    }
];

const cardTrack = document.getElementById("cardTrack");

function createCard(card) {
    return `
        <div class="card-element">
            <img class="img-card" src="${card.image}" alt="${card.title}">

            <div class="card-content">
                <h1 class="card-title">${card.title}</h1>
                <p class="card-desc">${card.desc}</p>
            </div>
        </div>
    `;
}

const originalCards = cards.map(createCard).join("");

cardTrack.innerHTML = originalCards + originalCards;




const galleryContent = document.getElementById("galleryContent");
const prevButton = document.getElementById("galleryPrev");
const nextButton = document.getElementById("galleryNext");

function updateGalleryButtons() {
    const maxScroll =
        galleryContent.scrollWidth - galleryContent.clientWidth;

    prevButton.disabled = galleryContent.scrollLeft <= 0;
    nextButton.disabled =
        galleryContent.scrollLeft >= maxScroll - 2;
}

nextButton.addEventListener("click", function () {
    const card = galleryContent.querySelector(".gallery-card");
    const gap = 15;

    galleryContent.scrollBy({
        left: card.offsetWidth + gap,
        behavior: "smooth"
    });
});

prevButton.addEventListener("click", function () {
    const card = galleryContent.querySelector(".gallery-card");
    const gap = 15;

    galleryContent.scrollBy({
        left: -(card.offsetWidth + gap),
        behavior: "smooth"
    });
});

galleryContent.addEventListener("scroll", updateGalleryButtons);

window.addEventListener("resize", updateGalleryButtons);

updateGalleryButtons();
