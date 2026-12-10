// ===== SNÖKLART – INSTÄLLNINGAR (det enda du behöver ändra) =====
window.SNOKLART = {
  // Formspree-endpoint (används av bokning, feedback och kontakt)
  endpoint: "https://formspree.io/f/mwlblkeb",
  // Fyll i när ni vill: knappar för ring/mejl visas automatiskt
  phone: "",            // t.ex. "070-123 45 67"
  email: "",            // t.ex. "info@snoklart.se"
  // Status: "open" | "limited" | "full"
  status: "open",
  // Galleri: lägg till en rad per bild (lägg filen i mappen assets/)
  gallery: [
    { src: "assets/hus-1.jpg", alt: "Skottad gångväg längs husfasaden en vinterkväll" },
    { src: "assets/hus-2.jpg", alt: "Skottad stenlagd uppfart vid altanen" },
    { src: "assets/hus-3.jpg", alt: "Skottad altan och uppfart med snövallar vid sidan" }
  ],
  // Godkända recensioner (kopiera från mejlet efter att ni granskat dem)
  // { name: "Anna", rating: 5, text: "..." }
  reviews: []
};
