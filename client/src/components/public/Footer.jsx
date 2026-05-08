import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaHorse,
} from "react-icons/fa";

function Footer() {
  const whatsappNumber = "923001234567";
  const whatsappMessage = "Hello SawarBazar, I have a quick query.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Marketplace", path: "/marketplace" },
    { name: "Contact Us", path: "/contact" },
    { name: "Cart", path: "/cart" },
  ];

  const categories = [
    { name: "Horses", path: "/marketplace?category=Horses" },
    { name: "Equipment", path: "/marketplace?category=Equipment" },
    { name: "Trainers", path: "/marketplace?category=Trainers" },
    { name: "Vets", path: "/marketplace?category=Vets" },
    { name: "Supplies", path: "/marketplace?category=Supplies" },
    { name: "Medicines", path: "/marketplace?category=Medicines" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#10291c] text-white">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url('/marketplace-hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="absolute inset-0 bg-[#10291c]/90" />

      <div className="relative mx-auto max-w-[1500px] px-5 pt-16">
        {/* Top CTA */}
        <div className="mb-12 grid gap-6 rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur md:grid-cols-[1.3fr_auto] md:items-center md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#E7CF63]">
              Sawar Bazar
            </p>

            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              Ready to explore Pakistan’s horse marketplace?
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Browse horses, equipment, feed supplies, medicines, trainers, and
              vets from one trusted equestrian platform.
            </p>
          </div>

          <Link
            to="/marketplace"
            className="inline-flex justify-center rounded-full bg-[#E7CF63] px-7 py-3 text-sm font-extrabold text-[#10291c] transition hover:bg-white"
          >
            Shop Now
          </Link>
        </div>

        {/* Footer columns */}
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt="SawarBazar Logo"
                className="h-14 w-auto max-w-[150px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Sawar Bazar is a digital marketplace for Pakistan’s horse
              community, helping buyers, sellers, trainers, vets, and suppliers
              connect through structured listings.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-[#E7CF63] hover:text-[#10291c]"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-[#E7CF63] hover:text-[#10291c]"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-[#E7CF63] hover:text-[#10291c]"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-[#25D366] hover:text-white"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-extrabold">Quick Links</h3>

            <div className="mt-5 grid gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-medium text-white/70 transition hover:text-[#E7CF63]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-extrabold">Shop Categories</h3>

            <div className="mt-5 grid gap-3">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  className="flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-[#E7CF63]"
                >
                  <FaHorse className="text-[10px]" />
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-extrabold">Contact Info</h3>

            <div className="mt-5 grid gap-4">
              <div className="flex gap-3">
                <div className="mt-1 text-[#E7CF63]">
                  <FaMapMarkerAlt />
                </div>
                <p className="text-sm leading-6 text-white/70">
                  Lahore, Pakistan
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 text-[#E7CF63]">
                  <FaEnvelope />
                </div>
                <a
                  href="mailto:info@sawarbazar.com"
                  className="text-sm leading-6 text-white/70 transition hover:text-[#E7CF63]"
                >
                  info@sawarbazar.com
                </a>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 text-[#E7CF63]">
                  <FaPhoneAlt />
                </div>
                <a
                  href="tel:+923001234567"
                  className="text-sm leading-6 text-white/70 transition hover:text-[#E7CF63]"
                >
                  +92 300 1234567
                </a>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1da851]"
              >
                <FaWhatsapp />
                Quick Query
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-5 text-sm text-white/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Sawar Bazar. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;