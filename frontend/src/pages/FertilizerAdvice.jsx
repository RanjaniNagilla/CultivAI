import AdvisoryForm from "../components/AdvisoryForm";
import advisoryService from "../services/advisoryService";

export default function FertilizerAdvice() {
  return (
    <AdvisoryForm
      title="Fertilizer Advisory"
      description="Request nutrient management guidance based on crop and soil details."
      submitLabel="Get Fertilizer Advice"
      onSubmit={advisoryService.fertilizerAdvice}
      fields={[
        { name: "crop", label: "Crop name", placeholder: "e.g. Rice" },
        { name: "growthStage", label: "Growth stage", type: "select", options: ["Sowing", "Seedling", "Vegetative", "Flowering", "Fruiting", "Harvest"] },
        { name: "soilType", label: "Soil type", type: "select", options: ["Clay", "Sandy", "Loamy", "Black", "Red", "Other"] },
        { name: "ph", label: "Soil pH", type: "number", min: 0, max: 14, step: 0.1 },
        { name: "nitrogen", label: "Nitrogen (N)", type: "number", min: 0 },
        { name: "phosphorus", label: "Phosphorus (P)", type: "number", min: 0 },
        { name: "potassium", label: "Potassium (K)", type: "number", min: 0 }
      ]}
    />
  );
}