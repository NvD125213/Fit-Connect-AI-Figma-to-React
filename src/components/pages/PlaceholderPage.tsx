export default function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-linear-to-b from-fc-bgFrom to-fc-bgTo px-6 text-center">
      <h1 className="font-lexend text-xl font-black text-fc-primaryDark">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 max-w-sm text-sm text-neutral-600">{description}</p>
      ) : null}
    </div>
  );
}
