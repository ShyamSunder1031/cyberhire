# 🛡️ CyberHire — Cybersecurity Job Board

> A curated, open-source job board for cybersecurity roles — SOC Analysts, VAPT Engineers, Pentesters, Security Engineers, and more. Updated daily.

![CyberHire Preview](https://img.shields.io/badge/Status-Live-00ff9d?style=flat-square&logo=github)
![Jobs](https://img.shields.io/badge/Jobs-Updated%20Daily-00c8ff?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🔍 What is CyberHire?

CyberHire is an open-source cybersecurity job board inspired by [Simplify Jobs](https://simplify.jobs). It aggregates entry-level and experienced cybersecurity job postings from LinkedIn, Naukri, and company career pages — all in one place with a clean, fast, no-BS interface.

**Built for:** Freshers, students, and professionals hunting for security roles in India and globally.

---

## ✨ Features

- 🔎 **Live Search** — Filter by role, company, location, or skill
- 📂 **Category Filters** — SOC Analyst, VAPT/Pentest, Security Engineer, Cloud Security, GRC/Compliance
- 📅 **Sort by Date or Company**
- 🌐 **Remote Job Badge**
- 📱 **Fully Responsive**
- ⚡ **No frameworks, no build tools** — pure HTML/CSS/JS, works offline

---

## 🚀 Live Demo

👉 [cyberhire.github.io](https://yourusername.github.io/cybersec-jobboard) *(update after deployment)*

---

## 📁 Project Structure

```
cybersec-jobboard/
├── index.html                  # Main HTML
├── src/
│   ├── components/
│   │   └── app.js              # Search, filter, render logic
│   ├── data/
│   │   └── jobs.js             # Job listings data (edit this to add jobs)
│   └── styles/
│       └── main.css            # All styles — dark cyberpunk theme
├── README.md
└── LICENSE
```

---

## 🛠️ How to Run Locally

No setup needed. Just clone and open:

```bash
git clone https://github.com/yourusername/cybersec-jobboard.git
cd cybersec-jobboard
# Open index.html in your browser
```

Or use VS Code Live Server for hot reload.

---

## ➕ How to Add a Job Listing

1. Fork this repository
2. Open `src/data/jobs.js`
3. Add a new job object at the **top** of the `JOBS` array (newest first):

```js
{
  id: 13,                          // Next sequential ID
  title: "SOC Analyst L2",
  company: "YourCompany",
  location: "Chennai, India",
  type: "Full-time",               // "Full-time" | "Part-time" | "Internship" | "Contract"
  experience: "1–3 years",
  category: "soc",                 // "soc" | "vapt" | "engineer" | "cloud" | "grc"
  tags: ["SIEM", "Splunk", "Incident Response"],
  posted: "2025-06-11",            // YYYY-MM-DD format
  applyUrl: "https://company.com/careers",
  logo: "🏢",                      // Emoji or leave as ""
  description: "Brief job description here.",
  remote: false,                   // true | false
  salary: "₹6–10 LPA"             // or "Not disclosed"
}
```

4. Submit a Pull Request

---

## 📋 Job Categories

| Category Key | Label |
|---|---|
| `soc` | SOC Analyst / Threat Intel |
| `vapt` | VAPT / Penetration Testing |
| `engineer` | Security Engineer / AppSec |
| `cloud` | Cloud Security |
| `grc` | GRC / Compliance |

---

## 🗺️ Roadmap

- [ ] GitHub Actions to auto-fetch jobs daily from LinkedIn RSS
- [ ] Job detail modal (without page reload)
- [ ] Email alert subscription for new jobs
- [ ] Filter by location / remote only
- [ ] Dark/light mode toggle
- [ ] Salary range filter

---

## 🧑‍💻 Built By

**Shyam Sunder E V**  
B.E. CSE (Cyber Security) — Paavai College of Engineering, 2026  
[GitHub](https://github.com/yourusername) · [LinkedIn](https://linkedin.com/in/yourusername)

---

## 📄 License

MIT — Free to use, fork, and build on.
