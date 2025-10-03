export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-primary text-white p-4 md:p-6 lg:px-28 lg:py-12">
      <div className="xl:max-w-[1216px] md:max-w-[800px] mx-auto">
        {children}
      </div>
    </div>
  );
}
