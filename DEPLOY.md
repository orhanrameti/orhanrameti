# Si ta shtosh projektin në GitHub dhe ta deploy-osh në Vercel

## Para fillimit: Konfiguro Git (vetëm një herë)

Nëse nuk e ke bërë kurrë, hap Terminal/PowerShell dhe ekzekuto (me emrin dhe email-in tënd):

```powershell
git config --global user.email "orhanrameti1@gmail.com"
git config --global user.name "Orhan Rameti"
```

---

## Pjesa 1: Push në GitHub

### 1. Krijo një repository të re në GitHub
- Shko te [github.com](https://github.com) dhe bëhu login
- Kliko **"+"** (këndi i sipërm djathtas) → **"New repository"**
- **Repository name:** `orhan-portfolio` (ose një emër tjetër)
- Lëre **Public**
- **Mos** shto README, .gitignore ose license (i ke tashmë lokalisht)
- Kliko **"Create repository"**

### 2. Bëj commit (nëse nuk e ke bërë) dhe lidh me GitHub
Hap **Terminal** (ose PowerShell) në dosjen e projektit:

```powershell
cd "c:\Users\Orhan\Desktop\Orhan Portfolio"

git add .
git commit -m "Initial commit - Portfolio website"

git branch -M main
git remote add origin https://github.com/TI_USERNAME/orhan-portfolio.git

git push -u origin main
```

*(Projekti tashmë është inicializuar me `git init`; nëse ke bërë commit më parë, përdor vetëm 3 rreshtat e fundit.)*

**Zëvendëso** `TI_USERNAME` me emrin tënd të përdoruesit në GitHub (p.sh. nëse username është `orhanrameti`, URL bëhet `https://github.com/orhanrameti/orhan-portfolio.git`).

Nëse GitHub kërkon **autentifikim**:
- Për HTTPS: përdor **Personal Access Token** në vend të fjalëkalimit  
  ([Krijimi i token-it këtu](https://github.com/settings/tokens) → Generate new token, zgjidh `repo`)
- Ose përdor **GitHub Desktop** për ta bërë push me interface vizual

---

## Pjesa 2: Deploy në Vercel

### 1. Hap llogari në Vercel
- Shko te [vercel.com](https://vercel.com)
- Kliko **"Sign Up"** dhe regjistrohu me **GitHub** (është më e lehtë)

### 2. Import projekti nga GitHub
- Pas login, kliko **"Add New..."** → **"Project"**
- Zgjidh **"Import Git Repository"**
- Zgjidh repository-in **orhan-portfolio** (ose emrin që ke dhënë)
- Kliko **"Import"**

### 3. Konfigurimi
- **Framework Preset:** zgjidh **"Other"** ose **"Vite"** nuk nevojitet – projekti është HTML/CSS/JS i thjeshtë
- **Root Directory:** lëre bosh (`.`)
- **Build Command:** lëre bosh ose hiqe
- **Output Directory:** lëre bosh (Vercel e shërben faqen statike automatikisht)
- Kliko **"Deploy"**

### 4. Gati
- Pas 1–2 minutash, Vercel të jep një **URL** (p.sh. `orhan-portfolio.vercel.app`)
- Çdo herë që bën **push** në `main` në GitHub, Vercel e deploy-on automatikisht versionin e ri

---

## Komanda të shpejta (përmbledhje)

```powershell
# Në dosjen e projektit
git add .
git commit -m "Mesazhi yt"
git push origin main
```

Pas push në GitHub, Vercel e nis deploy-in vetë.
