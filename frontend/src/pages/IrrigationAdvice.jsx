import AdvisoryForm from "../components/AdvisoryForm";
import advisoryService from "../services/advisoryService";

export default function IrrigationAdvice() {
  return (
    <AdvisoryForm
      title="Smart Irrigation Advisory"
      description="Request irrigation guidance using your crop and farm conditions."
      submitLabel="Get Irrigation Advice"
      onSubmit={advisoryService.irrigationAdvice}
      fields={[
        { name: "crop", label: "Crop name" },
        { name: "location", label: "Farm location" },
        { name: "soilType", label: "Soil type", type: "select", options: ["Clay", "Sandy", "Loamy", "Black", "Red", "Other"] },
        { name: "growthStage", label: "Growth stage", type: "select", options: ["Seedling", "Vegetative", "Flowering", "Fruiting", "Maturity"] },
        { name: "temperature", label: "Temperature (°C)", type: "number" },
        { name: "rainfall", label: "Recent rainfall (mm)", type: "number", min: 0 },
        { name: "waterAvailability", label: "Water availability", type: "select", options: ["Low", "Moderate", "High"] }
      ]}
    />
  );
}