export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-green-600">Payment Successful!</h1>
        <p className="mt-4 text-gray-600">Thank you for your purchase on Soko.</p>
        <a href="/" className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-2xl">
          Back to Home
        </a>
      </div>
    </div>
  );
}
