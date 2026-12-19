import AdvisoryForm from "../components/AdvisoryForm";
import advisoryService from "../services/advisoryService";

export default function SoilAnalysis() {
  return (
    <AdvisoryForm
      title="Soil Health Analysis"
      description="Provide your soil test values to request an interpretation."
      submitLabel="Analyze Soil"
      onSubmit={advisoryService.analyzeSoil}
      fields={[
        { name: "location", label: "Farm location" },
        { name: "soilType", label: "Soil type", type: "select", options: ["Clay", "Sandy", "Loamy", "Black", "Red", "Alluvial", "Other"] },
        { name: "ph", label: "Soil pH", type: "number", min: 0, max: 14, step: 0.1 },
        { name: "nitrogen", label: "Nitrogen (N)", type: "number", min: 0 },
        { name: "phosphorus", label: "Phosphorus (P)", type: "number", min: 0 },
        { name: "potassium", label: "Potassium (K)", type: "number", min: 0 },
        { name: "organicCarbon", label: "Organic carbon (%)", type: "number", min: 0, step: 0.1 }
      ]}
    />
  );
}