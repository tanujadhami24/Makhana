import Navbar from "../components/Navbar";

function Home() {
  return (
    <div>

      {/* Navbar */}
      <Navbar />

      {/* 🔥 Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1606788075761-9f6bce7a7f58')] bg-cover bg-center">
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold">
            Premium Makhana
          </h1>

          <p className="mt-4 text-lg">
            Healthy • Crunchy • Delicious
          </p>

          <button className="mt-6 px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700">
            Shop Now
          </button>
        </div>
      </section>

      {/* 🔥 Product Section Preview */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Our Best Sellers
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="border p-4 rounded-lg shadow">
            <img
              src="https://via.placeholder.com/200"
              alt="product"
              className="mx-auto"
            />
            <h3 className="mt-4 font-semibold">Classic Makhana</h3>
            <p>₹199</p>
          </div>

          <div className="border p-4 rounded-lg shadow">
            <img
              src="https://via.placeholder.com/200"
              alt="product"
              className="mx-auto"
            />
            <h3 className="mt-4 font-semibold">Peri Peri Makhana</h3>
            <p>₹249</p>
          </div>

          <div className="border p-4 rounded-lg shadow">
            <img
              src="https://via.placeholder.com/200"
              alt="product"
              className="mx-auto"
            />
            <h3 className="mt-4 font-semibold">Cream & Onion</h3>
            <p>₹229</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;