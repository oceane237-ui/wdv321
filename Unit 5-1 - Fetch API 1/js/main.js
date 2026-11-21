//add additional imports here (functions from ui.js)
import {fetchData} from './api.js';
import {showError, showLoading, clearLoading, renderResults}from './ui.js';

// Create a click event handler on the "Search" button to fetch the data.
// This will NOT call the Fetch API directly, instead it will call a function defined in api.js
// Overview of what the click handler will need to do (this will be a series of function calls):
//   - Show a loading status
//   - Fetch the data
//   - Clear the loading status
//   - Render results
//   - Include Error handling - i.e. try/catch errors
document.getElementById("search-button").addEventListener("click", async () => {
    const userInput = document.getElementById("name").value.trim();
    document.getElementById("results").innerHTML = '';
    showLoading(); 
    try {
        const results = await fetchData(userInput);
        console.log(results.products);
        clearLoading();
        renderResults(results.products.slice(0, 20));
    } catch (error) {
        clearLoading();
        showError(error.message);
        console.error("Error fetching data:", error);
    }
});
//   
