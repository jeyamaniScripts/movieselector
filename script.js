import { moviesData } from "./data.js";

// console.log(moviesData);
const moodRadios = document.getElementById("mood-radios");
const getMovieBtn = document.getElementById("get-movie-btn");
const classicsOnlyOption = document.getElementById("classics-only-option");
const movieModelInnner = document.getElementById("movie-modal-inner");
const movieModal = document.getElementById("movie-modal");
const closeBtn = document.getElementById("movie-modal-close-btn");
let moviesCatgorie = [];
moodRadios.addEventListener("change", highlightCheckOption);
closeBtn.addEventListener("click", function () {
  movieModal.style.display = "none";
});
getMovieBtn.addEventListener("click", renderMovie);
function renderMovie() {
  const movie = getSingleCatObject();
  movieModelInnner.innerHTML = `<div>
  <img class="movie-poster" src="${movie.poster}"/>
  <h3 class="movie-title">${movie.title}</h3>
    <div class="movie-details">
     <p class="">year: ${movie.year}</p>
  <p>rating: ${movie.rating}</p>
    </div>
    <div>
    <p class="movie-genre">${movie.genre}</p></div>
  </div>`;
  movieModal.style.display = "flex";
}
function getMoviesArray() {
  for (let movie of moviesData) {
    for (let movieCatgorie of movie.moodTags) {
      let hash = moviesCatgorie.includes(movieCatgorie);
      //   console.log(hash);
      if (!hash) {
        moviesCatgorie.push(movieCatgorie);
      }
    }
  }
  return moviesCatgorie;
}
function getMatchingArray() {
  // `input[type="radio"]:checked`).value
  if (document.querySelector(`input[type="radio"]:checked`)) {
    const isYear = classicsOnlyOption.checked;
    // console.log(isYear);

    // console.log(document.querySelector(`input[type="radio"]:checked`).value);

    const selectedMovieCatogerie = document.querySelector(
      `input[type="radio"]:checked`
    ).value;
    // console.log(selectedMovieCatogerie);

    const matchingArray = moviesData.filter(function (movie) {
      // return cat.emotionTags.includes(selectedEmotion);
      // console.log(isYear, movie.year);

      if (isYear) {
        return (
          movie.moodTags.includes(selectedMovieCatogerie) && movie.year > 2000
        );
      } else {
        return movie.moodTags.includes(selectedMovieCatogerie);
      }
    });
    // console.log(matchingArray);

    return matchingArray;
  }
}
function highlightCheckOption(e) {
  // console.log(e);
  const radios = document.getElementsByClassName("radio");
  // console.log(radios);

  for (let radio of radios) {
    radio.classList.remove("highlight");
  }

  document.getElementById(e.target.id).parentElement.classList.add("highlight");
  // console.log(document.getElementById(e.target.id).parentElement);
  // console.log(e.target.value);
}
function getSingleCatObject() {
  const MoviesArray = getMatchingArray();
  if (MoviesArray.length === 1) {
    return MoviesArray[0];
  } else {
    const randomNumber = Math.floor(Math.random() * MoviesArray.length);
    return MoviesArray[randomNumber];
  }
  // return MoviesArray;
}
function renderMovieRadios() {
  //   console.log(moviesData);
  let movieCatgorieArray = getMoviesArray();
  //   console.log(movieCatgorieArray);

  let radioItems = "";

  for (let i = 0; i < movieCatgorieArray.length; i++) {
    // console.log(movieCatgorieArray);

    radioItems += `<div class="radio">
        
          <input type="radio" id="${movieCatgorieArray[i]}" name="movies-radios" value="${movieCatgorieArray[i]}" />
          <lable for="${movieCatgorieArray[i]}">${movieCatgorieArray[i]}</lable>
     </div>`;
  }
  moodRadios.innerHTML = radioItems;
}
renderMovieRadios();
