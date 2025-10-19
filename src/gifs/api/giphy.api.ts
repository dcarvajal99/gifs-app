import axios from "axios";

const giphyApi = axios.create({
  baseURL: "https://api.giphy.com/v1",
  params: {
    api_key: import.meta.env.VITE_AXIOS_API_KEY,
    lang: "es",
  },
});

export default giphyApi;
