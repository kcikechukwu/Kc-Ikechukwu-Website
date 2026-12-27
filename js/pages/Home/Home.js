import { Header, setupHeader } from "../../components/Navbar/Navbar.js";
import { SideNav } from "../../components/Navbar/Navbar.js";
import { Hero } from "../../components/Hero/Hero.js";
import { About } from "../../components/About/About.js";
import { serviceSection } from "../../components/Services/Services.js";
import { portfolioSection } from "../../components/Portfolio/Portfolio.js";
import { testimonialsSection } from "../../components/Testimonials/Testimonials.js";
import { contactSection } from "../../components/Contact/Contact.js";
import { ctaSection } from "../../components/CTA/CTA.js";
import { Footer } from "../../components/Footer/Footer.js";


export function Home() {
  return `
    ${Header({
      logo: "Kc Ikechukwu",
      page1: "About",
      page1Url: "#about",
      page2: "Services",
      page2Url: "#services",
      page3: "Projects",
      page3Url: "#projects",
      page4: "Testimonials",
      page4Url: "#testimonials",
    })}
   
    <main>

     ${SideNav({
       page1: "About",
      page1Url: "#about",
      page2: "Services",
      page2Url: "#services",
      page3: "Projects",
      page3Url: "#projects",
      page4: "Testimonials",
      page4Url: "#testimonials",
     })}

     ${Hero({
       Badge: {
         className: "badge",
         content: "KC IKECHUKWU - OFFICIAL WEBSITE",
       },
       className: "home-hero",
       eyebrow: "KC IKECHUKWU - OFFICIAL WEBSITE",
       heading: `Kc Ikechukwu <span style=" 

                  background: linear-gradient(120deg, var(--brand-color), rgb(255, 153, 0));
                  -webkit-background-clip: text;
                  -webkit-background-clip: text;
                   color: transparent;
                  -webkit-text-fill-color: transparent;
             ">Builds Full stack websites.</span>`,

       description:
         "Hi i'm Kc Ikechukwu, I build modern, full-stack websites for businesses, creators, and brands - frontend and backend - and i make gospel hip-hop.",
         
         info: "Born 21 May 2009 | Developer & Gospel Hip-Hop Artist from Enugu, Nigeria.",

         button: {
         url: "#projects",
         className: "btn-hero",
         content: `See My Work`,
       },

         button2: {
         url: "#contact",
         className: "btn-hero",
         content: `Contact Me`,
       },
       imgZoom: {
         className: "image-box",
         imageUrl: "./assets/images/hero/kc-ikechukwu.jpg",
         imageAlt: "Kc Ikechukwu - Web Developer and Gospel Hip-Hop Artist in Enugu, Nigeria",
       },
       stats1: {
         className: " homeStats",
         Heading: "30+",
         subHeading: "Projects",
       },

       stats2: {
         className: " homeStats",
         Heading: "100%",
         subHeading: "Original Content",
       },

       stats3: {
         className: " homeStats",
         Heading: "5yrs",
         subHeading: "Experience",
       },
     })}

     ${About()}

     ${serviceSection({
       Badge: {
         className: "badge",
         content: "WHAT I DO",
       },

       IconCard1: {
         svgPath: "M17.25 6.75L22.5 12l-5.25 5.25M6.75 6.75L1.5 12l5.25 5.25M14.25 4.5l-6 15",
         h1Text: "Web Development",
         pText: "i build fast, clean, and modern Full stack websites - frontend and backend. I use modern languages, tools, and frameworks.",
       },

       IconCard2: {
         svgPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 16.5V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v10.5A2.25 2.25 0 005.25 18.75z",
         h1Text: "Brand Websites",
         pText: "I help creators and artists own their name online - just like this website. A personal website that shows who you are, your works and your story.",
       },

       IconCard3: {
         svgPath: "M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z",
         h1Text: "Content Creation",
         pText: "I post and share what I learn about coding, AI, and building real projects. I break it down in a simple way so anyone can learn.",
       },

       IconCard4: {
         svgPath: "M12 3a9 9 0 00-9 9v5a2 2 0 002 2h2v-5H5a7 7 0 0114 0h-2v5h2a2 2 0 002-2v-5a9 9 0 00-9-9z M9 18a3 3 0 006 0",
         h1Text: "Gospel Hip-Hop Music",
         pText: "I am a gospel hip-hop artist. I write and record gospel hip-hop that talks about faith, real life, and growth. I am proud to use music to share the gospel.",
       },

       IconCard5: {
         svgPath: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18m8.25 0a3 3 0 01-3 3H12a3 3 0 01-3-3m8.25 0h-9",
         h1Text: "Learning In Public",
         pText: "I don't claim to know everything. I share what i am learning as i learn it - the wins, the mistakes, and how i fix them. If yu follow my journey, you will learn with me..",
       },

       IconCard6: {
         svgPath: "M12 21a9 9 0 100-18 9 9 0 000 18z M3.75 9h16.5M3.75 15h16.5M12 3a15.75 15.75 0 010 18M12 3a15.75 15.75 0 000 18",
         h1Text: "Collaborations",
         pText: "I am open to working with creators, developers, and artists from anywhere in the world who want to build something meaningful - a project, a song, or a brand.",
       },
     })}

     ${portfolioSection({
        ContentDescriptionCard1: {
          imageUrl: "./assets/images/portfolio/joyce-makeup-studio-by-kc-ikechukwu.png",
          imageAlt: "Joyce Make-Up Studio website project preview",
          h1Text: "Joyce Make-Up Studio",
          pText:
            "A business portfolio built for joyce Make-Up Studio to display their work, services and story. Designed to help clients see their makeup work and book them easily.",
          
          button: {
         url: "https://joycemakeupstudio.netlify.app",
         className: "btn-contentDescription",
         content: `View Live Project ↗`,
       } 
          },
        ContentDescriptionCard2: {
          imageUrl: "./assets/images/portfolio/learnix-elearning-by-kc-ikechukwu.png",
          imageAlt: "Learnix e-learning website project preview",
          h1Text: "Learnix",
          pText:
            "An e-Learning landing page for Learnix. it gives an overview of tutors, ratings, and contact information, so students can find the right tutor and get started.",
          button: {
         url: "https://learn1x.netlify.app",
         className: "btn-contentDescription",
         content: `View Live Project ↗`,
       }       
          },
        ContentDescriptionCard3: {
          imageUrl: "./assets/images/portfolio/shoemix-online-store-by-kc-ikechukwu.png",
          imageAlt: "Shoemix online store website project preview",
          h1Text: "Shoemix",
          pText:
            "An e-market landing page for shoemix that sells shoes. it shows shoes in stock, prices, contact details and location, so customers can shop and reach the store easily",
          button: {
         url: "https://shoemix.vercel.app",
         className: "btn-contentDescription",
         content: `View Live Project ↗`,
       } 
          },
        ContentDescriptionCard4: {
          imageUrl: "./assets/images/portfolio/mac-studio-portfolio-by-kc-ikechukwu.png",
          imageAlt: "Mac Studio media portfolio website project preview",
          h1Text: "Mac Studio",
          pText:
            "A portfolio for Mac studio, a media production company. Built to show clients their projects, about the team, and contact info - all in one place.",
          button: {
         url: "https://macstudios.netlify.app",
         className: "btn-contentDescription",
         content: `View Live Project ↗`,
       } 
          },
        ContentDescriptionCard5: {
          imageUrl: "./assets/images/portfolio/kc-ikechukwu-official-website.png",
          imageAlt: "Kc Ikechukwu official portfolio website preview",
          h1Text: "Kc Ikechukwu",
          pText:
            "My official personal website. Built to own my name on Google and bring everything together - my web projects, my content, and my gospel hip-hop - in one place.",
        button: {
         url: "https://kcikechukwu.netlify.app",
         className: "btn-contentDescription",
         content: `View Live Project ↗`,
       } 
          },
        
     })}

     <section class="faqSection" id="faqs">
       <div class="faqHeading">
         <h2>Frequently Asked Questions</h2>
         <p>Quick answers about Kc Ikechukwu, his work, and his background.</p>
       </div>
       <div class="faqItems">
         <details><summary>Who is Kc Ikechukwu?</summary><p>Kc Ikechukwu, whose full name is Kenechukwu Ikechukwu, was born on 21 May 2009 in Enugu, Nigeria. He is a web developer, content creator, and gospel hip-hop artist.</p></details>
         <details><summary>What does Kc mean in Kc Ikechukwu?</summary><p>Kc stands for Kenechukwu, which means Thank God in Igbo.</p></details>
         <details><summary>When was Kc Ikechukwu born?</summary><p>Kc Ikechukwu was born on 21 May 2009.</p></details>
         <details><summary>Who trained Kc Ikechukwu?</summary><p>Kc Ikechukwu was trained by Sir Truth Obichukwu Chinemerem, who is still his guide and role model.</p></details>
         <details><summary>What does Kc Ikechukwu do?</summary><p>Kc Ikechukwu builds modern full-stack websites for businesses and creators, shares what he learns about web development, and makes gospel hip-hop music.</p></details>
         <details><summary>Where is Kc Ikechukwu from?</summary><p>Kc Ikechukwu is from Enugu, Nigeria.</p></details>
       </div>
     </section>

     ${testimonialsSection({
         Testimonial1: {
           svgPath:
             "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z",
           h1Text: "Okoye Joyce",
           jobTitle: "Client - Business Portfolio",
           pText:
             "Kc built a clean portfolio for my makeup business. My clients can now see my work and reach me easily. He was easy to work with nd delivered what i asked for.",
         },
         Testimonial2: {
           svgPath:
             "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z",
           h1Text: "Maclarry Ikechukwu",
           jobTitle: "Media Production Portfolio",
           pText:
             "Kc created a proffesional portfolio for our media company. It shows our projects and contact info clearly. Good communication and good work.",
         },
         Testimonial3: {
           svgPath:
             "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z",
           h1Text: "Learnix Team",
           jobTitle: "E-learning Landing Page",
           pText:
             "Kc built a landing page that shows our tutors, ratings, and contacts. It helps students understand what we offer quickly.",
         },
     })}

     ${ctaSection({
    
       Badge: {
         className: "badge",
         content: "Available for freelance • Open to projects",
       },

       heading: "Let's build something meaningful.",
       description: "I'm a designer & developer focused on accessible, performant websites and products. Open for freelance projects and collabrations",
       extraLinks: [
         { label: "Threads", url: "https://www.threads.com/@kc.ikchukwu" },
         { label: "DEV Community", url: "https://dev.to/kc_ikechukwu" },
       ],
       button1: {
         url: "#projects",
         className: "",
         content: `View Projects <span style="font-size: 10px;">→</span>`,
       },


       icon1Url: "https://github.com/kcikechukwu",
       icon1: `<svg width="24" height="24" viewBox="0 0 24 24" stroke="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
     
       <defs>
       <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>

       <path fill="url(#g)" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.84 9.49.5.09.68-.217.68-.482 0-.238-.009-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" /></svg>`,
      

       icon2Url: "https://www.linkedin.com/in/kcikechukwu",
       icon2: `<svg viewBox="0 0 24 24" width="22" height="22">
       
        <defs>
       <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.68)"/>
       </linearGradient>
      </defs>

       <path fill="url(#g2)" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
      

       icon3Url: "https://www.facebook.com/profile.php?id=100082920341963",
       icon3: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g3)" d="M24 12c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 22.954 24 17.99 24 12z"/></svg>`,
    
    

       icon4Url: "https://x.com/kc_ikechukwu",
       icon4: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g4)" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,



       icon5Url: "https://www.instagram.com/kc.ikchukwu",
       icon5: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g5)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,



       icon6Url: "https://www.tiktok.com/@kcikechukwu",
       icon6: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g6" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g6)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,




       icon7Url: "https://wa.me/2347040319882",
       icon7: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g7" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`,




       icon8Url: "https://m.youtube.com/@kc_ikechukwu",
       icon8: `<svg viewBox="0 0 24 24" width="22" height="22">
       
       <defs>
       <linearGradient id="g8" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(167, 36, 255, 0.66)"/>
        <stop offset="100%" stop-color="rgba(255, 153, 0, 0.67)"/>
       </linearGradient>
      </defs>
       
       <path fill="url(#g8)" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,

      })}

   </main>

     ${Footer({
    logoText: "Kc Ikechukwu",
    copyrightText: "© 2026 Kc Ikechukwu. All rights reserved."
     })}

    `;
}

export function setupHome() {
  setupHeader();
}
