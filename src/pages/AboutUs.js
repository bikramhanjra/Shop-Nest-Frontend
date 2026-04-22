import React from "react";

export default function AboutUs() {
  return (
    <div className="w-full">
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-10 bg-gray-50">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, we’re <span className="text">ShopNest</span>
          </h1>
          <p className="text-gray-600 mb-6">
            ShopNest is more than just an eCommerce platform — we are a team of
            creators passionate about delivering high-quality products and
            building lasting trust with our customers. Our mission is to make
            online shopping simple, reliable, and enjoyable for everyone, every
            single day.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
          alt="hero"
          className="w-full md:w-1/2 rounded-2xl shadow-lg mt-6 md:mt-0"
        />
      </section>

      <section className="min-h-screen grid md:grid-cols-2 gap-10 items-center px-6 md:px-16 py-10">
        <img
          src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
          alt="team"
          className="rounded-2xl shadow-md"
        />

        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Our Journey
          </h2>
          <p className="text-gray-600 mb-4">
            ShopNest started with a simple idea — make online shopping easy,
            affordable, and trustworthy. We noticed how confusing and unreliable
            many platforms were.
          </p>
          <p className="text-gray-600 mb-6">
            That’s why we built ShopNest — a platform where quality meets
            simplicity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-xl text-center">
              <h3 className="font-semibold">Quality</h3>
              <p className="text-sm text-gray-500">Top products only</p>
            </div>
            <div className="p-4 border rounded-xl text-center">
              <h3 className="font-semibold">Trust</h3>
              <p className="text-sm text-gray-500">Secure shopping</p>
            </div>
            <div className="p-4 border rounded-xl text-center">
              <h3 className="font-semibold">Support</h3>
              <p className="text-sm text-gray-500">24/7 help</p>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen px-6 md:px-16 py-10 bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Our Promise
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are committed to making your shopping experience smooth,
            enjoyable, and reliable. Your satisfaction is our priority.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <img
            src="https://images.unsplash.com/photo-1776356682366-18724aa15bec?q=80&w=690&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="rounded-2xl shadow-md"
            alt="product"
          />
          <img
            src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
            className="rounded-2xl shadow-md"
            alt="coffee"
          />
          <img
            src="https://plus.unsplash.com/premium_photo-1673870243837-27cda15c1425?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="rounded-2xl shadow-md"
            alt="packing"
          />
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600">Thank you for choosing ShopNest ❤️</p>
        </div>
      </section>
    </div>
  );
}
