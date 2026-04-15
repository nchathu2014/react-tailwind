import { Button } from "./Button";

export function Card({
  title = "Default",
  summary = "Sample Summary",
  imageUrl,
  imageAlt,
}) {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-xl m-7 shadow overflow-hidden transition-shadow">
      <img src={imageUrl} alt={imageAlt} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="mt-2 text-gray-600 text-sm">{summary}</p>
        <Button buttonText="Search More" />
      </div>
    </div>
  );
}
