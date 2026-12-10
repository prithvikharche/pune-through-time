// ==========================================
// PUNE THROUGH TIME
// COMPLETE INTERACTIVE JAVASCRIPT
// ==========================================


// ==========================================
// 1. HISTORICAL PLACES
// ==========================================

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
    marathi: "सावित्रीबाई फुले पुणे विद्यापीठाची स्थापना १९४९ मध्ये झाली. गणेशखिंड येथील या ऐतिहासिक परिसरातील मुख्य इमारत पूर्वी बॉम्बे प्रेसिडेन्सीचे सरकारी निवासस्थान होती.",
    map: "https://www.google.com/maps/search/?api=1&query=Savitribai+Phule+Pune+University",
    events: [
      ["1860s", "The historic Main Building was constructed at Ganeshkhind."],
      ["1949", "University of Poona was established on 10 February."],
      ["2014", "The university was renamed Savitribai Phule Pune University."]
    ],
    hidden: [
      ["The Old Residence", "The historic Main Building was originally a Government House."],
      ["A New Beginning", "The University of Poona was established in 1949."],
      ["A New Identity", "The university received its present name in 2014."]
    ],
    credit: "Past image: Local university-old image. Present image: Indian Express."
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
    marathi: "शनिवारवाडा हा पेशव्यांचा प्रमुख निवासस्थान आणि मराठा काळातील महत्त्वाचे राजकीय केंद्र होता. आजही त्याचे प्रवेशद्वार आणि तटबंदी पुण्याच्या इतिहासाची साक्ष देतात.",
    map: "https://www.google.com/maps/search/?api=1&query=Shaniwar+Wada+Pune",
    events: [
      ["1732", "Shaniwar Wada was completed as the Peshwa residence."],
      ["18th century", "The complex became a major political and administrative centre."],
      ["Today", "The surviving fortification is a major heritage attraction."]
    ],
    hidden: [
      ["A Peshwa Residence", "It became the principal residence of the Peshwas."],
      ["A Political Centre", "Important political and administrative decisions were connected with this complex."],
      ["The Gateway", "The surviving main gateway is one of its most recognisable features."]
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
    marathi: "दगडूशेठ हलवाई गणपती मंदिर हे पुण्यातील प्रसिद्ध सांस्कृतिक स्थळ आहे. या मंदिराची परंपरा पुण्याच्या सार्वजनिक गणेशोत्सवाशी जवळून जोडली गेली आहे.",
    map: "https://www.google.com/maps/search/?api=1&query=Dagdusheth+Halwai+Ganpati+Temple+Pune",
    events: [
      ["1893", "The Dagdusheth Halwai Ganpati tradition was established."],
      ["20th century", "The shrine became increasingly prominent in Pune's public Ganesh festival culture."],
      ["Today", "It remains one of Pune's best-known Ganpati landmarks."]
    ],
    hidden: [
      ["A Cultural Symbol", "The temple is closely associated with Pune's Ganesh festival traditions."],
      ["A Famous Landmark", "It attracts devotees and visitors from many places."],
      ["A Living Tradition", "Its celebrations remain an important part of Pune's cultural identity."]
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
    marathi: "आगाखान पॅलेसची निर्मिती १८९२ मध्ये झाली. भारताच्या स्वातंत्र्यलढ्यात या वास्तूला महत्त्वाचे स्थान आहे. १९४२ च्या चले जाव आंदोलनादरम्यान महात्मा गांधी, कस्तुरबा गांधी आणि महादेव देसाई यांना येथे नजरकैदेत ठेवण्यात आले होते.",
    map: "https://www.google.com/maps/search/?api=1&query=Aga+Khan+Palace+Pune",
    events: [
      ["1892", "Aga Khan Palace was constructed."],
      ["1942", "Gandhi, Kasturba Gandhi and Mahadev Desai were detained at the palace."],
      ["Today", "The palace is an important heritage and memorial site."]
    ],
    hidden: [
      ["Freedom Movement", "The palace is closely connected with India's Quit India Movement."],
      ["Remembering Kasturba", "Kasturba Gandhi spent her final days at this palace."],
      ["A Memorial", "The site preserves memories of important figures in India's freedom struggle."]
    ],
    credit: "Past image: Fran Pritchett archive, AP wirephoto (1942). Present image: Agoda."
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
    marathi: "लाल महालाचा संबंध छत्रपती शिवाजी महाराजांच्या बालपणाशी आणि पुण्याच्या इतिहासाशी आहे. आजची वास्तू हे एक महत्त्वाचे सांस्कृतिक आणि ऐतिहासिक स्मारक आहे.",
    map: "https://www.google.com/maps/search/?api=1&query=Lal+Mahal+Pune",
    events: [
      ["17th century", "The original Lal Mahal was associated with Shivaji Maharaj's early life."],
      ["Later period", "The original structure did not survive in its historical form."],
      ["Today", "The present Lal Mahal remains a Pune heritage landmark."]
    ],
    hidden: [
      ["Childhood Memories", "Lal Mahal is associated with Shivaji Maharaj's early years."],
      ["Historic Pune", "The monument is located in the historic Kasba Peth area."],
      ["A Reconstructed Landmark", "The present structure represents an important part of Pune's heritage."]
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
    marathi: "सिंहगड हा पुण्याजवळील ऐतिहासिक डोंगरी किल्ला आहे. १६७० मध्ये तानाजी मालुसरे यांच्या नेतृत्वाखाली झालेल्या किल्ल्याच्या पुनर्विजयासाठी तो विशेष प्रसिद्ध आहे.",
    map: "https://www.google.com/maps/search/?api=1&query=Sinhagad+Fort+Pune",
    events: [
      ["Ancient period", "The fort has origins extending back many centuries."],
      ["1670", "Tanaji Malusare and Maratha forces recaptured the fort."],
      ["Today", "Sinhagad is both a heritage destination and a popular trekking location."]
    ],
    hidden: [
      ["A Historic Name", "The fort was earlier known as Kondhana."],
      ["A Famous Memory", "Tanaji Malusare is remembered for the 1670 campaign."],
      ["Beyond History", "The fort is also known for its landscape and views."]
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
    marathi: "लाल किल्ल्याची निर्मिती मुघल सम्राट शाहजहान यांच्या आदेशाने १७व्या शतकात झाली. लाल दगडांच्या भिंती आणि भव्य प्रवेशद्वारांमुळे हा भारतातील प्रसिद्ध ऐतिहासिक किल्ला आहे.",
    map: "https://www.google.com/maps/search/?api=1&query=Red+Fort+Delhi",
    events: [
      ["1639", "Construction of the Red Fort began under Shah Jahan."],
      ["1648", "The fort complex was completed and became the Mughal imperial residence in Delhi."],
      ["Today", "The Red Fort is a UNESCO World Heritage Site and major national landmark."]
    ],
    hidden: [
      ["Mughal Architecture", "The fort was commissioned by Emperor Shah Jahan."],
      ["Red Sandstone", "Its impressive walls are famous for their red sandstone appearance."],
      ["World Heritage", "The Red Fort was recognised as a UNESCO World Heritage Site in 2007."]
    ],
    credit: "Past image: Samuel Bourne photograph, 1860s, Swann Galleries. Present image: WanderOn."
  }
};


// ==========================================
// 2. COMMON ELEMENTS
// ==========================================

const get = id => document.getElementById(id);

const cards = get("cards");
const slider = get("slider");

let currentPlace = "shaniwarwada";
let currentScanner = null;
let scannerStarting = false;
let scanHandled = false;


// ==========================================
// 3. IMAGE LOADING WITH FALLBACK
// ==========================================

function setImage(element, source, fallback) {
  if (!element) return;

  element.onerror = function () {
    element.onerror = null;
    element.src = fallback;
  };

  element.src = source;
}


// ==========================================
// 4. CREATE PLACE CARDS
// ==========================================

Object.entries(places).forEach(([id, place]) => {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Explore " + place.name);

  const image = document.createElement("img");
  image.alt = place.name;
  setImage(image, place.now, `images/${id}-now.svg`);

  const overlay = document.createElement("div");
  overlay.className = "card-overlay";

  const category = document.createElement("p");
  category.className = "eyebrow";
  category.textContent = place.category;

  const title = document.createElement("h3");
  title.textContent = place.name;

  const locationText = document.createElement("p");
  locationText.textContent = place.location;

  const action = document.createElement("span");
  action.className = "card-cta";
  action.textContent = "OPEN STORY →";

  overlay.append(category, title, locationText, action);
  card.append(image, overlay);

  function openPlace() {
    if (location.hash === "#" + id) {
      load(id, true);
    } else {
      location.hash = id;
    }

    get("details").scrollIntoView({ behavior: "smooth" });
  }

  card.addEventListener("click", openPlace);

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPlace();
    }
  });

  cards.appendChild(card);
});


// ==========================================
// 5. PAST AND PRESENT SLIDER
// ==========================================

function updateSlider() {
  if (!slider) return;

  const value = slider.value;

  get("pastWrap").style.width = value + "%";
  get("line").style.left = value + "%";
  get("handle").style.left = value + "%";
}

if (slider) {
  slider.addEventListener("input", updateSlider);
}


// ==========================================
// 6. CINEMATIC TIME MACHINE
// ==========================================

function showTimeMachine(place) {
  const screen = get("time-machine");

  if (!screen) return;

  const title = get("time-machine-title");

  title.textContent = place.name + " • " + place.year;

  screen.classList.remove("active");

  // Restart animation
  void screen.offsetWidth;

  screen.classList.add("active");
}


// ==========================================
// 7. LOAD A HISTORICAL PLACE
// ==========================================

function load(id, animate = false) {
  const place = places[id] ? places[id] : places.shaniwarwada;

  if (animate && id !== currentPlace) {
    showTimeMachine(place);
  }

  currentPlace = places[id] ? id : "shaniwarwada";

  get("category").textContent = place.category;
  get("name").textContent = place.name;
  get("location").textContent = "📍 " + place.location;

  setImage(
    get("past"),
    place.old,
    `images/${currentPlace}-old.svg`
  );

  setImage(
    get("present"),
    place.now,
    `images/${currentPlace}-now.svg`
  );

  get("storyTitle").textContent = "The Story of " + place.name;
  get("story").textContent = place.story;
  get("year").textContent = place.year;
  get("type").textContent = place.type;
  get("area").textContent = place.area;
  get("mapName").textContent = place.name;
  get("map").href = place.map;
  get("credit").textContent = place.credit;

  get("time-caption-year").textContent = place.year;

  // Reset image slider
  slider.value = 50;
  updateSlider();

  // Update timeline
  get("events").innerHTML = place.events.map(event => `
    <div class="event">
      <div class="date">${event[0]}</div>
      <p>${event[1]}</p>
    </div>
  `).join("");

  // Update hidden stories
  get("hidden-story-list").innerHTML =
    place.hidden.map((fact, index) => `
      <article class="hidden-story-card">
        <div class="story-number">0${index + 1}</div>
        <h4>${fact[0]}</h4>
        <p>${fact[1]}</p>
      </article>
    `).join("");

  // Stop any audio from the previous place
  stopAudio();
}


// ==========================================
// 8. INITIAL PLACE AND QR LINKS
// ==========================================

const initialId = location.hash.slice(1);

load(places[initialId] ? initialId : "shaniwarwada");

window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);

  if (places[id]) {
    load(id, true);
  }
});


// ==========================================
// 9. AUDIO GUIDE - ENGLISH AND MARATHI
// ==========================================

function stopAudio() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  const status = get("audio-status");

  if (status) {
    status.textContent = "Audio stopped.";
  }
}

get("audio-play").addEventListener("click", function () {
  if (!("speechSynthesis" in window)) {
    get("audio-status").textContent =
      "Your browser does not support audio reading.";
    return;
  }

  window.speechSynthesis.cancel();

  const place = places[currentPlace];
  const language = get("audio-language").value;

  const speech = new SpeechSynthesisUtterance(
    language === "mr-IN" ? place.marathi : place.story
  );

  speech.lang = language;
  speech.rate = 0.85;
  speech.pitch = 1;

  speech.onstart = function () {
    get("audio-status").textContent = "Playing: " + place.name;
  };

  speech.onend = function () {
    get("audio-status").textContent = "Story completed.";
  };

  speech.onerror = function () {
    get("audio-status").textContent =
      "Audio could not play. Check your device's speech voice settings.";
  };

  window.speechSynthesis.speak(speech);
});

get("audio-stop").addEventListener("click", stopAudio);


// ==========================================
// 10. HERITAGE QUIZ
// ==========================================

const questions = [
  {
    question: "In which year was Shaniwar Wada completed?",
    options: ["1670", "1732", "1818", "1949"],
    answer: 1,
    explanation: "Shaniwar Wada was completed in 1732."
  },
  {
    question: "Which fort is associated with Tanaji Malusare?",
    options: ["Red Fort", "Sinhagad Fort", "Shaniwar Wada", "Aga Khan Palace"],
    answer: 1,
    explanation: "Sinhagad is remembered for the 1670 campaign led by Tanaji Malusare."
  },
  {
    question: "Aga Khan Palace was built in which year?",
    options: ["1732", "1942", "1892", "1639"],
    answer: 2,
    explanation: "Aga Khan Palace was constructed in 1892."
  },
  {
    question: "Which monument is associated with the early life of Shivaji Maharaj?",
    options: ["Lal Mahal", "Red Fort", "Aga Khan Palace", "University"],
    answer: 0,
    explanation: "Lal Mahal is strongly associated with Shivaji Maharaj's early life."
  },
  {
    question: "Who commissioned the Red Fort?",
    options: ["Akbar", "Shah Jahan", "Shivaji Maharaj", "Bajirao I"],
    answer: 1,
    explanation: "The Red Fort was commissioned by Mughal emperor Shah Jahan."
  },
  {
    question: "In which year was Savitribai Phule Pune University established?",
    options: ["1893", "1949", "1860", "2014"],
    answer: 1,
    explanation: "The University of Poona was established in 1949."
  },
  {
    question: "Dagdusheth Halwai Ganpati is famous for its connection with which festival?",
    options: ["Diwali", "Holi", "Ganesh festival", "Makar Sankranti"],
    answer: 2,
    explanation: "The temple is closely connected with Pune's Ganesh festival culture."
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizStarted = false;
let quizAnswered = false;

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizStarted = true;
  showQuestion();
}

function showQuestion() {
  const question = questions[quizIndex];

  quizAnswered = false;

  get("quiz-progress").textContent =
    "QUESTION " + (quizIndex + 1) + " / " + questions.length;

  get("quiz-score").textContent = "SCORE: " + quizScore;

  get("quiz-progress-bar").style.width =
    (quizIndex / questions.length * 100) + "%";

  get("quiz-question").textContent = question.question;

  get("quiz-feedback").textContent = "";

  get("quiz-options").innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "quiz-option";
    button.textContent = option;
    button.type = "button";

    button.addEventListener("click", () => {
      answerQuestion(index);
    });

    get("quiz-options").appendChild(button);
  });
get("quiz-next").textContent = "NEXT QUESTION";
  get("quiz-next").disabled = true;
}

function answerQuestion(selected) {
  if (quizAnswered) return;

  quizAnswered = true;

  const question = questions[quizIndex];
  const buttons = get("quiz-options").querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selected && selected !== question.answer) {
      button.classList.add("wrong");
    }
  });

  if (selected === question.answer) {
    quizScore++;

    get("quiz-feedback").textContent =
      "Correct! " + question.explanation;
  } else {
    get("quiz-feedback").textContent =
      "Not quite. " + question.explanation;
  }

  get("quiz-score").textContent = "SCORE: " + quizScore;

  get("quiz-next").disabled = false;
}

function finishQuiz() {
  get("quiz-progress").textContent = "CHALLENGE COMPLETED";

  get("quiz-progress-bar").style.width = "100%";

  get("quiz-question").textContent =
    "You scored " + quizScore + " out of " + questions.length + "!";

  get("quiz-options").innerHTML = "";

  get("quiz-feedback").textContent =
    quizScore === 7
      ? "Outstanding! You are a true Heritage Explorer."
      : quizScore >= 4
        ? "Great work! You know quite a bit about Indian heritage."
        : "Keep exploring! Every monument has a story worth discovering.";

  get("quiz-next").textContent = "PLAY AGAIN";
  get("quiz-next").disabled = false;
}

get("quiz-next").addEventListener("click", function () {
  if (!quizStarted) {
    startQuiz();
    return;
  }

  if (quizIndex < questions.length - 1) {
    if (!quizAnswered) return;

    quizIndex++;
    showQuestion();
  } else {
    finishQuiz();
    quizStarted = false;
  }
});


// ==========================================
// 11. QR SCANNER
// ==========================================

const scanButton = get("start-scan");
const closeButton = get("close-scan");
const scannerBox = get("scanner-box");
const scannerStatus = get("scanner-status");

async function stopScanner() {
  if (!currentScanner) return;

  const scanner = currentScanner;
  currentScanner = null;

  try {
    if (scanner.isScanning) {
      await scanner.stop();
    }

    scanner.clear();
  } catch (error) {
    console.log("Scanner stopped.", error);
  }
}

scanButton.addEventListener("click", async function () {
  if (scannerStarting || currentScanner) return;

  if (typeof Html5Qrcode === "undefined") {
    scannerBox.style.display = "block";

    scannerStatus.textContent =
      "Scanner library did not load. Check your internet connection.";

    return;
  }

  scannerStarting = true;
  scanHandled = false;

  scannerBox.style.display = "block";

  scannerStatus.textContent =
    "Starting camera. Please allow camera permission.";

  try {
    const scanner = new Html5Qrcode("qr-reader");

    currentScanner = scanner;

    await scanner.start(
      { facingMode: "environment" },
      {
        fps: 10,
        qrbox: { width: 220, height: 220 },
        aspectRatio: 1
      },

      async function (decodedText) {
        if (scanHandled) return;

        scanHandled = true;

        scannerStatus.textContent = "QR detected! Opening story...";

        await stopScanner();

        try {
          const destination = new URL(decodedText.trim());

          const sameWebsite =
            destination.origin === window.location.origin &&
            destination.pathname === window.location.pathname;

          const placeId = destination.hash.slice(1);

          if (!sameWebsite || !places[placeId]) {
            scannerStatus.textContent =
              "This QR code does not belong to one of our seven places.";

            scanHandled = false;
            return;
          }

          window.location.hash = placeId;

          get("details").scrollIntoView({
            behavior: "smooth"
          });

        } catch (error) {
          scannerStatus.textContent = "Invalid QR code. Please try again.";
          scanHandled = false;
        }
      }
    );

    scannerStatus.textContent =
      "Camera ready! Point it towards a Pune Through Time QR code.";

  } catch (error) {
    currentScanner = null;

    scannerStatus.textContent =
      "Camera could not start. Allow camera access and open the website using HTTPS in Chrome.";

    console.log("Camera error:", error);

  } finally {
    scannerStarting = false;
  }
});

closeButton.addEventListener("click", async function () {
  await stopScanner();

  scannerBox.style.display = "none";

  scannerStatus.textContent = "Scanner closed.";
  scanHandled = false;
});


// ==========================================
// 12. QR CODE GENERATOR
// ==========================================

const qrList = get("qr-list");

function generateQRCodes() {
  if (typeof QRCode === "undefined") {
    qrList.textContent =
      "QR generator could not load. Check your internet connection.";
    return;
  }

  Object.entries(places).forEach(([id, place]) => {
    const card = document.createElement("div");
    card.className = "qr-card";

    const title = document.createElement("h3");
    title.textContent = place.name;

    const qrBox = document.createElement("div");
    qrBox.className = "qr-image";

    const downloadButton = document.createElement("button");
    downloadButton.className = "button";
    downloadButton.type = "button";
    downloadButton.textContent = "DOWNLOAD QR";

    card.append(title, qrBox, downloadButton);
    qrList.appendChild(card);

    const placeURL =
      window.location.origin +
      window.location.pathname +
      "#" + id;

    new QRCode(qrBox, {
      text: placeURL,
      width: 200,
      height: 200,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

    downloadButton.addEventListener("click", function () {
      const canvas = qrBox.querySelector("canvas");
      const image = qrBox.querySelector("img");

      let imageURL = "";

      if (canvas) {
        imageURL = canvas.toDataURL("image/png");
      } else if (image) {
        imageURL = image.src;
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
  });
}

generateQRCodes();
// ==========================================
// 13. END OF PROJECT
// ==========================================

console.log("Pune Through Time loaded successfully.");
console.log("Available historical places:", Object.keys(places));
