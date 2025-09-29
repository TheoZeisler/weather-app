export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-primary text-white px-4 md:px-8 lg:px-16 py-6">
      <div className="max-w-6xl mx-auto">{children}</div>
    </div>
  );
}
