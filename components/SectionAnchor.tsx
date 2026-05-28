export default function SectionAnchor({ id }: { id: string }) {
  return <div id={id} className="relative -top-14 invisible h-0" aria-hidden />;
}
