/**
 * Convert Google Sheet to Array using Google Sheets API v4
 * Replace YOUR_API_KEY and YOUR_SHEET_ID with your actual values
 */

const API_KEY = 'AIzaSyC5EpoUrkG9DnJIgQ4eOqfGrViXooRHVSc'; // Get from Google Cloud Console
const SHEET_ID = '1j3dOOwt7bBYIlbLXbM5lbfA9cRK8XmVN6zlFc-TFKbI'; // From the sheet URL
const RANGE = 'Sheet1!A2:C'; // Adjust sheet name and range as needed

/**
 * Fetches data from Google Sheets API and converts to array of objects
 */
async function getSheetData() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    const rows = data.values;
    
    if (!rows || rows.length === 0) {
      console.log('No data found.');
      return [];
    }
    
    // Remove header row and convert to array of objects
    const result = rows.slice(1).map(row => ({
      firstName: row[0] || '',
      lastName: row[1] || '',
      table: row[2] || ''
    }));
    
    console.log('Converted data:', result);
    return result;
    
  } catch (error) {
    console.error('Error fetching sheet data:', error);
    throw error;
  }
}

// // Usage example:
// getSheetData().then(data => {
//   console.log('Total records:', data.length);
//   console.log('First record:', data[0]);
// });


// Usage - assigns the result to a guests variable
let guests = [];

getSheetData().then(data => {
  guests = data;
  console.log('Guests loaded:', guests);
  console.log(`Total guests: ${guests.length}`);
}).catch(error => {
  console.error('Failed to load guests:', error);
});

/**
 * Alternative: Use async/await in an async function
 */
async function loadGuestsData() {
//   const guests = await getGuests();
  console.log('Guests:', guests);
  return guests;
}


// Sample guest database with first name, last name, and table assignment
// const guests = [
//     { firstName: "John", lastName: "Smith", table: 1 },
//     { firstName: "Mary", lastName: "Johnson", table: 2 },
//     { firstName: "Robert", lastName: "Williams", table: 1 },
//     { firstName: "Patricia", lastName: "Brown", table: 3 },
//     { firstName: "Michael", lastName: "Jones", table: 2 },
//     { firstName: "Jennifer", lastName: "Garcia", table: 4 },
//     { firstName: "William", lastName: "Miller", table: 3 },
//     { firstName: "Linda", lastName: "Davis", table: 4 },
//     { firstName: "David", lastName: "Rodriguez", table: 5 },
//     { firstName: "Barbara", lastName: "Martinez", table: 5 },
//     { firstName: "Richard", lastName: "Hernandez", table: 6 },
//     { firstName: "Susan", lastName: "Lopez", table: 6 },
//     { firstName: "Joseph", lastName: "Gonzalez", table: 7 },
//     { firstName: "Jessica", lastName: "Wilson", table: 7 },
//     { firstName: "Thomas", lastName: "Anderson", table: 8 },
//     { firstName: "Sarah", lastName: "Thomas", table: 8 },
//     { firstName: "Charles", lastName: "Taylor", table: 9 },
//     { firstName: "Karen", lastName: "Moore", table: 9 },
//     { firstName: "Christopher", lastName: "Jackson", table: 10 },
//     { firstName: "Nancy", lastName: "Martin", table: 10 },
// ];

// DOM Elements
const lastNameInput = document.getElementById("lastNameInput");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
const resultContent = document.getElementById("resultContent");
const errorDiv = document.getElementById("error");
const resetBtn = document.getElementById("resetBtn");

// Event Listeners
searchBtn.addEventListener("click", searchGuest);
resetBtn.addEventListener("click", resetSearch);
lastNameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchGuest();
    }
});

function searchGuest() {
    const lastName = lastNameInput.value.trim();

    // Clear previous messages
    errorDiv.style.display = "none";
    resultDiv.style.display = "none";

    if (!lastName) {
        showError("Please enter a last name");
        return;
    }

    // Search for matching guests (case-insensitive)
    const matchedGuests = guests.filter((guest) =>
        guest.lastName.toLowerCase() === lastName.toLowerCase()
    );

    if (matchedGuests.length === 0) {
        showError(`No guests found with the last name "${lastName}". Please check the spelling and try again.`);
    } else if (matchedGuests.length === 1) {
        // Single match
        displayResult(matchedGuests[0]);
    } else {
        // Multiple matches
        displayMultipleResults(matchedGuests);
    }
}

function displayResult(guest) {
    resultContent.innerHTML = `
        <div class="guest-info">
            <div class="info-label">Name</div>
            <div class="info-value">${guest.firstName} ${guest.lastName}</div>
        </div>
        <div class="guest-info">
            <div class="info-label">Your Table</div>
            <div class="info-value table-number">${guest.table}</div>
        </div>
    `;
    resultDiv.style.display = "block";
}

function displayMultipleResults(matchedGuests) {
    let html = '<div style="margin-bottom: 12px;"><strong>Found multiple guests with this last name:</strong></div>';
    
    matchedGuests.forEach((guest) => {
        html += `
            <div class="guest-info" style="margin-bottom: 12px; padding: 12px; background: white; border-radius: 6px;">
                <div class="info-label">${guest.firstName} ${guest.lastName}</div>
                <div class="info-value" style="font-size: 20px; color: #667eea;">Table ${guest.table}</div>
            </div>
        `;
    });
    
    resultContent.innerHTML = html;
    resultDiv.style.display = "block";
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
}

function resetSearch() {
    lastNameInput.value = "";
    resultDiv.style.display = "none";
    errorDiv.style.display = "none";
    lastNameInput.focus();
}
