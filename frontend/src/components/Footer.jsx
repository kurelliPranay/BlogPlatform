function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              Blog Platform
            </h2>

            <p className="text-gray-400 mt-2">
              Share your ideas. Inspire the world.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400">
              Built with ❤️ using
            </p>

            <p className="font-semibold mt-1">
              React • Node.js • Express • MongoDB
            </p>
          </div>

        </div>

        <hr className="border-slate-700 my-6" />

        <p className="text-center text-gray-500 text-sm">
          © 2026 Blog Platform. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;