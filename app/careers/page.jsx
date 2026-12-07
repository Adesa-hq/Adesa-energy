import CareerSection from "@/components/Career_components/CareerSection";
export default function CareerPage() {
  return (
    <div>
      <CareerSection recruitmentEnabled={process.env.RECRUITMENT_ENABLED === "true"} />
    </div>
  );
}