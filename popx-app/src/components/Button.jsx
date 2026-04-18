export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-2 rounded-lg mt-3 hover:scale-105 transition">
      {text}
    </button>
  );
}