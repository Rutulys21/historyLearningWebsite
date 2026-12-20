import { buildUrl } from "../../api/apiClient";

export default function TaskImages({ images = [], embedded = false }) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="mb-6 space-y-3">
      {images.map((image) => {
        const picture = (
          <img
            src={buildUrl(image.imagePath)}
            alt={image.altText || image.caption || "Užduoties iliustracija"}
            loading="lazy"
            className="max-h-128 w-full object-contain"
          />
        );

        if (embedded) {
          return (
            <div key={image.id} className="overflow-hidden">
              {picture}
            </div>
          );
        }

        return (
          <details
            key={image.id}
            open
            className="overflow-hidden rounded-none border border-gray-200 bg-gray-50"
          >
            <summary className="cursor-pointer px-4 py-3 font-semibold text-gray-900 hover:bg-gray-100">
              {image.caption || "Paveikslas"}
            </summary>

            <div className="border-t border-gray-200">{picture}</div>
          </details>
        );
      })}
    </div>
  );
}
