const places = {
  university: {
    name: "Savitribai Phule Pune University",
    category: "EDUCATION • HERITAGE",
    location: "Ganeshkhind, Pune",
    area: "Ganeshkhind",
    type: "University / Heritage",
    year: "Established 1949",
    old: "images/university-old.jpg",
    now: "images/university-now.jpg",
    story: "Savitribai Phule Pune University was established in 1949. Its present Ganeshkhind campus grew around a historic main building that was originally a Government House of the Bombay Presidency.",
    map: "https://www.google.com/maps/search/?api=1&query=Savitribai+Phule+Pune+University",
    events: [
      ["1860s", "The historic Main Building was constructed at Ganeshkhind."],
      ["1949", "University of Poona was established on 10 February."],
      ["2014", "The university was renamed Savitribai Phule Pune University."]
    ],
    credit: "Past image: Local university-old.svg image. Present image: Indian Express."
  },

  shaniwarwada: {
    name: "Shaniwar Wada",
    category: "FORT • MARATHA HISTORY",
    location: "Shaniwar Peth, Pune",
    area: "Shaniwar Peth",
    type: "Fort / Historic Residence",
    year: "1732",
    old: "images/shaniwarwada-old.jpg",
    now: "images/shaniwarwada-now.jpg",
    story: "Shaniwar Wada became the principal residence of the Peshwas and an important political centre of the Maratha period. The surviving gateway and walls are now among Pune's best-known heritage landmarks.",
    map: "https://www.google.com/maps/search/?api=1&query=Shaniwar+Wada+Pune",
    events: [
      ["1732", "Shaniwar Wada was completed as the Peshwa residence."],
      ["18th century", "The complex became a major political and administrative centre."],
      ["Today", "The surviving fortification is a major heritage attraction."]
    ],
    credit: "Past image: Sahapedia historical postcard. Present image: Wikimedia Commons, CC BY-SA 4.0."
  },

  dagdusheth: {
    name: "Dagdusheth Halwai Ganpati Temple",
    category: "TEMPLE • CULTURE",
    location: "Budhwar Peth, Pune",
    area: "Budhwar Peth",
    type: "Religious / Cultural Heritage",
    year: "1893",
    old: "https://wanderon-images.gumlet.io/blogs/new/2024/08/dagadusheth-halwai-ganpati-temple-history.jpg?auto=compress%2Cformat&w=1024",
    now: "https://assets.cntraveller.in/photos/60ba13d60f3a5367ec9fe051/16%3A9/w_1280%2Cc_limit/Pune-Dagdusheth-Halwai-Ganpati-1366x768.jpg",
    story: "Dagdusheth Halwai Ganpati is one of Pune's most recognised cultural landmarks. The public Ganpati tradition around the shrine became closely connected with Pune's wider Ganesh festival culture.",
    map: "https://www.google.com/maps/search/?api=1&query=Dagdusheth+Halwai+Ganpati+Temple+Pune",
    events: [
      ["1893", "The Dagdusheth Halwai Ganpati tradition was established."],
      ["20th century", "The shrine became increasingly prominent in Pune's public Ganesh festival culture."],
      ["Today", "It remains one of Pune's best-known Ganpati landmarks."]
    ],
    credit: "Past image: WanderOn historical image. Present image: Condé Nast Traveller India."
  },

  agakhan: {
    name: "Aga Khan Palace",
    category: "HERITAGE • FREEDOM MOVEMENT",
    location: "Yerawada, Pune",
    area: "Yerawada",
    type: "Palace / Historic Site",
    year: "1892",
    old: "https://franpritchett.com/00routesdata/1600_1699/marathas/poona/aghakhanpalace1942.jpg",
    now: "https://www.agoda.com/wp-content/uploads/2024/08/Aga-Khan-Palace-featured.jpg",
    story: "Built in 1892, Aga Khan Palace later became an important site in India's freedom movement. Mahatma Gandhi, Kasturba Gandhi and Mahadev Desai were detained here during the Quit India Movement in 1942.",
    map: "https://www.google.com/maps/search/?api=1&query=Aga+Khan+Palace+Pune",
    events: [
      ["1892", "Aga Khan Palace was constructed."],
      ["1942", "Gandhi, Kasturba Gandhi and Mahadev Desai were detained at the palace."],
      ["Today", "The palace is an important heritage and memorial site."]
    ],
    credit: "Past image: Fran Pritchett archive, AP wirephoto (1942). Present image: Agoda travel image."
  },

  lalmahal: {
    name: "Lal Mahal",
    category: "MARATHA HISTORY",
    location: "Kasba Peth, Pune",
    area: "Kasba Peth",
    type: "Historic Memorial",
    year: "17th Century",
    old: "images/lalmahal-old.jpg",
    now: "images/lalmahal-now.jpg",
    story: "Lal Mahal is strongly associated with the early life of Chhatrapati Shivaji Maharaj and the history of Pune. The present structure is maintained as a cultural and historical landmark.",
    map: "https://www.google.com/maps/search/?api=1&query=Lal+Mahal+Pune",
    events: [
      ["17th century", "The original Lal Mahal was associated with Shivaji Maharaj's early life."],
      ["Later period", "The original structure did not survive in its historical form."],
      ["Today", "The present Lal Mahal remains a Pune heritage landmark."]
    ],
    credit: "Local presentation fallback image. Replace with a licensed photograph if required."
  },

  sinhagad: {
    name: "Sinhagad Fort",
    category: "FORT • NATURE",
    location: "Sinhagad, Pune",
    area: "Sinhagad",
    type: "Hill Fort",
    year: "Ancient / Medieval",
    old: "https://storage.googleapis.com/kreatewebsites/India/forts/pune-sinhagad-fort/pune-sinhagad-fort-5.jpg",
    now: "https://mediaim.expedia.com/localexpert/2113181/873ebac4-8261-4c87-89f7-608783ac6de6.jpg?impolicy=resizecrop&rh=565&rw=1005",
    story: "Sinhagad is a historic hill fort near Pune associated with important events in Maratha history. It is especially remembered for the 1670 capture led by Tanaji Malusare and is now also a popular trekking destination.",
    map: "https://www.google.com/maps/search/?api=1&query=Sinhagad+Fort+Pune",
    events: [
      ["Ancient period", "The fort has origins extending back many centuries."],
      ["1670", "Tanaji Malusare and Maratha forces recaptured the fort."],
      ["Today", "Sinhagad is both a heritage destination and a popular trekking location."]
    ],
    credit: "Past image: India City Trip. Present image: Expedia."
  },

  redfort: {
    name: "Red Fort",
    category: "NATIONAL HERITAGE • DELHI",
    location: "Old Delhi, Delhi",
    area: "Old Delhi",
    type: "Mughal Fort / UNESCO Heritage",
    year: "1639",
    old: "https://image.invaluable.com/housePhotos/swanngalleries/40/801640/H0132-L424209063_original.JPG",
    now: "https://wanderon-images.gumlet.io/blogs/new/2024/07/red-fort.jpg",
    story: "The Red Fort was commissioned by Mughal emperor Shah Jahan in the 17th century. Its red sandstone walls, grand gateways and palace complex make it one of India's most recognisable heritage monuments.",
    map: "https://www.google.com/maps/search/?api=1&query=Red+Fort+Delhi",
    events: [
      ["1639", "Construction of the Red Fort began under Shah Jahan."],
      ["1648", "The fort complex was completed and became the Mughal imperial residence in Delhi."],
      ["Today", "The Red Fort is a UNESCO World Heritage Site and major national landmark."]
    ],
    credit: "Past image: Samuel Bourne photograph, 1860s, Swann Galleries. Present image: WanderOn."
  }
};


// CREATE PLACE CARDS

const cards = document.getElementById("cards");

for (const [id, p] of Object.entries(places)) {
  const c = document.createElement("div");

  c.className = "card";

  c.innerHTML = `
    <img
      src="${p.now}"
      data-fallback="images/${id}-now.svg"
      alt="${p.name}"
      onerror="this.onerror=null;this.src=this.dataset.fallback;"
    >
    <div class="card-overlay">
      <p class="eyebrow">${p.category}</p>
      <h3>${p.name}</h3>
      <p>${p.location}</p>
      <span class="card-cta">OPEN STORY →</span>
    </div>
  `;

  c.onclick = () => {
    location.hash = id;
    load(id);
    document.getElementById("details").scrollIntoView({
      behavior: "smooth"
    });
  };

  cards.appendChild(c);
}


// PAST AND PRESENT SLIDER

const slider = document.getElementById("slider");

function update() {
  const v = slider.value;

  document.getElementById("pastWrap").style.width = v + "%";
  document.getElementById("line").style.left = v + "%";
  document.getElementById("handle").style.left = v + "%";
}

slider.addEventListener("input", update);


// IMAGE LOADING AND FALLBACK

function setImage(el, src, fallback) {
  el.onerror = () => {
    el.onerror = null;
    el.src = fallback;
  };

  el.src = src;
}


// LOAD PLACE DETAILS

function load(id) {
  const p = places[id] || places.shaniwarwada;

  document.getElementById("category").textContent = p.category;
  document.getElementById("name").textContent = p.name;
  document.getElementById("location").textContent = "📍 " + p.location;

  setImage(
    document.getElementById("past"),
    p.old,
    `images/${id}-old.svg`
  );

  setImage(
    document.getElementById("present"),
    p.now,
    `images/${id}-now.svg`
  );

  document.getElementById("storyTitle").textContent =
    "The Story of " + p.name;

  document.getElementById("story").textContent = p.story;
  document.getElementById("year").textContent = p.year;
  document.getElementById("type").textContent = p.type;
  document.getElementById("area").textContent = p.area;
  document.getElementById("mapName").textContent = p.name;
  document.getElementById("map").href = p.map;

  document.getElementById("events").innerHTML =
    p.events.map(e => `
      <div class="event">
        <div class="date">${e[0]}</div>
        <p>${e[1]}</p>
      </div>
    `).join("");

  // Credit element is optional in index.html
  const creditElement = document.getElementById("credit");

  if (creditElement) {
    creditElement.textContent = p.credit;
  }

  slider.value = 50;
  update();
}


// OPEN DEFAULT PLACE OR QR PLACE

load(location.hash.slice(1) || "shaniwarwada");

window.addEventListener("hashchange", () => {
  load(location.hash.slice(1));
});


// QR SCANNER FEATURE

const scanButton = document.getElementById("start-scan");
const closeButton = document.getElementById("close-scan");
const scannerBox = document.getElementById("scanner-box");
const scannerStatus = document.getElementById("scanner-status");

let qrScanner = null;


// START SCANNING

if (scanButton && scannerBox && scannerStatus) {

  scanButton.addEventListener("click", async function () {

    if (typeof Html5Qrcode === "undefined") {
      scannerStatus.textContent =
        "QR scanner library not loaded. Check your HTML script tag.";
      return;
    }

    scannerBox.style.display = "block";
    scannerStatus.textContent =
      "Allow camera permission to scan.";

    try {
      qrScanner = new Html5Qrcode("qr-reader");

      await qrScanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },

        async function (decodedText) {

          scannerStatus.textContent = "QR code detected!";

          await qrScanner.stop();
          qrScanner.clear();
          qrScanner = null;

          try {
            const destination = new URL(
              decodedText,
              window.location.href
            );

            // Only accept links to this website and project page
            if (
              destination.origin !== window.location.origin ||
              destination.pathname !== window.location.pathname
            ) {
              scannerStatus.textContent =
                "This QR code is not for Pune Through Time.";
              return;
            }

            window.location.href = destination.href;

          } catch (error) {
            scannerStatus.textContent = "Invalid QR code.";
          }
        }
      );

      scannerStatus.textContent =
        "Camera is ready. Scan a QR code.";

    } catch (error) {
      scannerStatus.textContent =
        "Camera could not start. Allow camera permission and use HTTPS in Chrome.";
    }
  });
}


// CLOSE SCANNER

if (closeButton && scannerBox) {

  closeButton.addEventListener("click", async function () {

    if (qrScanner) {
      try {
        await qrScanner.stop();
        qrScanner.clear();

      } catch (error) {
        console.log(error);
      }

      qrScanner = null;
    }

    scannerBox.style.display = "none";
  });
}
// GENERATE QR CODES FOR ALL PLACES

const qrList = document.getElementById("qr-list");

if (qrList && typeof QRCode !== "undefined") {

  for (const [id, place] of Object.entries(places)) {

    const card = document.createElement("div");
    card.className = "qr-card";

    const title = document.createElement("h3");
    title.textContent = place.name;

    const qrBox = document.createElement("div");
    qrBox.className = "qr-image";

    const downloadButton = document.createElement("button");
    downloadButton.className = "button";
    downloadButton.textContent = "DOWNLOAD QR";

    card.appendChild(title);
    card.appendChild(qrBox);
    card.appendChild(downloadButton);

    qrList.appendChild(card);

    // Create the correct website link
    const placeURL =
      window.location.origin +
      window.location.pathname +
      "#" + id;

    // Generate QR code
    new QRCode(qrBox, {
      text: placeURL,
      width: 200,
      height: 200,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

    // Download QR code
    downloadButton.addEventListener("click", function () {

      const canvas = qrBox.querySelector("canvas");
      const img = qrBox.querySelector("img");

      let imageURL = "";

      if (canvas) {
        imageURL = canvas.toDataURL("image/png");
      } else if (img) {
        imageURL = img.src;
      }

      if (!imageURL) {
        alert("QR code is still loading. Try again.");
        return;
      }

      const link = document.createElement("a");

      link.href = imageURL;
      link.download = id + "-QR-Code.png";

      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }
}
