//ASSIGNMENT 4:

//Movie Streaming Platform

//You are working on a movie recommendation system.

//Test data:
/*Tasks:
    1. filter() only "Sci-Fi" movies
    2. map() to return:
            "Inception (8.8)"

    3. reduce() to find average movie rating
    4. find() movie "Joker"
    5. findIndex() of "Avengers"*/

// Hands-on 4

const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
  { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
  { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// 1. filter() only "Sci-Fi" movies

const sciFiMovies = movies.filter(ele=> ele.genre === "Sci-Fi");
console.log(sciFiMovies);

// 2. map() to return:
  //          "Inception (8.8)"
const formattedMovie = movies.filter(ele => ele.title === "Inception").map(ele => `${ele.title} (${ele.rating})`);

console.log(formattedMovie);

//    3. reduce() to find average movie rating
const averageRating = movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length;
console.log(averageRating);

//  4. find() movie "Joker"
const jokerMovie = movies.find(movie => movie.title === "Joker");
console.log(jokerMovie);

//    5. findIndex() of "Avengers"*/
const avengersIndex = movies.findIndex(movie => movie.title === "Avengers");
console.log(avengersIndex);