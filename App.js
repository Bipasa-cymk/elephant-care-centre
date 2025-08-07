import './App.css';

function App() {
  return (
    <main className="bg-emerald-50 min-h-screen text-gray-800">
      <header className="bg-green-800 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Banti Bhuyan Memorial Elephant Care Centre</h1>
        <nav className="mt-2 space-x-4">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About Us</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#donate" className="hover:underline">Donate</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#blog" className="hover:underline">Blog</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <section id="home" className="p-8 text-center">
        <h2 className="text-2xl font-semibold">Welcome to a Sanctuary of Compassion</h2>
        <p className="mt-4">Dedicated to the care and rehabilitation of old and injured captive elephants in Assam.</p>
      </section>

      <section id="about" className="p-8 bg-white">
        <h2 className="text-xl font-bold mb-2">About Us</h2>
        <p>
          Established in memory of Banti Bhuyan, our care centre provides a peaceful retirement for elephants who have served humans all their lives. We blend veterinary care with love and dignity.
        </p>
      </section>

      <section id="projects" className="p-8">
        <h2 className="text-xl font-bold mb-2">Our Projects</h2>
        <ul className="list-disc list-inside">
          <li>Habitat restoration and enrichment</li>
          <li>Medical care and nutrition programs</li>
          <li>Community education and outreach</li>
        </ul>
      </section>

      <section id="donate" className="p-8 bg-white">
        <h2 className="text-xl font-bold mb-4">Donate</h2>
        <form className="space-y-4 max-w-md mx-auto">
          <input type="text" placeholder="Full Name" className="w-full border p-2" />
          <input type="email" placeholder="Email Address" className="w-full border p-2" />
          <input type="number" placeholder="Amount (INR)" className="w-full border p-2" />
          <button type="submit" className="bg-green-700 text-white px-4 py-2">Donate Now</button>
        </form>
      </section>

      <section id="gallery" className="p-8">
        <h2 className="text-xl font-bold mb-2">Gallery</h2>
        <p className="mb-4">Photos from our centre and the elephants we care for.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-gray-200 h-40">Your Photo Here</div>
          <div className="bg-gray-200 h-40">Your Photo Here</div>
          <div className="bg-gray-200 h-40">Your Photo Here</div>
        </div>
      </section>

      <section id="blog" className="p-8 bg-white">
        <h2 className="text-xl font-bold mb-2">Blog</h2>
        <p>Stories from the field, updates on our elephants, and conservation insights.</p>
      </section>

      <section id="contact" className="p-8">
        <h2 className="text-xl font-bold mb-2">Contact Us</h2>
        <p>Email: contact@elephantcarecentre.org</p>
        <p>Phone: +91-XXXXXXXXXX</p>
        <div className="mt-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d225.19881754269887!2d92.733!3d26.261"
            width="100%"
            height="250"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <footer className="bg-green-800 text-white text-center p-4 mt-8">
        <p>© {new Date().getFullYear()} Banti Bhuyan Memorial Elephant Care Centre. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;
