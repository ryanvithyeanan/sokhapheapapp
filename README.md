# សុខភាព · Sokhapheap
### *"Deliver Wellness, Deliver Dignity."*

> **An AI-powered health literacy tool for Khmer-speaking Limited English Proficiency (LEP) communities.**

---

## 🌸 What is Sokhapheap?

Sokhapheap (សុខភាព) — meaning "health" in Khmer — is a mobile-first web application that helps Khmer-speaking elders and LEP patients understand their medical documents in their own language.

The app uses **Sreymom**, a culturally responsive AI assistant, to explain prescriptions, lab results, and hospital letters in a warm, conversational Khmer tone — the way a grandchild would explain something to their grandparent.

---

## 💙 The Origin Story

This project was born at the kitchen table.

My mother received a letter from MHealth Fairview. She couldn't understand it. As a professional medical interpreter myself, I knew this wasn't just her problem — it's a daily reality for thousands of Khmer-speaking families across Minnesota and beyond.

Sokhapheap exists to close that gap.

**Founder:** Ryan Visith — Professional Medical Interpreter, AMN Healthcare

---

## 🩺 The Problem: The "Kitchen Table Gap"

Existing medical interpretation services are hospital-based and clinical. Outside those walls, LEP patients struggle silently with:

- Prescription bottles and dosage instructions
- Lab result letters they cannot read
- Hospital discharge papers
- Appointment reminders and insurance documents

This leads to **medication errors, missed follow-ups, avoidable ER visits**, and high anxiety for both patients and their family caregivers.

---

## ✨ The Solution: Sreymom

Sreymom uses **Vision AI** to read a photo of any medical document and returns a plain-language Khmer explanation in 3–5 bullet points — spoken aloud in a warm, human-like voice.

**Key design principles:**
- 🗣️ **"Grandchild-to-Grandparent" tone** — respectful Khmer honorifics, never robotic
- 👁️ **Vision AI** — snap a photo or upload an image, no typing required
- 🔊 **Voice output** — Sreymom reads the explanation aloud
- ⚡ **Streaming response** — words appear in real time, no long wait
- 🔒 **Privacy-first** — images are never stored; processed and discarded immediately
- ⚠️ **Health literacy only** — explains content, never diagnoses or advises medically

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5 / CSS3 / Vanilla JavaScript |
| Font | Kantumruy Pro (Khmer script) |
| AI Model | Claude (Anthropic) via API |
| Voice | Web Speech API (`km-KH`) |
| Backend | Vercel Edge Function (serverless) |
| Hosting | Vercel (free tier) |
| Streaming | Server-Sent Events (SSE) |

---

## 📁 Project Structure

```
sokhapheap/
├── index.html          # Main app — Khmer UI, camera/upload, Sreymom chat
├── vercel.json         # Vercel routing config
├── api/
│   └── sreymom.js      # Serverless backend — secure API proxy, streaming
└── README.md           # This file
```

---

## 🚀 Deployment Guide

### Prerequisites
- [Vercel account](https://vercel.com) (free)
- [GitHub account](https://github.com) (free)
- [Anthropic API key](https://console.anthropic.com) (free credits available)

### Steps

**1. Fork or clone this repository**
```bash
git clone https://github.com/YOUR_USERNAME/sokhapheap.git
cd sokhapheap
```

**2. Push to your GitHub**
```bash
git add .
git commit -m "Initial Sokhapheap deployment"
git push origin main
```

**3. Deploy on Vercel**
- Go to [vercel.com](https://vercel.com) → New Project
- Import your GitHub repository
- Before deploying, add this **Environment Variable**:

| Key | Value |
|---|---|
| `ANTHROPIC_API_KEY` | your key from console.anthropic.com |

- Click **Deploy**
- Your app will be live at `sokhapheap.vercel.app` ✅

---

## 🔒 Security & Privacy

- The Anthropic API key is stored as a **Vercel environment variable** — it never appears in the browser or frontend code
- Uploaded images are converted to base64, sent to the API, and **immediately discarded** — nothing is stored
- No user accounts, no personal data collection in this prototype phase
- All API calls are routed through a serverless backend proxy (`/api/sreymom`)

---

## 📋 How It Works

```
User snaps/uploads medical document
        ↓
Frontend converts image to base64
        ↓
Sends to /api/sreymom (Vercel Edge Function)
        ↓
Backend calls Anthropic Claude with Sreymom's system prompt
        ↓
Response streams back token-by-token (real time)
        ↓
User taps "ស្ដាប់ស្រីមុំអាន" → Sreymom speaks the explanation
```

---

## 🗺️ Roadmap

| Phase | Timeline | Goal |
|---|---|---|
| **Phase 1 · Capstone Pilot** | Now | Prototype + community user testing (5–10 families) |
| **Phase 2 · B2B Scale** | Year 1 | Partner with MN health systems or interpreter agencies |
| **Phase 3 · Language Pivot** | Year 2 | Expand to Hmong, Somali, Spanish |
| **Phase 4 · EHR Integration** | Year 3–5 | Integrate with Epic EHR; QR code on discharge papers |

---

## 📚 Academic Context

This prototype is being developed as a **capstone project** for the M.Ed. in Educational Technology & Instructional Design (ETID) at Western Governors University.

**Research framing:**
> *Sokhapheap is an AI-assisted health literacy intervention designed to support Khmer-speaking Limited English Proficiency adults in comprehending medical documents through culturally responsive, conversational language.*

**Instructional Design Framework:** ADDIE  
**Target Learner Population:** Khmer-speaking LEP adults, 50+, Minnesota  
**Evaluation Method:** Pre/post comprehension assessment with pilot user group

---

## ⚠️ Disclaimer

Sokhapheap is a **health literacy and education tool only**. It does not provide medical advice, diagnosis, or treatment recommendations. All users are encouraged to consult their healthcare provider for medical decisions.

---

## 📬 Contact

**Ryan Visith** — Founder & Architect  
Professional Medical Interpreter | AMN Healthcare  
Operations & Communications | M.Ed. Candidate, WGU

---

*© 2026 Ryan Visith · Sokhapheap (សុខភាព)*  
*Built with 💙 for the Khmer community.*
