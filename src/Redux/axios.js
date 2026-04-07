const { default: axios } = require("axios");

const api = axios.create({
    baseURL: "https://ecomdemo1.cloudestatetech.com/api/",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
