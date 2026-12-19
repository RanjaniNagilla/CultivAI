import AdvisoryForm from "../components/AdvisoryForm";
import advisoryService from "../services/advisoryService";

export default function CropRecommendation() {
  return (
    <AdvisoryForm
      title="AI Crop Recommendation"
      description="Enter your farm and soil information to request a crop suitability analysis."
      submitLabel="Recommend Suitable Crops"
      onSubmit={advisoryService.recommendCrop}
      fields={[
        { name: "location", label: "Farm location", placeholder: "e.g. Hyderabad" },
        { name: "season", label: "Growing season", type: "select", options: ["Kharif", "Rabi", "Zaid", "Other"] },
        { name: "soilType", label: "Soil type", type: "select", options: ["Clay", "Sandy", "Loamy", "Black", "Red", "Alluvial", "Other"] },
        { name: "nitrogen", label: "Nitrogen (N)", type: "number", min: 0 },
        { name: "phosphorus", label: "Phosphorus (P)", type: "number", min: 0 },
        { name: "potassium", label: "Potassium (K)", type: "number", min: 0 },
        { name: "ph", label: "Soil pH", type: "number", min: 0, max: 14, step: 0.1 },
        { name: "temperature", label: "Temperature (°C)", type: "number" },
        { name: "rainfall", label: "Rainfall (mm)", type: "number", min: 0 }
      ]}
    />
  );
}