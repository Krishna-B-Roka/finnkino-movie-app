// Select elements from the HTML
const movieInput = document.querySelector("#movieInput");
const searchButton = document.querySelector("#searchBtn");
const movieContainer = document.querySelector("#movies");
const typeSelect = document.querySelector("#typeSelect");


// OMDb API key
const apiKey = "62e88f74"


// Search for a movie using the OMDb REST API
async function searchMovie(movieTitle) {

    // Show a loading message while waiting for the API
    movieContainer.innerHTML = "<p>Loading movie...</p>";

    // Get the selected movie type
    const type = typeSelect.value;

    // Create the API request URL
    let url =
        `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(movieTitle)}`;

    // Add the movie type to the request if one is selected
    if (type !== "") {
        url += `&type=${type}`;
    }

    try {

        // Send an AJAX request to the OMDb API
        const response = await fetch(url);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error("Network response was not successful.");
        }

        // Convert the API response to JSON
        const data = await response.json();

        console.log(data);

        // Check if a movie was found
        if (data.Response === "True") {

            displayMovie(data);

        } else {

            movieContainer.innerHTML = `
                <p>Movie not found. Please try another title.</p>
            `;
        }

    } catch (error) {

        console.error("Error fetching movie:", error);

        movieContainer.innerHTML = `
            <p>Something went wrong. Please try again.</p>
        `;
    }
}


// Display movie information on the webpage
function displayMovie(movie) {

    // Use a placeholder if the movie has no poster
    const poster =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";

    movieContainer.innerHTML = `
        <div class="movie-card">

            <img
                src="${poster}"
                alt="${movie.Title} poster"
            >

            <div class="movie-info">

                <h2>${movie.Title}</h2>

                <p>
                    <strong>Year:</strong>
                    ${movie.Year}
                </p>

                <p>
                    <strong>Genre:</strong>
                    ${movie.Genre}
                </p>

                <p>
                    <strong>Director:</strong>
                    ${movie.Director}
                </p>

                <p>
                    <strong>Actors:</strong>
                    ${movie.Actors}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    ${movie.Runtime}
                </p>

                <p>
                    <strong>Type:</strong>
                    ${movie.Type}
                </p>

                <p>
                    <strong>IMDb Rating:</strong>
                    ${movie.imdbRating}
                </p>

                <p>
                    <strong>Plot:</strong>
                    ${movie.Plot}
                </p>

            </div>

        </div>
    `;
}


// Search when the user clicks the Search button
searchButton.addEventListener("click", function () {

    const movieTitle = movieInput.value.trim();

    // Prevent an empty search
    if (movieTitle === "") {
        alert("Please enter a movie title.");
        return;
    }

    console.log("Searching for:", movieTitle);

    searchMovie(movieTitle);
});


// Allow searching by pressing Enter
movieInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchButton.click();
    }
});