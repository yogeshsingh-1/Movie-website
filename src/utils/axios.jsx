import axios from 'axios';
const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYmYwMGVjMTUyZDEzMDUxMzdjZjU5ODVhZWY3MDFiNSIsIm5iZiI6MTc1NDY0MTcyMS41MTksInN1YiI6IjY4OTViNTM5MDQyZWM4OTQwYjk5YWI1ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ysbRsXNawY2VJyJkaQaEhZOFzNDyMeI5pvzpy1y26xo"
    }
})

export default instance;