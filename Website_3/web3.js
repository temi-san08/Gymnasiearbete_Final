// CAR CONTAINER
const container = document.getElementById("car-container");

// FILTER INPUTS
const searchInput = document.getElementById("search-input");
const brandCheckboxes = document.querySelectorAll(".brand-checkbox");
const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");
const resetButton = document.getElementById("reset-filters");

// STORES ALL CARS
let allCars = [];


// FETCH CARS FROM JSON
fetch("cars.json")
    .then(response => response.json())
    .then(cars => {

        allCars = cars;

        displayCars(allCars);

    })
    .catch(error => {
        console.error("Error loading cars:", error);
        container.innerHTML = "<p>Could not load the cars.</p>";
    });


// DISPLAY CAR CARDS
function displayCars(cars) {


            // UPDATE CAR COUNTER
    const carCount = document.getElementById("car-count");

    carCount.textContent = `SHOWING ${cars.length} OF ${allCars.length} CARS`;

    container.innerHTML = cars.map(car => `
        <article class="car-card">

           <img src="${car.image}" alt="${car.brand} ${car.model}">
            ${car.imageCredit ? `<span class="image-credit">${car.imageCredit}</span>` : ""}

            <div class="car-info">
                <h2>${car.brand}</h2>
                <h3>${car.model}</h3>

                <p>${car.description}</p>

                <p><strong>Color:</strong> ${car.color}</p>

                <p><strong>Top Speed:</strong>
                    ${car.topSpeedMph ?? "N/A"} mph
                </p>

                <p class="price">
                    $${car.pricePerDay.toLocaleString("en-US")} / day
                </p>

                <button onclick="rentCar('${car.id}')">
                    RENT NOW
                </button>
            </div>

        </article>
    `).join("");

    // MESSAGE IF NO CARS MATCH
    if (cars.length === 0) {
        container.innerHTML = "<p>No cars found. Try changing your filters.</p>";
    }
}


// FILTER CARS
function applyFilters() {

    // GET SEARCH VALUE
    const searchText = searchInput.value.toLowerCase();

    // GET SELECTED BRANDS
    const selectedBrands = Array.from(brandCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    // GET PRICE VALUES
    const minPrice = minPriceInput.value;
    const maxPrice = maxPriceInput.value;


    // FILTER THE CARS
    const filteredCars = allCars.filter(car => {

        const matchesSearch =
            car.brand.toLowerCase().includes(searchText) ||
            car.model.toLowerCase().includes(searchText);

        const matchesBrand =
            selectedBrands.length === 0 ||
            selectedBrands.includes(car.brand);

        const matchesMinPrice =
            minPrice === "" || car.pricePerDay >= Number(minPrice);

        const matchesMaxPrice =
            maxPrice === "" || car.pricePerDay <= Number(maxPrice);


        return matchesSearch && matchesBrand &&
               matchesMinPrice && matchesMaxPrice;

    });

    // DISPLAY THE FILTERED CARS
    displayCars(filteredCars);
}


// SEARCH FILTER
searchInput.addEventListener("input", applyFilters);


// BRAND FILTER
brandCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", applyFilters);
});


// PRICE FILTER
minPriceInput.addEventListener("input", applyFilters);
maxPriceInput.addEventListener("input", applyFilters);


// RESET FILTERS
resetButton.addEventListener("click", function() {

    searchInput.value = "";

    brandCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    minPriceInput.value = "";
    maxPriceInput.value = "";

    displayCars(allCars);

});


// RENT BUTTON
// BOOKING POPUP
const bookingPopup = document.getElementById("booking-popup");
const selectedCar = document.getElementById("selected-car");
const closeBooking = document.getElementById("close-booking");

// OPEN BOOKING POPUP
function rentCar(carId) {

    const car = allCars.find(car => car.id === carId);

    selectedCar.textContent = car.brand + " " + car.model;

    bookingPopup.hidden = false;
}

// CLOSE BOOKING POPUP
closeBooking.addEventListener("click", function() {
    bookingPopup.hidden = true;
});

    // CLOSE POPUP WHEN CLICKING OUTSIDE THE BOX
bookingPopup.addEventListener("click", function(event) {
    if (event.target === bookingPopup) {
        bookingPopup.hidden = true;
    }
});


// HAMBURGER FILTER MENU

const filterToggle = document.getElementById("filter-toggle");
const sidebar = document.querySelector(".sidebar");

filterToggle.addEventListener("click", function() {
    sidebar.classList.toggle("show");
});

