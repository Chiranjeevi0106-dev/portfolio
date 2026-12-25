import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hero">
      <h1 className="big small">Page not found</h1>
      <p className="intro">There’s nothing at this address.</p>
      <div className="actions"><Link href="/">Go to the home page</Link></div>
    </div>
  );
}
