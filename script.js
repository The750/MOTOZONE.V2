// MOTORCYCLE DATABASE

const bikes = [

    {
        id: 1,
        name: "390 Duke",
        brand: "KTM",
        engine: "399cc",
        type: "Naked Sport",
        power: "45 PS",
        torque: "39 Nm",
        weight: "165 kg",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 2,
        name: "R7",
        brand: "Yamaha",
        engine: "689cc",
        type: "Supersport",
        power: "73.4 PS",
        torque: "67 Nm",
        weight: "188 kg",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 3,
        name: "CBR500R",
        brand: "Honda",
        engine: "471cc",
        type: "Sport",
        power: "47 PS",
        torque: "43 Nm",
        weight: "191 kg",
        image: "https://images.unsplash.com/photo-1558980394-0c9b9e0b7c3d?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 4,
        name: "Ninja 500",
        brand: "Kawasaki",
        engine: "451cc",
        type: "Sport",
        power: "45 PS",
        torque: "42.6 Nm",
        weight: "171 kg",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 5,
        name: "S1000RR",
        brand: "BMW",
        engine: "999cc",
        type: "Superbike",
        power: "210 PS",
        torque: "113 Nm",
        weight: "197 kg",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 6,
        name: "MT-07",
        brand: "Yamaha",
        engine: "689cc",
        type: "Naked Sport",
        power: "73.4 PS",
        torque: "68 Nm",
        weight: "183 kg",
        image: "https://images.unsplash.com/photo-1558980394-0c9b9e0b7c3d?auto=format&fit=crop&w=900&q=85"
    }

];


// ELEMENTS

const bikeContainer = document.getElementById("bikeContainer");

const searchInput = document.getElementById("searchInput");

const brandFilter = document.getElementById("brandFilter");

const favouritesFilter = document.getElementById("favouritesFilter");

const modal = document.getElementById("bikeModal");

const modalDetails = document.getElementById("modalDetails");


// SAVED DATA

let favourites = JSON.parse(localStorage.getItem("motoFavourites")) || [];

let comparison = [];

let showingFavourites = false;


// DISPLAY MOTORCYCLES

function displayBikes(list) {

    bikeContainer.innerHTML = "";

    if (list.length === 0) {

        bikeContainer.innerHTML =
            `<p class="no-results">No motorcycles found.</p>`;

        return;

    }

    list.forEach(bike => {

        const saved = favourites.includes(bike.id);

        const card = document.createElement("div");

        card.className = "bike-card";

        card.innerHTML = `

            <div class="bike-image">

                <img src="${bike.image}" alt="${bike.brand} ${bike.name}">

                <button
                    class="favourite-btn ${saved ? "saved" : ""}"
                    onclick="toggleFavourite(${bike.id})">

                    ${saved ? "♥" : "♡"}

                </button>

            </div>

            <div class="bike-info">

                <span class="brand">${bike.brand.toUpperCase()}</span>

                <h3>${bike.name}</h3>

                <p>${bike.engine} | ${bike.type}</p>

                <div class="card-buttons">

                    <button onclick="showDetails(${bike.id})">
                        Specifications
                    </button>

                    <button onclick="addComparison(${bike.id})">
                        Compare +
                    </button>

                </div>

            </div>

        `;

        bikeContainer.appendChild(card);

    });

}


// FILTER MOTORCYCLES

function filterBikes() {

    const search = searchInput.value.toLowerCase();

    const brand = brandFilter.value;

    let filtered = bikes.filter(bike => {

        const matchesSearch =
            bike.name.toLowerCase().includes(search) ||
            bike.brand.toLowerCase().includes(search);

        const matchesBrand =
            brand === "all" || bike.brand === brand;

        const matchesFavourite =
            !showingFavourites || favourites.includes(bike.id);

        return matchesSearch && matchesBrand && matchesFavourite;

    });

    displayBikes(filtered);

}


searchInput.addEventListener("input", filterBikes);

brandFilter.addEventListener("change", filterBikes);


// FAVOURITES

function toggleFavourite(id) {

    if (favourites.includes(id)) {

        favourites = favourites.filter(item => item !== id);

    } else {

        favourites.push(id);

    }

    localStorage.setItem("motoFavourites", JSON.stringify(favourites));

    filterBikes();

}


favouritesFilter.addEventListener("click", () => {

    showingFavourites = !showingFavourites;

    favouritesFilter.classList.toggle("active");

    filterBikes();

});


// MOTORCYCLE DETAILS

function showDetails(id) {

    const bike = bikes.find(item => item.id === id);

    modalDetails.innerHTML = `

        <img src="${bike.image}" alt="${bike.name}">

        <span class="brand">${bike.brand.toUpperCase()}</span>

        <h2>${bike.name}</h2>

        <p>Motorcycle specifications</p>

        <p><strong>Engine:</strong> ${bike.engine}</p>

        <p><strong>Category:</strong> ${bike.type}</p>

        <p><strong>Power:</strong> ${bike.power}</p>

        <p><strong>Torque:</strong> ${bike.torque}</p>

        <p><strong>Weight:</strong> ${bike.weight}</p>

        <p style="color:#ff6500">
            Specifications are illustrative and may vary by model year and market.
        </p>

    `;

    modal.classList.add("show");

}


// CLOSE MODAL

document.getElementById("closeModal").addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


// COMPARISON

function addComparison(id) {

    if (comparison.includes(id)) {

        comparison = comparison.filter(item => item !== id);

    } else {

        if (comparison.length >= 2) {

            alert("You can only compare two motorcycles at a time.");

            return;

        }

        comparison.push(id);

    }

    updateComparison();

}


function updateComparison() {

    const selection = document.getElementById("compareSelection");

    selection.innerHTML = "";

    comparison.forEach(id => {

        const bike = bikes.find(item => item.id === id);

        const chip = document.createElement("span");

        chip.className = "compare-chip";

        chip.textContent = `${bike.brand} ${bike.name} ×`;

        chip.style.cursor = "pointer";

        chip.title = "Remove from comparison";

        chip.onclick = () => {

            comparison = comparison.filter(item => item !== id);

            updateComparison();

            document.getElementById("comparisonResult").innerHTML = "";

        };

        selection.appendChild(chip);

    });

}


document.getElementById("compareButton").addEventListener("click", () => {

    if (comparison.length !== 2) {

        alert("Please select exactly two motorcycles.");

        return;

    }

    const first = bikes.find(item => item.id === comparison[0]);

    const second = bikes.find(item => item.id === comparison[1]);

    document.getElementById("comparisonResult").innerHTML = `

        <table class="comparison-table">

            <tr>
                <th>Specification</th>
                <th>${first.name}</th>
                <th>${second.name}</th>
            </tr>

            <tr>
                <td>Brand</td>
                <td>${first.brand}</td>
                <td>${second.brand}</td>
            </tr>

            <tr>
                <td>Engine</td>
                <td>${first.engine}</td>
                <td>${second.engine}</td>
            </tr>

            <tr>
                <td>Power</td>
                <td>${first.power}</td>
                <td>${second.power}</td>
            </tr>

            <tr>
                <td>Torque</td>
                <td>${first.torque}</td>
                <td>${second.torque}</td>
            </tr>

            <tr>
                <td>Weight</td>
                <td>${first.weight}</td>
                <td>${second.weight}</td>
            </tr>

            <tr>
                <td>Category</td>
                <td>${first.type}</td>
                <td>${second.type}</td>
            </tr>

        </table>

    `;

});


// INITIALIZE

displayBikes(bikes);

updateComparison();