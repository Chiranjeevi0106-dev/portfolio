export default function Section({ id, title, children }: { id: string; title: [string, string]; children: React.ReactNode }) {
  return (
    <section id={id}>
      <h2 className="big">{title[0]} <span>{title[1]}</span></h2>
      {children}
    </section>
  );
}
