import { badge } from "../Badge/Badge.js";

export function About() {
  return `

    <section class="aboutSection" id="about">
    ${badge({
              className: "badge",
              content: "ABOUT ME",
          })}
          
      <h2>Who Is Kc Ikechukwu</h2>
      <p>
        <span>
            Welcome to the official website of Kc Ikechukwu. "Kc" stands for "Kenechukwu", which 
            means "Thank God" in Igbo. Kc Ikechukwu was born on 21 May 2009 in Enugu, Nigeria. He is 
            a software developer, content creator, and 
            gospel hip-hop lover and artist. He builds modern, full-stack websites and he makes 
            gospel hip-hop that speaks about faith, real life, and growth.
        </span>

        <span>
            My journey started with a simple idea: if I can learn to code from my phone and laptop 
            in Enugu, I can build anything. I was trained by Sir Truth Obichukwu Chinemerem, who is 
            still my guide today and will forever be my role model. He taught me not just how to 
            code, but how to think, how to stay disciplined, and how to build with honesty. Everything
             I build carries what he taught me.
        </span>

        <span>
            My focus is on building work that speaks for itself. I believe that if I stay consistent, 
            keep my work honest, and keep showing up, people will know who I am by what I have 
            built - my websites, my projects, and my music. This website is where all of that lives 
            in one place.
        </span>
      </p>
    </section>
    `;
}
