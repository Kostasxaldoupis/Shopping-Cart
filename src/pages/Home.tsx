import { useEffect } from "react";
import { Link } from "react-router-dom";

export function Home() {
  useEffect(() => {
    fetch("http://localhost:3000/api/test")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-indigo-700 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h1 className="mb-6 text-5xl font-bold">
            Welcome to ShopEasy
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
            Discover amazing products at unbeatable prices. Browse our latest
            collection and enjoy a seamless shopping experience.
          </p>

          <Link
            to="/store"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-gray-200"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Why Shop With Us?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              🚚 Fast Shipping
            </h3>
            <p className="text-gray-600">
              Get your orders delivered quickly and securely.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              💳 Secure Payments
            </h3>
            <p className="text-gray-600">
              Safe checkout powered by modern payment technologies.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-3 text-xl font-semibold">
              ⭐ Quality Products
            </h3>
            <p className="text-gray-600">
              Carefully selected products with great customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">
          Ready to Start Shopping?
        </h2>

        <p className="mb-8 text-gray-600">
          Browse hundreds of products and find your next favorite item.
        </p>

        <Link
          to="/store"
          className="rounded-lg bg-blue-600 px-6 py-3 m-4 font-semibold text-white transition hover:bg-blue-700"
        >
          Explore Products
        </Link>
      </section>
    </div>
  );
}