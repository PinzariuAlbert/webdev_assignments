const form = document.getElementById("searchForm");
const queryInput = document.getElementById("query");
const results = document.getElementById("results");

async function searchShows() {
    const value = queryInput.value;
    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);
        results.innerHTML = "";

        data.forEach((tvShow) => {
            const article = document.createElement("article");
            let image;
            if (tvShow.show.image) {
                image = tvShow.show.image.medium;
            } else {
                image = "https://placehold.co/210x295?text=Not%20Found";
            }
            article.innerHTML = `
                <h2>${tvShow.show.name}</h2>
                <a href="${tvShow.show.url}" target="_blank">
                    Show details
                </a>
                <br>
                <img src="${image}" alt="${tvShow.show.name}">
                <div>${tvShow.show.summary}</div>`;
            results.appendChild(article);
        });
    } catch {
        console.log("Error has occurred");
    }
}

form.addEventListener("submit", function(event){event.preventDefault(); searchShows(); });