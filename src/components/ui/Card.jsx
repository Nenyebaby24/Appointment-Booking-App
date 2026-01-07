export default function Card({ children, title }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
      {title && <h3 className="text-lg font-bold mb-4 border-b pb-2">{title}</h3>}
      {children}
    </div>
  );
}