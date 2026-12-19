import api from "./api";

const advisoryService = {
  recommendCrop: (data) => api.post("/advisory/crop", data),

  analyzeSoil: (data) => api.post("/advisory/soil", data),

  fertilizerAdvice: (data) => api.post("/advisory/fertilizer", data),

  irrigationAdvice: (data) => api.post("/advisory/irrigation", data),

  getWeather: (location) =>
    api.get("/weather", { params: { location } }),

  askAssistant: (message) =>
    api.post("/chat", { message }),

  detectDisease: (image) => {
    const formData = new FormData();
    formData.append("image", image);

    return api.post("/advisory/disease", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
  }
};

export default advisoryService;