import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronRight,
  Cloud,
  CloudRain,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Sprout,
  Sun,
  Thermometer,
  Wind,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { id: "home", label: "முகப்பு" },
  { id: "crops", label: "பயிர்கள்" },
  { id: "weather", label: "வானிலை" },
  { id: "schemes", label: "அரசுத் திட்டங்கள்" },
  { id: "contact", label: "தொடர்புக்கு" },
];

const CROPS = [
  {
    id: 1,
    name: "நெல்",
    englishName: "Rice",
    emoji: "🌾",
    image: "/assets/generated/crop-rice.dim_400x300.jpg",
    description: "தமிழ்நாட்டின் முக்கிய உணவு பயிர். நீர் தேவை அதிகம் உள்ளது.",
    tips: [
      "களைச் செடிகளை தொடர்ந்து நீக்கவும்",
      "தண்ணீர் நிலை சரியாக பராமரிக்கவும்",
      "3-4 மாதங்களில் அறுவடை செய்யலாம்",
    ],
    season: "ஆடி - ஐப்பசி",
  },
  {
    id: 2,
    name: "கோதுமை",
    englishName: "Wheat",
    emoji: "🌿",
    image: "/assets/generated/crop-wheat.dim_400x300.jpg",
    description: "குளிர் காலநிலையில் நன்கு வளரும் முக்கியமான தானியம்.",
    tips: [
      "மண்ணை நன்கு உழவு செய்து விதைக்கவும்",
      "உரங்களை சரிவிகிதத்தில் பயன்படுத்தவும்",
      "4-5 மாதங்களில் அறுவடை செய்யலாம்",
    ],
    season: "கார்த்திகை - மாசி",
  },
  {
    id: 3,
    name: "தக்காளி",
    englishName: "Tomato",
    emoji: "🍅",
    image: "/assets/generated/crop-tomato.dim_400x300.jpg",
    description: "வெப்பமான காலநிலையில் நல்ல வடிகால் மண்ணில் வளர்க்கவும்.",
    tips: [
      "நேரடி வெயில் நன்கு படும் இடத்தில் வளர்க்கவும்",
      "வாரம் இரண்டு முறை நீர்பாய்ச்சவும்",
      "2-3 மாதங்களில் காய் கிடைக்கும்",
    ],
    season: "ஆவணி - புரட்டாசி",
  },
  {
    id: 4,
    name: "வெங்காயம்",
    englishName: "Onion",
    emoji: "🧅",
    image: "/assets/generated/crop-onion.dim_400x300.jpg",
    description: "நன்கு உழவு செய்த மண்ணில் தண்ணீர் அதிகம் தேவைப்படும்.",
    tips: [
      "மண் pH 6–7 இருக்கும்படி பார்க்கவும்",
      "களைகளை தொடர்ந்து அகற்றவும்",
      "3-4 மாதங்களில் அறுவடை செய்யலாம்",
    ],
    season: "தை - பங்குனி",
  },
];

const WEATHER_STATS = [
  { icon: Thermometer, label: "உணர்வு", value: "33°C" },
  { icon: Droplets, label: "ஈரப்பதம்", value: "75%" },
  { icon: Wind, label: "காற்று", value: "12 km/h" },
];

const FORECAST = [
  { day: "இன்று", temp: "31°C", icon: Sun, condition: "தெளிவான" },
  { day: "நாளை", temp: "29°C", icon: Cloud, condition: "மேகமூட்டம்" },
  { day: "புதன்", temp: "27°C", icon: CloudRain, condition: "மழை" },
  { day: "வியாழன்", temp: "30°C", icon: Sun, condition: "தெளிவான" },
  { day: "வெள்ளி", temp: "28°C", icon: Cloud, condition: "இலேசான மழை" },
];

const SCHEMES = [
  {
    title: "PM-KISAN திட்டம்",
    desc: "விவசாயிகளுக்கு ஆண்டுக்கு ₹6,000 நேரடி நிதி உதவி.",
    badge: "மத்திய அரசு",
  },
  {
    title: "பயிர் காப்பீடு திட்டம்",
    desc: "இயற்கை சேதங்களால் பாதிக்கப்பட்ட விவசாயிகளுக்கு இழப்பீடு.",
    badge: "PMFBY",
  },
  {
    title: "கிசான் கிரெடிட் கார்டு",
    desc: "குறைந்த வட்டியில் விவசாயக் கடன் வழங்கும் திட்டம்.",
    badge: "KCC",
  },
  {
    title: "சோயில் ஹெல்த் கார்டு",
    desc: "மண் பரிசோதனை மற்றும் பயிர்க்கு ஏற்ற உர பரிந்துரை.",
    badge: "SHC",
  },
];

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredCrops = CROPS.filter(
    (c) =>
      c.name.includes(searchQuery) ||
      c.englishName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  function scrollToSection(id: string) {
    setActiveNav(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2 group"
            onClick={() => scrollToSection("home")}
            data-ocid="nav.home.link"
          >
            <div className="w-9 h-9 rounded-lg bg-farm-green flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-bold text-farm-dark text-sm tracking-wide">
                உழவர் சங்கம்
              </p>
              <p className="text-xs text-muted-foreground">UZHAVAR SANGAM</p>
            </div>
          </button>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="முக்கிய வழிசெலுத்தல்"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                data-ocid={`nav.${link.id}.link`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeNav === link.id
                    ? "bg-farm-light text-farm-green"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="மெனு திறக்க"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-border bg-white"
            >
              <nav className="px-6 py-3 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    data-ocid={`nav.mobile.${link.id}.link`}
                    className={`px-4 py-3 rounded-lg text-sm font-medium text-left transition-colors ${
                      activeNav === link.id
                        ? "bg-farm-light text-farm-green"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section
          id="home"
          className="relative overflow-hidden"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-farmer-field.dim_1200x600.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "520px",
          }}
        >
          <div className="hero-overlay absolute inset-0" />
          <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28 flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <Badge className="mb-5 bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <Sprout className="w-3 h-3 mr-1" />
                தமிழ்நாடு விவசாயிகளுக்கு
              </Badge>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                உழவர்களுக்கான
                <br />
                தகவல் மையம்
              </h1>
              <p className="text-lg text-white/85 mb-8 leading-relaxed">
                பயிர் தகவல், வானிலை மற்றும் அரசு திட்டங்கள் — அனைத்தும் ஒரே இடத்தில். உங்கள்
                விவசாயத்தை மேம்படுத்துங்கள்.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  className="bg-white text-farm-dark hover:bg-white/90 font-semibold rounded-xl px-6"
                  onClick={() => scrollToSection("crops")}
                  data-ocid="hero.crops.primary_button"
                >
                  பயிர்களை காணுங்கள்
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white bg-transparent hover:bg-white/15 font-semibold rounded-xl px-6"
                  onClick={() => scrollToSection("schemes")}
                  data-ocid="hero.schemes.secondary_button"
                >
                  அரசு திட்டங்கள்
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Search ─────────────────────────────────────────────────────── */}
        <section className="bg-white border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="பயிர் பெயரை தேடுங்கள்..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-12 text-base rounded-xl border-border focus-visible:ring-farm-green"
                data-ocid="search.input"
              />
            </div>
          </div>
        </section>

        {/* ── Crops ──────────────────────────────────────────────────────── */}
        <section id="crops" className="max-w-6xl mx-auto px-6 py-14">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              முக்கிய பயிர்கள்
            </h2>
            <p className="text-muted-foreground mt-1">
              தமிழ்நாட்டில் பரவலாக பயிரிடப்படும் பயிர்கள்
            </p>
          </div>

          {filteredCrops.length === 0 ? (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="crops.empty_state"
            >
              <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-lg">
                "<strong>{searchQuery}</strong>" என்பது கிடைக்கவில்லை
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredCrops.map((crop, idx) => (
                <motion.div
                  key={crop.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="crop-card bg-white rounded-2xl border border-border shadow-card overflow-hidden"
                  data-ocid={`crops.item.${idx + 1}`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-2xl">{crop.emoji}</span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          {crop.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {crop.englishName}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs whitespace-nowrap"
                      >
                        {crop.season}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {crop.description}
                    </p>

                    <ul className="space-y-1 mb-4">
                      {crop.tips.map((tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2 text-xs text-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-farm-green mt-1.5 shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>

                    <Button
                      size="sm"
                      className="w-full bg-farm-green hover:bg-farm-dark text-white rounded-lg"
                      data-ocid={`crops.item.${idx + 1}.button`}
                    >
                      மேலும் அறிய
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* ── Weather + Schemes ──────────────────────────────────────────── */}
        <section id="weather" className="bg-muted/50 py-14">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Weather card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-border shadow-card p-6"
              data-ocid="weather.card"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    இன்றைய வானிலை
                  </h2>
                  <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">சென்னை, தமிழ்நாடு</span>
                  </div>
                </div>
                <Sun className="w-12 h-12 text-yellow-400" />
              </div>

              <div className="flex items-end gap-4 mb-6">
                <div className="text-6xl font-extrabold text-foreground">
                  31°
                </div>
                <div className="text-xl text-muted-foreground pb-2">
                  தெளிவான வானம்
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {WEATHER_STATS.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-muted rounded-xl p-3 text-center"
                  >
                    <Icon className="w-5 h-5 text-farm-green mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-bold text-sm">{value}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground mb-3">
                  5 நாள் முன்னறிவிப்பு
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {FORECAST.map((day) => {
                    const Icon = day.icon;
                    return (
                      <div
                        key={day.day}
                        className="forecast-tile flex-1 min-w-[72px] rounded-xl bg-muted p-3 text-center"
                      >
                        <p className="text-xs text-muted-foreground mb-2">
                          {day.day}
                        </p>
                        <Icon className="w-5 h-5 mx-auto mb-1 text-farm-green" />
                        <p className="font-bold text-sm">{day.temp}</p>
                        <p className="text-xs text-muted-foreground mt-1 truncate">
                          {day.condition}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Government schemes */}
            <motion.div
              id="schemes"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-foreground">
                  அரசு உதவித் திட்டங்கள்
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  விவசாயிகளுக்கான மத்திய மற்றும் மாநில திட்டங்கள்
                </p>
              </div>

              <div className="space-y-3 flex-1">
                {SCHEMES.map((scheme, idx) => (
                  <motion.div
                    key={scheme.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07, duration: 0.35 }}
                    className="bg-white rounded-xl border border-border shadow-xs p-4 flex items-start gap-4 group hover:border-farm-green/50 transition-colors cursor-pointer"
                    data-ocid={`schemes.item.${idx + 1}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-farm-light flex items-center justify-center shrink-0 mt-0.5">
                      <Leaf className="w-5 h-5 text-farm-green" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">
                          {scheme.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className="text-xs border-farm-green/40 text-farm-green"
                        >
                          {scheme.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {scheme.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1 group-hover:text-farm-green transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <section id="contact" className="bg-farm-dark py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                தொடர்பு கொள்ள
              </h2>
              <p className="text-white/70 mt-1">
                உங்கள் கேள்விகளை எங்களுக்கு அனுப்புங்கள்
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Form */}
              <form onSubmit={handleSubmit} data-ocid="contact.panel">
                <div className="space-y-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-white/80 mb-1.5"
                      htmlFor="name"
                    >
                      உங்கள் பெயர்
                    </label>
                    <Input
                      id="name"
                      placeholder="பெயர் உள்ளிடுக"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white/30 rounded-xl h-12"
                      data-ocid="contact.name.input"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-sm font-medium text-white/80 mb-1.5"
                      htmlFor="phone"
                    >
                      தொலைபேசி எண்
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="உதா: 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-white/30 rounded-xl h-12"
                      data-ocid="contact.phone.input"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-sm font-medium text-white/80 mb-1.5"
                      htmlFor="message"
                    >
                      உங்கள் செய்தி
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="உங்கள் கேள்வி அல்லது தகவலை இங்கே எழுதுங்கள்..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      required
                      className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:ring-2 focus:ring-white/30 focus:outline-none rounded-xl p-3 text-sm resize-none font-sans"
                      data-ocid="contact.message.textarea"
                    />
                  </div>

                  {submitted ? (
                    <div
                      className="rounded-xl bg-green-500/20 border border-green-400/30 px-4 py-3 text-green-300 text-sm font-medium"
                      data-ocid="contact.success_state"
                    >
                      ✓ உங்கள் செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!
                    </div>
                  ) : (
                    <Button
                      type="submit"
                      className="w-full bg-white text-farm-dark hover:bg-white/90 font-semibold rounded-xl h-12"
                      data-ocid="contact.submit_button"
                    >
                      செய்தி அனுப்பு
                    </Button>
                  )}
                </div>
              </form>

              {/* Address */}
              <div className="text-white space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-4">தொடர்பு தகவல்</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">முகவரி</p>
                        <p className="text-white/70 text-sm leading-relaxed">
                          உழவர் சங்கம், விவசாய அலுவலகம்,
                          <br />
                          சென்னை – 600 001, தமிழ்நாடு
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">தொலைபேசி</p>
                        <p className="text-white/70 text-sm">044-2345-6789</p>
                        <p className="text-white/70 text-sm">
                          1800-425-1551 (இலவச எண்)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">மின்னஞ்சல்</p>
                        <p className="text-white/70 text-sm">
                          info@uzhavarsangam.tn.gov.in
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/20">
                  <p className="font-medium mb-3">உதவி நேரம்</p>
                  <div className="text-white/70 text-sm space-y-1">
                    <p>திங்கள் – வெள்ளி: காலை 9:00 – மாலை 5:00</p>
                    <p>சனி: காலை 9:00 – மதியம் 1:00</p>
                    <p>ஞாயிறு: விடுமுறை</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-white border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-farm-green flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-foreground">உழவர் சங்கம்</span>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-farm-green transition-colors"
                  data-ocid={`footer.${link.id}.link`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} உழவர் சங்கம்
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with{" "}
              <span className="text-red-400">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-farm-green hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
