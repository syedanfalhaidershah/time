import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-green-700">Welcome to Tea Time</h2>
        <p className="text-lg text-gray-700">
          Enjoy a warm cup of chai with biscuits and friends.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Chai with snacks"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-green-600"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold text-green-700">Freshly Brewed</h3>
          <p className="text-gray-700 mt-2">
            Every cup of chai is made with fresh spices and authentic flavors.
          </p>
        </div>
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold text-green-700">Perfect Pair</h3>
          <p className="text-gray-700 mt-2">
            Served with crispy biscuits and snacks for the ultimate tea time.
          </p>
        </div>
      </div>
    </section>
  );
}
