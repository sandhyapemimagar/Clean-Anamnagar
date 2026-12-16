
let allRecords = [];

const container = document.getElementById("recordsContainer");
const searchInput = document.getElementById("searchInput");
const wasteFilter = document.getElementById("wasteFilter");
const sortFee = document.getElementById("sortFee");
const reportForm = document.getElementById("reportForm");
console.log(container);
console.log(searchInput);
console.log(wasteFilter);
// Load data
fetch("./data.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Data file not found");
        }
        return response.json();
    })
    
    .then(data => {
    const savedRecords = JSON.parse(localStorage.getItem("newRecords")) || [];

    const newOnlyRecords = savedRecords.filter(
        saved => !data.some(record => record.id === saved.id)
    );

    allRecords = [...data, ...newOnlyRecords];

    displayRecords(allRecords);
    updateSummary(allRecords);
})

    .catch(error => {
        console.error("Error loading data:", error);
        container.innerHTML = "Unable to load records.";
    });

// Display records
function displayRecords(records) {
    container.innerHTML = "";
    if (records.length === 0) {
    container.innerHTML = "<p>No records found.</p>";
    return;
}

    records.forEach(record => {
        const card = document.createElement("div");
        card.className = "record-card";

        card.innerHTML = `
            <h3>${record.area}</h3>
            <p><strong>Person Type:</strong> ${record.personType}</p>
            <p><strong>Waste Type:</strong> ${record.wasteType}</p>
            <p><strong>Collection Days:</strong> ${record.collectionDays.join(", ")}</p>
            <p><strong>Collection Time:</strong> ${record.collectionTime}</p>
            <p><strong>Monthly Fee:</strong> Rs. ${record.monthlyFee}</p>
            <p><strong>Waste Separation:</strong> ${record.wasteSeparation}</p>
            <p><strong>Satisfaction:</strong> ${record.satisfaction}</p>
        `;
        
        const isFavourite = localStorage.getItem("favourite_" + record.id);

        const favouriteButton = document.createElement("button");
        favouriteButton.textContent = isFavourite ? "❤️ Favourite" : "♡ Favourite";
        favouriteButton.className = "favourite-btn";
        favouriteButton.dataset.id = record.id;

        card.appendChild(favouriteButton);
        container.appendChild(card);
       
    });
}

function updateSummary(records) {
    const totalRecords = records.length;

    const totalFee = records.reduce((sum, record) => {
        return sum + Number(record.monthlyFee);
    }, 0);

    const averageFee = totalRecords > 0
        ? (totalFee / totalRecords).toFixed(2)
        : 0;

    const totalAreas = new Set(
        records.map(record => record.area)
    ).size;

    document.getElementById("totalRecords").textContent = totalRecords;
    document.getElementById("averageFee").textContent = averageFee;
    document.getElementById("totalAreas").textContent = totalAreas;
}
// Search by area
function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedWaste = wasteFilter.value;
    const selectedSort = sortFee.value;

    let filteredRecords = allRecords.filter(record => {
        const matchesArea = record.area.toLowerCase().includes(searchValue);

        const matchesWaste =
            selectedWaste === "all" ||
            record.wasteType === selectedWaste;

        return matchesArea && matchesWaste;
    });

    if (selectedSort === "low") {
        filteredRecords.sort((a, b) => a.monthlyFee - b.monthlyFee);
    } 
    else if (selectedSort === "high") {
        filteredRecords.sort((a, b) => b.monthlyFee - a.monthlyFee);
    }

    displayRecords(filteredRecords);
    updateSummary(filteredRecords);
} 

searchInput.addEventListener("input", applyFilters);
wasteFilter.addEventListener("change", applyFilters);
sortFee.addEventListener("change", applyFilters);

container.addEventListener("click", function(event) {
    if (event.target.classList.contains("favourite-btn")) {
        const id = event.target.dataset.id;
        const key = "favourite_" + id;

        if (localStorage.getItem(key)) {
            localStorage.removeItem(key);
            event.target.textContent = "♡ Favourite";
        } else {
            localStorage.setItem(key, "true");
            event.target.textContent = "❤️ Favourite";
        }
    }
});

// Report Form
reportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const area = document.getElementById("area").value.trim();
    const monthlyFee = Number(document.getElementById("monthlyFee").value);
    const days = document.getElementById("collectionDays").value
        .split(",")
        .map(day => day.trim())
        .filter(day => day !== "");

    // Validate form data
    if (area === "") {
        alert("Please enter an area name.");
        return;
    }

    if (monthlyFee < 0 || !Number.isFinite(monthlyFee)) {
        alert("Please enter a valid monthly fee.");
        return;
    }

    if (days.length === 0) {
        alert("Please enter collection days.");
        return;
    }

    const newRecord = {
        id: Date.now(),
        area: area,
        personType: document.getElementById("personType").value,
        wasteType: document.getElementById("newWasteType").value,
        collectionDays: days,
        collectionTime: document.getElementById("collectionTime").value.trim(),
        monthlyFee: monthlyFee,
        wasteSeparation: document.getElementById("wasteSeparation").value,
        satisfaction: "Not provided"
    };

    // Save only newly submitted records
    const savedRecords = JSON.parse(localStorage.getItem("newRecords")) || [];

    savedRecords.push(newRecord);

    localStorage.setItem("newRecords", JSON.stringify(savedRecords));

    allRecords.push(newRecord);

    displayRecords(allRecords);
    updateSummary(allRecords);

    reportForm.reset();

    alert("New record added successfully!");
});