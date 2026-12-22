export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.8em] h-0.5 w-3 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
