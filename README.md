# Movie Finder

Movie Finder is a web application created for Project 2a: AJAX Application Using a REST API.

The application allows users to search for movies and TV series and view information retrieved from the OMDb API.

## Features

The application allows users to:

- Search for a movie or TV series by title
- Select the type: All, Movie, Series, or Episode
- View the movie poster
- View the release year
- View genre information
- View the director
- View actors
- View runtime
- View IMDb rating
- View the movie or series plot
- Search using the Search button or Enter key
- Receive an error message if the title cannot be found

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API / AJAX
- OMDb REST API

No external JavaScript libraries were used.

## API

The application uses the OMDb API to retrieve live movie and TV series information.

OMDb API:
https://www.omdbapi.com/

The data is requested using the JavaScript Fetch API and the JSON response is displayed dynamically on the webpage.

## Published Application

Netlify: https://finnkino-movie-app-fg8r.netlify.app/

## GitHub Repository

GitHub Repo: https://github.com/Krishna-B-Roka/finnkino-movie-app


## Project Description

The goal of this project was to create a web application that communicates with a live REST API using AJAX.
The user enters a movie or series title and can select a content type from the dropdown menu. JavaScript sends a request to the OMDb API using the Fetch API.
The JSON response is then processed with JavaScript and selected information is displayed dynamically on the webpage.
Event handlers are added using JavaScript with addEventListener(). The application also includes input validation and error handling.

## Self-Assessment

This project helped me understand how to retrieve data from a live REST API using JavaScript and the Fetch API.
I learned how to work with JSON data, use async/await, display API results dynamically in the DOM, handle errors, and use event listeners for user interaction.
I also improved my understanding of responsive CSS and how HTML, CSS, JavaScript, and an external API work together in a web application.
I think the application meets the main requirements of the assignment. If I continued developing it, I would add more advanced search features and allow users to display multiple search results instead of only one result.

## AI Disclosure

AI tools were used for guidance, explanations, debugging assistance, and support during the development of this project. I reviewed the code used in the application and made sure I understood how the main functionality works.
