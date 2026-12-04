// Get the fleet container from HTML
const fleetContainer = document.getElementById("fleet-container");

// Get the filter elements from HTML
const searchInput = document.getElementById("search-input");
const brandFilter = document.getElementById("brand-filter");
const priceFilter = document.getElementById("price-filter");
// Get the booking car dropdown
const bookingCar = document.getElementById("booking-car");
const resetButton = document.getElementById("reset-filters");

// Store all cars from the JSON file
let allCars = [];

// Get car information from cars.json
fetch("cars.JSON")
    .then(response => response.json())
    .then(cars => {
        allCars = cars;

        populateBrands();
        populateBookingCars();
        displayCars(allCars);
    })
    .catch(error => console.log("Error loading cars:", error));


    // Display the cars on the website
    function displayCars(cars) {

        fleetContainer.innerHTML = "";

        cars.forEach(car => {

            fleetContainer.innerHTML += `
                <div class="car-card">

                    <img src="${car.image}" alt="${car.brand} ${car.model}">
                    ${car.imageCredit ? `<span class="image-credit">${car.imageCredit}</span>` : ""}


                    <div class="car-info">
                        <h3>${car.brand} ${car.model}</h3>
                        <p>${car.description}</p>
                        <p>$${car.pricePerDay.toLocaleString()} / day</p>
                        <button onclick="selectCar('${car.id}')">RENT NOW</button>
                    </div>

                </div>
            `;
        });
}


// Select a car and return to the booking panel
function selectCar(carId) {

    // Select the correct car in the dropdown
    bookingCar.value = carId;

    // Take the visitor to the booking panel
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Add all available brands to the dropdown
function populateBrands() {

    const brands = [...new Set(allCars.map(car => car.brand))];

    brands.forEach(brand => {
        brandFilter.innerHTML += `
            <option value="${brand}">${brand}</option>
        `;
    });
}

// Add all available cars to the booking dropdown
function populateBookingCars() {

    allCars.forEach(car => {

        bookingCar.innerHTML += `
            <option value="${car.id}">
                ${car.brand} ${car.model}
            </option>
        `;

    });
}

// Filter cars based on the selected options
function filterCars() {

    const searchText = searchInput.value.toLowerCase();
    const selectedBrand = brandFilter.value;
    const selectedPrice = priceFilter.value;

    let filteredCars = allCars.filter(car => {

        // Check the search text
        const matchesSearch =
            car.brand.toLowerCase().includes(searchText) ||
            car.model.toLowerCase().includes(searchText);

        // Check the selected brand
        const matchesBrand =
            selectedBrand === "" || car.brand === selectedBrand;

        // Check the selected price range
        let matchesPrice = true;

        if (selectedPrice !== "") {
            const prices = selectedPrice.split("-");
            const minPrice = Number(prices[0]);
            const maxPrice = Number(prices[1]);

            matchesPrice = car.pricePerDay >= minPrice &&
                (maxPrice === 999999 || car.pricePerDay < maxPrice);
        }

        return matchesSearch && matchesBrand && matchesPrice;
    });

    displayCars(filteredCars);
}

// Run the filter whenever an option changes
searchInput.addEventListener("input", filterCars);
brandFilter.addEventListener("change", filterCars);
priceFilter.addEventListener("change", filterCars);


// Reset all filters
resetButton.addEventListener("click", function() {

    searchInput.value = "";
    brandFilter.value = "";
    priceFilter.value = "";

    displayCars(allCars);
});



// Get the booking popup elements
const bookingPopup = document.getElementById("booking-popup");
const continueButton = document.getElementById("continue-booking");
const closePopup = document.getElementById("close-popup");

// Open the popup when Continue is clicked
continueButton.addEventListener("click", function() {

    // Get the selected car and dates
    const selectedCar = bookingCar.value;
    const pickupDate = document.getElementById("pickup-date").value;
    const returnDate = document.getElementById("return-date").value;

    // Check that all booking details are filled in
    if (selectedCar === "" || pickupDate === "" || returnDate === "") {
        alert("Please select a car and both dates.");
        return;
    }

    // Check that the return date is after the pick-up date
    if (returnDate <= pickupDate) {
        alert("The return date must be after the pick-up date.");
        return;
    }

    // Show the personal information popup
    bookingPopup.style.display = "flex";
});

// Close the popup when the X button is clicked
closePopup.addEventListener("click", function() {
    bookingPopup.style.display = "none";
});



// Get the booking form
const bookingForm = document.getElementById("booking-form");

// Handle the form submission
bookingForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Show a confirmation message
    alert("Thank you! Your booking request has been submitted.");

    // Close the popup
    bookingPopup.style.display = "none";

    // Clear the form
    bookingForm.reset();

});
