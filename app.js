let movies = [];

async function getData() {
  const API_URL =
    "https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json";

  const grid = document.getElementById("movie-grid");

  try {
    const response = await fetch(API_URL);
    movies = await response.json();

    if (!grid) return;

    const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    grid.innerHTML = "";

    movies.forEach((movie) => {
      const card = document.createElement("div");
      card.className = "movie-card";

      let imageUrl = "";

      if (
        movie.thumbnail &&
        movie.thumbnail.regular &&
        movie.thumbnail.regular.medium
      ) {
        imageUrl = movie.thumbnail.regular.medium;
      }

      const isBookmarked = bookmarks.includes(movie.title);

      card.innerHTML = `
        <div class="movie-image">
          <img class="poster" src="${imageUrl}" alt="${movie.title}" />
          <img
            class="bookmark"
            src="assets/${isBookmarked ? "book.png" : "nobook.png"}"
            alt="bookmark"
          />
        </div>

        <p>${movie.year} • ${movie.category} • ${movie.rating}</p>
        <h2>${movie.title}</h2>
      `;

      const bookmark = card.querySelector(".bookmark");

      bookmark.addEventListener("click", () => {
        let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

        if (bookmarks.includes(movie.title)) {
          bookmarks = bookmarks.filter((title) => title !== movie.title);
          bookmark.src = "assets/nobook.png";
        } else {
          bookmarks.push(movie.title);
          bookmark.src = "assets/book.png";
        }

        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      });

      grid.appendChild(card);
    });
  } catch (error) {
    console.error("Fetch error:", error);

    if (grid) {
      grid.innerHTML = "<p>Failed to load movies.</p>";
    }
  }
}

const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  document.querySelectorAll(".movie-card").forEach((card) => {
    const title = card.querySelector("h2").textContent.toLowerCase();

    card.style.display = title.includes(value) ? "block" : "none";
  });
});

getData();
