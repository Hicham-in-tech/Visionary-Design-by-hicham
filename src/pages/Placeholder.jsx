export default function Placeholder({ title }) {
  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
      <p className="text-xl text-gray-600 max-w-2xl">This page is currently under development. In a complete production template, this would feature the full {title.toLowerCase()} content and components.</p>
    </div>
  );
}