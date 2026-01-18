//Links zu den einzelnen Länderseiten
const countryLinks = {
  indonesia: "Southeast Asia 2025.html",
  taiwan: "Southeast Asia 2025.html",
  thailand: "Southeast Asia 2025.html",
  "united-states": "Alaska.html",
  malaysia: "Southeast Asia 2025.html"
};



/**********************************************************
 * 1. Länder-Blasen definieren (mehrere Blasen pro Land)
 **********************************************************/
const countryBubbles = {
  indonesia: {
    bubbles: ["bubble-1"],
    texts: ["So viele Inseln – wir wussten gar nicht, wo wir anfangen sollen 🌴"]
  },
  thailand: {
    bubbles: ["bubble-2"],
    texts: ["Tokyo war einfach komplett überwältigend 😳"]
  },
  "united-states": {
    bubbles: ["bubble-3", "bubble-4", "bubble-5"],
    texts: [
      "Alaska is so cold",
      "I grew up here",
      "Cheese Pizza"
    ]
  }
};

// Text für alle unbesuchten Länder
const unvisitedBubbleText = "Don´t click on this country - We haven't been there yet!";

/**********************************************************
 * 2. DOM READY
 **********************************************************/
document.addEventListener("DOMContentLoaded", () => {

  // 2a. Liste der besuchten Länder
  const visitedCountries = ["indonesia", "taiwan", "united-states", "thailand", "malaysia"];
  
  visitedCountries.forEach(country => {
    document.querySelectorAll(`.${country}`).forEach(path => {
      path.classList.add("visited");
    });
  });

  // 2b. Hover für Länder (Farbe)
  document.querySelectorAll(".country").forEach(path => {
    const countryClass = [...path.classList].find(c => c !== "country");
    if (!countryClass) return;

    path.addEventListener("mouseenter", () => {
      document.querySelectorAll(`.${countryClass}`).forEach(p => p.classList.add("hover"));
    });

    path.addEventListener("mouseleave", () => {
      document.querySelectorAll(`.${countryClass}`).forEach(p => p.classList.remove("hover"));
    });
  });
  
  //KLickbare Länder

document.querySelectorAll(".country").forEach(country => {
  const countryClass = [...country.classList].find(c => c !== "country");
  if (!countryClass) return;

  country.addEventListener("click", () => {
    // Prüfen, ob das Land einen eigenen Link hat (besuchte Länder)
    const link = countryLinks[countryClass] 
                 || "unvisited.html"; // ← Link für alle unbesuchten Länder

    window.location.href = link;
  });
});



  // 2c. Tooltip
  const tooltip = document.getElementById("map-tooltip");
  document.querySelectorAll(".country").forEach(path => {
    const countryName = path.dataset.name;
    if (!countryName) return;

    path.addEventListener("mouseenter", () => {
      tooltip.textContent = countryName;
      tooltip.style.opacity = "1";
    });

    path.addEventListener("mousemove", e => {
      tooltip.style.left = e.clientX + 12 + "px";
      tooltip.style.top = e.clientY + 12 + "px";
    });

    path.addEventListener("mouseleave", () => {
      tooltip.style.opacity = "0";
    });
  });

  // 2d. Sprechblasen
  const bubbles = document.querySelectorAll(".speech-bubble");

  document.querySelectorAll(".country").forEach(country => {
    const countryClass = [...country.classList].find(c => c !== "country");
    if (!countryClass) return;

    country.addEventListener("mouseenter", () => {
      // zuerst alle Blasen ausblenden
      bubbles.forEach(b => b.style.opacity = 0);

      // Wenn Land besucht -> eigene Blasen
      const data = countryBubbles[countryClass];
      if (data) {
        data.bubbles.forEach((id, i) => {
          const bubble = document.getElementById(id);
          if (!bubble) return;
          bubble.querySelector(".bubble-text").textContent = data.texts[i];
          bubble.style.opacity = 1;
        });
      } 
      // Wenn Land unbesucht -> Standard-Bubble
      else if (!visitedCountries.includes(countryClass)) {
        const bubble = document.getElementById("bubble-2");
        bubble.querySelector(".bubble-text").textContent = unvisitedBubbleText;
        bubble.style.opacity = 1;
      }
    });

    country.addEventListener("mouseleave", () => {
      // Alle Blasen wieder ausblenden
      bubbles.forEach(b => b.style.opacity = 0);
    });
  });

});

