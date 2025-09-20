export default function ContactPage() {
  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-green-700">Contact Us</h2>
      <p className="text-gray-700">We’d love to serve you! Get in touch with Tea Time.</p>

      <form className="space-y-4 bg-green-100 p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-green-600 p-2 rounded bg-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-green-600 p-2 rounded bg-white"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-green-600 p-2 rounded bg-white"
        />
        <button
          type="submit"
          className="w-full bg-green-700 text-white font-bold p-2 rounded hover:bg-green-800"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
