// Shows /public/images/<src>.jpg; if the file is missing, the gradient shows instead.
export default function Photo({ src, className = "", children }: { src: string; className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={`bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(/images/${src}.jpg), linear-gradient(135deg, #3f5b45, #12283f)` }}
    >
      {children}
    </div>
  );
}
