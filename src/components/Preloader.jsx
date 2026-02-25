export default function Preloader() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">


      <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>


      <p className="mt-4 text-lg font-semibold text-gray-600">
        Loading Books...
      </p>

    </div>
  );
}