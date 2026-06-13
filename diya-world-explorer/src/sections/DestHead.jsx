// Shared section heading with a "visa" stamp tag.
export default function DestHead({ stamp, title, children }) {
  return (
    <div className="dest-head rv">
      <span className="stamp-tag">{stamp}</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
