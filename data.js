// All page content. Edited by editor.html -> apply_edits.py. Plain JSON inside.
window.PORTFOLIO = {
 "name": "Muhammad Sameh",
 "role": "Full-stack developer · Jeddah",
 "github": "mohasameh793-arch",
 "instagram": "moha.sameh793",
 "email": "moha.sameh793@gmail.com",
 "sections": [
  {
   "id": "hardware",
   "title": "Custom PCB designer",
   "sub": "Boards, keys and things you hold.",
   "items": [
    {
     "k": "calc",
     "big": true,
     "t": "ESP32 Calculator Board",
     "d": "A 4-layer board that replaces the inside of a Casio fx-82ES: ESP32-S3, colour screen, camera, microSD, IR and USB-C charging, all inside the original case.",
     "tags": [
      "KiCad 10",
      "Freerouting",
      "Python",
      "ESP32-S3"
     ],
     "status": "Designed",
     "live": true,
     "img": "img/calc.jpg"
    },
    {
     "k": "nfcpanel",
     "t": "RP2040 NFC Stick Panel",
     "d": "One PCBA panel that snaps apart into ten USB-C NFC sticks, each with its coil running around the edge, plus two copies of the calculator board.",
     "tags": [
      "KiCad",
      "JLCPCB",
      "RP2040",
      "NFC"
     ],
     "status": "Designed",
     "live": true,
     "big": false,
     "img": "img/nfcpanel.jpg"
    },
    {
     "k": "wheel",
     "t": "ESP32 Sim Racing Wheel",
     "d": "A 3D-printable steering wheel and three car-style pedals built around an ESP32-S3, with Hall-effect pedals and button paddles. Fits a 256 mm print bed.",
     "tags": [
      "OpenSCAD",
      "ESP32-S3",
      "3D print"
     ],
     "status": "CAD done",
     "live": true,
     "big": false,
     "img": "img/wheel.jpg"
    },
    {
     "k": "fido2",
     "t": "DIY FIDO2 Security Key",
     "d": "A cable-free USB-C security key: RP2040 and an NFC module in one printed stick, to sign in with a plug or a tap.",
     "tags": [
      "RP2040",
      "Pico FIDO",
      "OpenSCAD"
     ],
     "status": "Prototype",
     "live": false,
     "big": false,
     "img": "img/fido2.jpg"
    }
   ]
  },
  {
   "id": "apps",
   "title": "App creator",
   "sub": "Desktop, phone and web apps I use every day.",
   "items": [
    {
     "k": "nabra",
      "url": "https://nabra-site.vercel.app/",
      "urlLabel": "Visit the website",
     "big": true,
     "pos": "center",
     "t": "Nabra",
     "ar": "نبرة",
     "d": "Free, open-source voice typing and meeting notes for Windows that run 100% on your PC and understand Arabic dialects mixed with English. Released and auto-updating.",
     "tags": [
      "Rust",
      "Whisper",
      "Local AI",
      "Open source"
     ],
     "gh": "nabra",
     "status": "Released · v2.1",
     "live": true,
     "img": "img/nabra.jpg"
    },
    {
     "k": "sahra",
      "url": "https://mohasameh793-arch.github.io/sahra-party-games/",
      "urlLabel": "Play it in your browser",
     "pos": "center",
     "t": "Sahra Party Games",
     "ar": "سهرة",
     "d": "Arabic party games for friends. The host opens a room with a 4-digit code, and each phone shows only its own secret. Saudi and Egyptian game packs.",
     "tags": [
      "Web app",
      "Node",
      "WebSockets"
     ],
     "gh": "sahra-party-games",
     "status": "Playable",
     "live": true,
     "big": false,
     "img": "img/sahra.jpg"
    },
    {
     "k": "motionparty",
     "t": "Motion Party",
     "d": "A living-room game: the TV shows a 3D arena, and each player's phone camera tracks their body as the controller.",
     "tags": [
      "React Three Fiber",
      "Pose tracking",
      "WebSockets"
     ],
     "gh": "motion-party",
     "status": "In development",
     "live": false,
     "big": false,
     "img": "img/motionparty.jpg"
    },
    {
     "k": "phonedeck",
     "t": "Phone Deck",
     "d": "Turns my iPhone into a Stream Deck for the PC. Drag an app onto a key, tap it on the phone and it opens on the PC instantly, over Tailscale.",
     "tags": [
      "SwiftUI",
      "Python",
      "Tailscale"
     ],
     "status": "Working",
     "live": true,
     "big": false,
     "img": "img/phonedeck.jpg"
    },
    {
     "k": "cubley",
      "url": "https://cubley.app/",
     "pos": "center",
     "t": "Cubley",
     "d": "A Minecraft building-guides website with accounts and an admin panel, plus an Android app shell.",
     "tags": [
      "Node",
      "SQLite",
      "Capacitor"
     ],
     "status": "Built",
     "live": true,
     "big": false,
     "img": "img/cubley.jpg"
    },
    {
     "k": "fitforge",
     "t": "FitForge",
     "d": "A fitness app with workout plans, made as a web app and an Android APK.",
     "tags": [
      "HTML",
      "Android"
     ],
     "gh": "fitness-app",
     "status": "Built",
     "live": true,
     "big": false,
     "img": "img/fitforge.jpg"
    }
   ]
  },
  {
   "id": "systems",
   "title": "Systems & agents",
   "sub": "Operating systems, servers and AI that runs on its own.",
   "items": [
    {
     "k": "kuroos",
     "t": "KuroOS",
     "d": "A Hyprland gaming distro with five full desktop rices you switch with one command. The cat logo is mine too.",
     "tags": [
      "CachyOS",
      "Hyprland",
      "archiso"
     ],
     "status": "Building",
     "live": false,
     "big": false,
     "img": "img/kuroos.jpg"
    },
    {
     "k": "hackintosh",
     "ic": "apple",
     "t": "macOS on a Dell Laptop",
     "d": "macOS Sonoma running natively on a Dell Latitude 2-in-1, with graphics, Wi-Fi, audio and touchpad working.",
     "tags": [
      "OpenCore",
      "Hackintosh"
     ],
     "status": "Done",
     "live": true,
     "big": false
    }
   ]
  },
  {
   "id": "web",
   "title": "Website designer",
   "sub": "Sites that play and teach in the browser.",
   "items": [
    {
     "k": "mlgame",
     "t": "Machine Learning, the Game",
     "d": "My computer project: a retro pixel platformer that explains machine learning, starring a pixel version of me in my own cloned voice, on a one-page site with a PRESS START button.",
     "tags": ["Motion graphics", "Pixel art", "Voice clone", "GitHub Pages"],
     "gh": "machine-learning-computer-project",
     "url": "https://mohasameh793-arch.github.io/machine-learning-computer-project/",
     "urlLabel": "Play it in your browser",
     "status": "Live",
     "live": true,
     "img": "img/mlgame.jpg"
    },
    {
     "k": "khuluq",
     "t": "Khuluq al-Muslim",
     "ar": "خُلُق المسلم",
     "d": "A cartoon about good manners made for my little sister, starring her as a cartoon in her own cloned voice, with a website to watch it.",
     "tags": ["Motion graphics", "Arabic", "Voice clone", "GitHub Pages"],
     "gh": "khuluq-almuslim",
     "url": "https://mohasameh793-arch.github.io/khuluq-almuslim/",
     "urlLabel": "Watch it in your browser",
     "status": "Live",
     "live": true,
     "img": "img/khuluq.jpg"
    }
   ]
  }
 ]
};
