"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BiLogIn } from "react-icons/bi";

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    "home",
    "about",
    "appointment",
    "services",
    "doctor",
    "faq",
    "testimonials",
    "contact",
  ];

  const isActive = (path) =>
    pathname === `/${path}` || (path === "home" && pathname === "/");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
          {/* Left Side Menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navItems.map((page) => (
              <li className="nav-item" key={page}>
                <Link href={`/${page === "home" ? "" : page}`} passHref>
                  <span
                    className={`nav-link fs-5 ${
                      isActive(page) ? "text-dark fw-bold" : "text-light"
                    }`}
                  >
                    {page.charAt(0).toUpperCase() + page.slice(1)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side Login */}
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link href="/userlogin" passHref>
                <span
                  className={`nav-link fs-5 d-flex align-items-center gap-1 ${
                    pathname === "/login" ? "text-dark fw-bold" : "text-light"
                  }`}
                >
                  <BiLogIn size={22} />
                  Login
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
