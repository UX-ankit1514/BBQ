import React, { useState } from "react";
import svgPaths from "../imports/svg-i3aopo8nrh";
import imgRectangle1 from "figma:asset/d161898de5f29d0ba411e764ebcbb863b7d5d3fb.png";
import imgMemphisHickory from "figma:asset/35f1cee4be36b521062ac51f2ea2ec23cc099269.png";
import imgMemphisHickory1 from "figma:asset/965ff481714d54d428e4e77c49a135281353bc99.png";
import imgMemphisHickory2 from "figma:asset/c6575fcbd2f8861e1f96dc9412d96aaffeb79640.png";

/* ─────────────────────────────────────────
   GLOBAL STYLES + KEYFRAMES
───────────────────────────────────────── */
const STYLES = `
  /* Marquee */
  @keyframes marquee-scroll {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .bbq-marquee-track {
    display: flex;
    width: max-content;
    animation: marquee-scroll 30s linear infinite;
    will-change: transform;
  }
  .bbq-marquee-track:hover {
    animation-play-state: paused;
  }

  /* Product Cards */
  .product-card {
    flex: 1;
    cursor: pointer;
    transition: transform 0.35s ease-out, box-shadow 0.35s ease-out;
    border-radius: 2px;
    background: #fff;
    overflow: hidden;
  }
  .product-card:hover {
    transform: scale(1.05) rotate(1.5deg);
    box-shadow: 0 24px 52px rgba(0,0,0,0.30);
  }
  .product-card-info {
    text-align: center;
    background: #1c0a02;
    padding: 16px 16px 20px;
  }

  /* Recipe Cards */
  .recipe-card {
    cursor: pointer;
    position: relative;
    flex: 1;
    text-align: center;
  }
  .recipe-card-img-wrap {
    overflow: hidden;
    position: relative;
  }
  .recipe-card-img-wrap img {
    transition: transform 0.42s ease-out;
    display: block;
    width: 100%;
  }
  .recipe-card:hover .recipe-card-img-wrap img {
    transform: scale(1.06);
  }
  .recipe-card-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0);
    transition: background 0.42s ease-out;
    pointer-events: none;
  }
  .recipe-card:hover .recipe-card-overlay {
    background: rgba(0,0,0,0.13);
  }

  /* About Image */
  .about-img-wrap {
    overflow: hidden;
    border-radius: 2px;
  }
  .about-img-wrap img {
    transition: transform 0.45s ease-out;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .about-img-wrap:hover img {
    transform: scale(1.05);
  }

  /* Footer elements */
  .footer-input {
    flex: 1;
    min-width: 0;
    background: #fff;
    border: 2px solid transparent;
    outline: none;
    transition: border-color 0.25s ease-out, box-shadow 0.25s ease-out;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    color: #888;
    padding: 16px 22px;
  }
  .footer-input:focus {
    border-color: #E4572E;
    box-shadow: 0 0 0 3px rgba(228,87,46,0.18);
  }
  .footer-btn {
    background: #f23939;
    color: #fff;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    padding: 16px 28px;
    border: none;
    cursor: pointer;
    transition: transform 0.15s ease-out, background 0.2s ease-out;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .footer-btn:hover  { background: #d42e2e; }
  .footer-btn:active { transform: scale(0.97) translateY(1px); }

  /* Navbar links */
  .nav-link {
    color: #FFE974;
    text-decoration: none;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    opacity: 0.88;
    transition: opacity 0.2s;
    letter-spacing: 0.01em;
  }
  .nav-link:hover { opacity: 1; }

  /* Footer social icons */
  .social-icon {
    opacity: 0.8;
    transition: opacity 0.22s;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .social-icon:hover { opacity: 1; }
`;

/* ─────────────────────────────────────────
   GRAIN OVERLAY
───────────────────────────────────────── */
const GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: GRAIN_URI,
        backgroundSize: "280px 280px",
        opacity: 0.035,
        pointerEvents: "none",
        zIndex: 6,
        mixBlendMode: "overlay",
      }}
    />
  );
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        /* consistent side padding matching global 80px column */
        padding: "36px 80px 0",
        position: "relative",
        zIndex: 20,
      }}
    >
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "22px",
          color: "#FFE974",
          letterSpacing: "0.06em",
        }}
      >
        BBQ
      </span>

      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        {["Shop", "Videos", "About", "Contact", "Login", "Cart(0)"].map(
          (item) => (
            <a key={item} href="#" className="nav-link">
              {item}
            </a>
          )
        )}
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────
   HERO SECTION
   Layout: Navbar → Two-col grid (text LEFT, ellipse RIGHT)
   Main heading overlaps ellipse; all other text sits below.
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      style={{
        backgroundColor: "#E55937",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <GrainOverlay />
      <Navbar />

      {/* ── Hero grid: constrained container ── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 80px",
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* ══ ROW 1: Heading + Ellipse side-by-side ══ */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "0px",
            position: "relative",
            paddingTop: "32px",
          }}
        >
          {/* LEFT: Heading — starts at left margin, extends toward center */}
          <div
            style={{
              flex: "0 0 42%",
              position: "relative",
              zIndex: 10,
              paddingTop: "8px",
            }}
          >
            <h1
              style={{
                fontFamily: "'Tilt Warp', cursive, sans-serif",
                fontVariationSettings: "'XROT' 0, 'YROT' 0",
                fontSize: "clamp(72px, 9.5vw, 148px)",
                color: "#FFE974",
                lineHeight: 1,
                margin: 0,
                fontWeight: 400,
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap",
                textShadow:
                  "0 4px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.18)",
              }}
            >
              BBQ IS LIFE
            </h1>
          </div>

          {/* RIGHT: Ellipse media — clean horizontal ellipse, no rotation */}
          <div
            style={{
              flex: "1 1 58%",
              /* Pull left so heading overlaps ellipse ~15-20% */
              marginLeft: "-8%",
              position: "relative",
              zIndex: 3,
              pointerEvents: "none",
              minWidth: 0,
            }}
          >
            {/* Ellipse mask — strict 50%/35% horizontal ellipse, NO rotation */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: "50% / 35%",
                overflow: "hidden",
                boxShadow:
                  "inset 0 0 0 4px rgba(0,0,0,0.35), 0 16px 56px rgba(0,0,0,0.32)",
              }}
            >
              <img
                src="/hero.gif"
                alt="BBQ steak on a flaming grill"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>

        {/* ══ ROW 2: Tagline + Description — below ellipse, no overlap ══ */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "64px",
            /* Clear gap below ellipse: 56px from bottom of ellipse row */
            paddingTop: "56px",
            paddingBottom: "80px",
          }}
        >
          {/* Left: "BBQ Sauce. Just Tastier" tagline */}
          <div style={{ flex: "0 0 auto", minWidth: 0 }}>
            <p
              style={{
                fontFamily: "'Hepta Slab', serif",
                fontWeight: 500,
                fontSize: "clamp(36px, 3.8vw, 58px)",
                color: "#FFE974",
                lineHeight: 1.12,
                margin: 0,
                whiteSpace: "nowrap",
              }}
            >
              BBQ Sauce.
              <br />
              Just Tastier
            </p>
          </div>

          {/* Right: description paragraph */}
          <p
            style={{
              fontFamily: "'Hepta Slab', serif",
              fontWeight: 400,
              fontSize: "20px",
              color: "#FFE974",
              lineHeight: 1.6,
              margin: 0,
              maxWidth: "560px",
              paddingTop: "8px",
            }}
          >
            Are you ready to fire up the grill and indulge in some
            mouthwatering barbecue delights? There's something truly special
            about the smoky aroma, the sizzling sounds, and the tender, juicy
            flavors that come with a good barbecue session.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SCROLLING MARQUEE
───────────────────────────────────────── */
function MarqueeStrip() {
  const starPath = svgPaths.p3feea000;
  const count = 8;

  return (
    <div
      style={{
        backgroundColor: "#E55937",
        overflow: "hidden",
        padding: "16px 0",
        borderTop: "1px solid rgba(255,233,116,0.12)",
        borderBottom: "1px solid rgba(255,233,116,0.12)",
      }}
    >
      <div className="bbq-marquee-track">
        {Array.from({ length: count * 2 }, (_, i) => (
          <React.Fragment key={i}>
            <span
              style={{
                fontFamily: "'Hepta Slab', serif",
                fontWeight: 400,
                fontSize: "38px",
                color: "#FFE974",
                whiteSpace: "nowrap",
                paddingRight: "28px",
                opacity: i % 2 === 0 ? 1 : 0.68,
                display: "inline-block",
                letterSpacing: "0.01em",
              }}
            >
              All about the Sauce
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                paddingRight: "28px",
                verticalAlign: "middle",
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 34 34"
                fill="none"
                style={{ display: "block" }}
              >
                <path d={starPath} fill="#FFE974" opacity="0.65" />
              </svg>
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────── */
function ProductCard({
  image,
  name,
  price,
}: {
  image: string;
  name: string;
  price: string;
}) {
  return (
    <div className="product-card">
      {/* Image area */}
      <div
        style={{
          height: "268px",
          overflow: "hidden",
          backgroundColor: "#f5ede3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={image}
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Label — centered */}
      <div className="product-card-info">
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: "18px",
            color: "#FFE974",
            margin: "0 0 6px",
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: "16px",
            color: "#FFE974",
            margin: 0,
            opacity: 0.75,
          }}
        >
          {price}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PRODUCT SECTION
───────────────────────────────────────── */
function ProductSection() {
  const products = [
    { image: imgMemphisHickory,  name: "Signature Secret Sauce", price: "$14.55" },
    { image: imgMemphisHickory1, name: "Signature Secret Sauce", price: "$14.55" },
    { image: imgMemphisHickory2, name: "Signature Secret Sauce", price: "$14.55" },
  ];

  return (
    <section
      style={{
        backgroundColor: "#E55937",
        position: "relative",
        overflow: "hidden",
        padding: "72px 80px 88px",
      }}
    >
      <GrainOverlay />

      {/* Heading — centered */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <h2
          style={{
            fontFamily: "'Tilt Warp', cursive, sans-serif",
            fontVariationSettings: "'XROT' 0, 'YROT' 0",
            fontSize: "clamp(64px, 8.5vw, 122px)",
            color: "#FFE974",
            margin: 0,
            lineHeight: 1.0,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            display: "inline-block",
          }}
        >
          DISCOVER OUR
          <br />
          NEW FLAVOUR
        </h2>
      </div>

      {/* Cards — 3 equal columns, evenly spaced, centered in container */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          gap: "24px",
          alignItems: "stretch",
        }}
      >
        {products.map((p, i) => (
          <ProductCard key={i} image={p.image} name={p.name} price={p.price} />
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SMOKE / CLOUD DIVIDER
   Pure CSS gradient (no hard stops) +
   SVG heavily-blurred vapor shapes.
   Zero straight lines anywhere.
───────────────────────────────────────── */
function SmokeDivider() {
  return (
    <div
      style={{
        position: "relative",
        height: "220px",
        overflow: "hidden",
        /* Smooth multi-stop gradient — orange → warm mid → yellow */
        background:
          "linear-gradient(180deg, #E55937 0%, #E96335 14%, #EF7A3C 30%, #F59445 48%, #FAB950 66%, #FCCE5A 80%, #FFE974 100%)",
      }}
    >
      {/* SVG vapor shapes — soft, blurred, concentrated at base */}
      <svg
        viewBox="0 0 1440 220"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <defs>
          {/* Large, very soft blur */}
          <filter id="vp-a" x="-50%" y="-80%" width="200%" height="280%">
            <feGaussianBlur stdDeviation="44" />
          </filter>
          {/* Medium blur */}
          <filter id="vp-b" x="-50%" y="-80%" width="200%" height="280%">
            <feGaussianBlur stdDeviation="32" />
          </filter>
          {/* Small blur — tight wisps */}
          <filter id="vp-c" x="-50%" y="-80%" width="200%" height="280%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>

        {/* Base vapor — wide, centered */}
        <ellipse cx="720"  cy="210" rx="720"  ry="100" fill="#FFE974" filter="url(#vp-a)" opacity="0.92" />
        {/* Left wisp */}
        <ellipse cx="240"  cy="200" rx="370"  ry="72"  fill="#F9D558" filter="url(#vp-b)" opacity="0.76" />
        {/* Right wisp */}
        <ellipse cx="1200" cy="205" rx="400"  ry="78"  fill="#FFE974" filter="url(#vp-b)" opacity="0.80" />
        {/* Centre-left tendril */}
        <ellipse cx="520"  cy="215" rx="260"  ry="52"  fill="#FFE974" filter="url(#vp-c)" opacity="0.64" />
        {/* Centre-right tendril */}
        <ellipse cx="960"  cy="212" rx="300"  ry="58"  fill="#FBDA60" filter="url(#vp-c)" opacity="0.68" />
        {/* Softest outer halos */}
        <ellipse cx="100"  cy="195" rx="200"  ry="50"  fill="#F5C848" filter="url(#vp-a)" opacity="0.45" />
        <ellipse cx="1340" cy="198" rx="220"  ry="55"  fill="#FFE974" filter="url(#vp-a)" opacity="0.48" />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────
   RECIPE CARD
───────────────────────────────────────── */
function RecipeCard({
  gifSrc,
  title,
  subtitle,
}: {
  gifSrc: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="recipe-card">
      {/* Card title — centered */}
      <p
        style={{
          fontFamily: "'Hepta Slab', serif",
          fontWeight: 600,
          fontSize: "24px",
          color: "#000",
          margin: "0 0 8px",
          lineHeight: 1.25,
        }}
      >
        {title}
        {subtitle && (
          <>
            <br />
            {subtitle}
          </>
        )}
      </p>

      {/* Watch link — centered */}
      <a
        href="#"
        style={{
          fontFamily: "'Hepta Slab', serif",
          fontWeight: 400,
          fontSize: "18px",
          color: "#111",
          textDecoration: "underline",
          textDecorationSkipInk: "none",
          display: "inline-block",
          marginBottom: "14px",
        }}
      >
        Watch the video
      </a>

      {/* GIF — autoplay + seamless loop natively via <img> */}
      <div className="recipe-card-img-wrap">
        <img
          src={gifSrc}
          alt={title}
          style={{
            height: "228px",
            width: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div className="recipe-card-overlay" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   WHAT'S COOKIN' SECTION
   Full center alignment throughout
───────────────────────────────────────── */
function WhatsKookinSection() {
  return (
    <section
      style={{
        backgroundColor: "#FFE974",
        position: "relative",
        overflow: "hidden",
        padding: "72px 80px 96px",
      }}
    >
      {/* Warm orange radial glow behind cards */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-80px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "130%",
          height: "340px",
          background:
            "radial-gradient(ellipse at center, #E55937 0%, transparent 68%)",
          opacity: 0.48,
          pointerEvents: "none",
          zIndex: 0,
          filter: "blur(10px)",
        }}
      />

      {/* Content — everything centered */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "'Hepta Slab', serif",
            fontWeight: 700,
            fontSize: "clamp(52px, 7vw, 100px)",
            color: "#000",
            margin: "0 0 16px",
            lineHeight: 1,
            letterSpacing: "-0.01em",
          }}
        >
          WHAT'S COOKIN'?
        </h2>

        <p
          style={{
            fontFamily: "'Hepta Slab', serif",
            fontWeight: 400,
            fontSize: "24px",
            color: "#111",
            margin: "0 0 56px",
          }}
        >
          Get grillin' with our easy-to-follow recipes.
        </p>

        {/* Cards — equal width, equal gap, centered */}
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            gap: "32px",
            alignItems: "flex-start",
          }}
        >
          <RecipeCard gifSrc="/seasoning.gif" title="Intro into seasoning" />
          <RecipeCard gifSrc="/smoke_brats.gif" title="How to Smoke Brats" />
          <RecipeCard
            gifSrc="/cuts.gif"
            title="Choosing the right cuts"
            subtitle="of meat"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT SECTION
───────────────────────────────────────── */
function AboutSection() {
  return (
    <section
      style={{
        backgroundColor: "#E55937",
        position: "relative",
        overflow: "hidden",
        padding: "96px 80px",
      }}
    >
      <GrainOverlay />

      {/* Two-column: text left, image right, vertically centered */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          gap: "80px",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: heading + body */}
        <div style={{ flex: "1 1 55%", minWidth: 0 }}>
          <h2
            style={{
              fontFamily: "'Tilt Warp', cursive, sans-serif",
              fontVariationSettings: "'XROT' 0, 'YROT' 0",
              fontSize: "clamp(64px, 8vw, 116px)",
              color: "#FFE974",
              lineHeight: 1.0,
              margin: "0 0 32px",
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            ABOUT
            <br />
            STANLEY
          </h2>

          <p
            style={{
              fontFamily: "'Hepta Slab', serif",
              fontWeight: 400,
              fontSize: "22px",
              color: "#fff",
              lineHeight: 1.6,
              maxWidth: "640px",
              margin: 0,
            }}
          >
            It all begins with an idea. Maybe you want to launch a business.
            Maybe you want to turn a hobby into something more. Or maybe you
            have a creative project to share with the world. Whatever it is,
            the way you tell your story online can make all the difference.
          </p>
        </div>

        {/* Right: photo */}
        <div style={{ flex: "0 0 auto", width: "clamp(280px, 32vw, 460px)" }}>
          <div className="about-img-wrap" style={{ height: "580px" }}>
            <img
              src={imgRectangle1}
              alt="Stanley BBQ"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   FOOTER
   3-column grid:
     Col 1 — Explore links
     Col 2 — Connect (centered)
     Col 3 — Let's be friends (email)
   Bottom — "Got Sauce?" full-width centered
───────────────────────────────────────── */
function Footer() {
  const [email, setEmail] = useState("");

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 400,
    fontSize: "14px",
    color: "rgba(255,255,255,0.38)",
    margin: "0 0 28px",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
  };

  return (
    <footer
      style={{
        backgroundColor: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Top content (padded) ── */}
      <div style={{ padding: "80px 80px 72px" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
        >

          {/* COL 1 — Explore */}
          <div>
            <p style={labelStyle}>Explore</p>
            {["Shop", "Videos", "About", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: "block",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: "18px",
                  color: "#f32e2e",
                  textDecoration: "underline",
                  textDecorationSkipInk: "none",
                  marginBottom: "20px",
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* COL 2 — Connect (centered) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <p style={labelStyle}>Connect with us</p>
            <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
              {/* Instagram */}
              <a href="#" className="social-icon">
                <svg width="36" height="36" viewBox="0 0 34.6154 34.6154" fill="none">
                  <path
                    d={svgPaths.p116d2300}
                    fill="none"
                    stroke="white"
                    strokeWidth="1.44231"
                  />
                </svg>
              </a>

              {/* Twitter / X */}
              <a href="#" className="social-icon">
                <svg width="36" height="36" viewBox="0 0 34.6154 34.6154" fill="none">
                  <g clipPath="url(#clip-tw)">
                    <path
                      d={svgPaths.p1ef9a500}
                      stroke="white"
                      strokeLinejoin="round"
                      strokeMiterlimit="10"
                      strokeWidth="2.16346"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip-tw">
                      <rect fill="white" height="34.6154" width="34.6154" />
                    </clipPath>
                  </defs>
                </svg>
              </a>

              {/* YouTube */}
              <a href="#" className="social-icon">
                <svg width="36" height="36" viewBox="0 0 34.6154 34.6154" fill="none">
                  <path d={svgPaths.p4d58880} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.88462" />
                  <path d={svgPaths.p323b5600} fill="white" />
                </svg>
              </a>
            </div>
          </div>

          {/* COL 3 — Let's be friends */}
          <div>
            <p style={labelStyle}>Let's be friends</p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: "17px",
                color: "rgba(255,255,255,0.68)",
                lineHeight: 1.58,
                margin: "0 0 28px",
              }}
            >
              Drop your email address to receive news and updates. No spam
              (scout's honor).
            </p>
            <div style={{ display: "flex", alignItems: "stretch" }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="footer-input"
              />
              <button className="footer-btn">Sign Up</button>
            </div>
          </div>

        </div>
      </div>

      {/* ── "Got Sauce?" — full width, perfectly centered ── */}
      <div
        style={{
          textAlign: "center",
          overflow: "hidden",
          lineHeight: 0.88,
          padding: "0 0 0",
        }}
      >
        <p
          style={{
            fontFamily: "'Tilt Warp', cursive, sans-serif",
            fontVariationSettings: "'XROT' 0, 'YROT' 0",
            fontSize: "clamp(80px, 14.5vw, 210px)",
            color: "#fff",
            margin: 0,
            lineHeight: 0.9,
            display: "inline-block",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          Got Sauce?
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   APP ROOT
───────────────────────────────────────── */
export default function App() {
  return (
    <>
      <style>{STYLES}</style>
      <div
        style={{
          minWidth: "900px",
          overflowX: "hidden",
          backgroundColor: "#E55937",
        }}
      >
        <HeroSection />
        <MarqueeStrip />
        <ProductSection />
        <SmokeDivider />
        <WhatsKookinSection />
        <AboutSection />
        <Footer />
      </div>
    </>
  );
}
