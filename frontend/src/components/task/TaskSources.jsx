import TaskImages from "./TaskImages";

// Tekstiniai šaltiniai ir atskiros iliustracijos rikiuojami pagal displayOrder.
// Su tekstiniu šaltiniu susietos iliustracijos rodomos viename bloke,
// todėl į bendrą sąrašą atskirai neįtraukiamos.

export default function TaskSources({ sources = [], images = [] }) {
  // Atskirai rodomos iliustracijos, kurios nėra susietos su jokiu šaltiniu
  const standaloneImages = images.filter(
    (img) => !sources.some((src) => src.id === img.sourceId),
  );

  const srcBlock = sources.map((source) => ({
    key: `source-${source.id}`,
    position: source.displayOrder,
    source: source,
  }));

  const imgBlock = standaloneImages.map((img) => ({
    key: `image-${img.id}`,
    position: img.displayOrder,
    image: img,
  }));

  // Abiejų tipų blokai sujungiami į vieną sąrašą ir rikiuojami pagal displayOrder
  const blocks = [...srcBlock, ...imgBlock];

  blocks.sort((a, b) => a.position - b.position);

  if (blocks.length === 0) {
    return null;
  }
  return (
    <div className="mb-6 space-y-3">
      {blocks.map(({ key, source, image }) => {
        if (image) {
          return <TaskImages key={key} images={[image]} />;
        }

        // Atrenkamos šio tekstinio šaltinio viduje rodomos iliustracijos
        const linkedImages = images.filter((img) => img.sourceId === source.id);

        return (
          <details key={key} open className="border border-gray-300 bg-gray-50">
            <summary className="cursor-pointer px-4 py-3 font-semibold text-gray-900 hover:bg-gray-100">
              {source.label}
              {source.title && ` – ${source.title}`}
            </summary>

            <div className="space-y-4 border-t border-gray-200 bg-white p-4">
              <TaskImages images={linkedImages} embedded />

              {source.content && (
                <p className="whitespace-pre-line leading-7 text-gray-800">
                  {source.content}
                </p>
              )}
            </div>
          </details>
        );
      })}
    </div>
  );
}
