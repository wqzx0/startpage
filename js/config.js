// Edit this file, save it, and reload the page.
const startPage = {
  name: "YOUR NAME",
  profileLink: "", // Optional full URL, e.g. "https://github.com/your-name"
  avatar: "logo/avatar.svg", // Local image path relative to the project root
  clockFormat: "24", // "12" or "24"
  background: {
    color: "#141414",
    image: "", // Optional local image, e.g. "wallpaper.jpg"
    grid: true
  },

  // Add or remove groups and links here. Each link is [label, URL, optional icon].
  // Icon names match the SVG symbols in index.html without the "icon-" prefix.
  bookmarks: {
    Development: {
      icon: "code-xml",
      links: [
        ["GitHub", "https://github.com/", "github"],
        ["Stack Overflow", "https://stackoverflow.com/", "layers"],
        ["MDN", "https://developer.mozilla.org/", "book-open"],
        ["Vercel", "https://vercel.com/", "triangle"]
      ]
    },
    Cybersecurity: {
      icon: "shield-check",
      links: [
        ["TryHackMe", "https://tryhackme.com/", "flag"],
        ["Hack The Box", "https://www.hackthebox.com/", "box"],
        ["VirusTotal", "https://www.virustotal.com/", "scan-line"],
        ["CyberChef", "https://gchq.github.io/CyberChef/", "flask-conical"]
      ]
    },
    Social: {
      icon: "messages-square",
      links: [
        ["Discord", "https://discord.com/app", "message-circle"],
        ["Reddit", "https://www.reddit.com/", "bot"],
        ["X", "https://x.com/", "x"],
        ["YouTube", "https://www.youtube.com/", "youtube"]
      ]
    },
    Utilities: {
      icon: "layers",
      links: [
        ["Gmail", "https://mail.google.com/", "mail"],
        ["Google Drive", "https://drive.google.com/", "hard-drive"],
        ["ChatGPT", "https://chatgpt.com/", "sparkles"],
        ["Translate", "https://translate.google.com/", "languages"]
      ]
    }
  }
};
