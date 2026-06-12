interface ReflectionCardProps {
  reflection: string;
  tags: string[];
}

const TAG_CLASSES = ["bg-[#FFF4D6] text-[#B8860B]", "bg-[#E8EDFF] text-[#4D6BFB]", "bg-[#E3F6EC] text-[#1F8A55]"];

export default function ReflectionCard({ reflection, tags }: ReflectionCardProps) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-[0_8px_24px_-12px_rgba(45,42,69,0.18)]">
      <h2 className="text-sm font-semibold text-[#9B97B8]">Reflection of the day</h2>
      <p className="mt-2 text-base font-medium leading-relaxed text-[#2D2A45]">{reflection}</p>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${TAG_CLASSES[index % TAG_CLASSES.length]}`}>
              #{tag}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
