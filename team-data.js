/* ==========================================================================
   Clover Project — Team Members Roster (Admin-friendly data file)
   ==========================================================================
   HOW TO ADD, EDIT, OR REMOVE A MEMBER (takes ~15 seconds):
   - You can edit this file locally OR directly on GitHub in your browser
     (open site/team-data.js -> click the pencil icon -> Commit changes).
   - Drop member photos into ./assets/team/ (e.g. nikolaos.jpg) and set `photo`.
     Leave `photo: ""` to show clean initials until a real photo is ready.
   - Leave any social link empty ("") to hide that icon automatically.
   - Only add people who have consented to be listed publicly.
   ========================================================================== */

window.CLOVER_TEAM = [
  {
    name: {
      en: "Nikolaos Vatopoulos",
      el: "Νικόλαος Βατόπουλος"
    },
    role: {
      en: "Founder & Lead · 3rd\u2011year ECE student",
      el: "Ιδρυτής & Υπεύθυνος Ομάδας · Φοιτητής 3ου έτους ΤΗΜΜΥ"
    },
    initials: "NV",
    photo: "", // Example when ready: "./assets/team/nikolaos.jpg"
    photoPosition: "50% 25%", // Adjust framing: "horizontal% vertical%" (e.g. "50% 20%" shows higher up)
    photoZoom: 1, // Adjust zoom: 1 = normal, 1.15 = 15% closer
    projects: [], // Optional: e.g. [{ en: "Park Bioacoustics", el: "Βιοακουστική Πάρκου" }]
    links: {
      linkedin: "https://www.linkedin.com/in/nikolaos-vatopoulos-252315382/",
      email: "mailto:nvatopoulos@uth.gr",
      github: "https://github.com/NikosVat",
      instagram: "https://www.instagram.com/_.vatopoulos._"
    }
  }

  /* ---- COPY-PASTE TEMPLATE FOR NEW MEMBERS (uncomment & fill in) ----
  ,{
    name: {
      en: "Full Name",
      el: "Ονοματεπώνυμο"
    },
    role: {
      en: "Role · Dept. of ECE",
      el: "Ρόλος · ΤΗΜΜΥ"
    },
    initials: "FN",
    photo: "", // "./assets/team/member-name.jpg"
    photoPosition: "50% 25%", // "left/right% top/bottom%" to center the face
    photoZoom: 1,             // 1 = default, 1.1 - 1.3 = zoom in slightly
    projects: [],             // Optional: [{ en: "Project Name", el: "Όνομα Έργου" }]
    links: {
      linkedin: "",
      email: "",
      github: "",
      instagram: ""
    }
  }
  */
];
