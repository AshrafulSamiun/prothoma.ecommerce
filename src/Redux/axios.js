const { default: axios } = require("axios");

const api = axios.create({
    baseURL: "https://prothoma.regalknitwear/api/",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
