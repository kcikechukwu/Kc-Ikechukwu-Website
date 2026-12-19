import { brandButton } from "../brandButton/BrandButton.js";
import { Button } from "../Button/Button.js";

export function Header({logo, page1, page1Url, page2, page2Url, page3, page3Url, page4, page4Url, page5, page5Url,}={}) {
  return `
   <header>
     <a href="#" class="logo">
       <div class="logoContainer">
         <span class="logoText">K</span>
       </div>
        <span>${logo}</span>
     </a>

     <nav class="nav-links">
        <ul>
            <li><a href="${page1Url}">${page1}</a></li>
            <li><a href="${page2Url}">${page2}</a></li>
            <li><a href="${page3Url}">${page3}</a></li>
            <li><a href="${page4Url}">${page4}</a></li>
        </ul>
     </nav>

    <div class="ctaMenuCon">
     
      <svg id="menuIcon" width="30" height="30" viewBox="0 0 24 24"
        fill="none"
        stroke="var(--text-color)"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"/>
      </svg>

      <nav class="cta-btns">
        <ul>
            ${brandButton({
               url: "/#contact",
               className: "homeCta",
               content: "Contact Me"
            })}
        </ul>
      </nav>  

    </div>

   </header>
    `;
}


export function SideNav({page1, page1Url, page2, page2Url, page3, page3Url, page4, page4Url, page5, page5Url,}={}) {
  return `

  <div class="asideBlurBg" id="blurBg">
   <aside id="sideNav">
     
   <button class="close-icon">✖</button>

     <nav class="nav-links">
        <ul>
            <li><a href="${page1Url}">${page1}</a></li>
            <li><a href="${page2Url}">${page2}</a></li>
            <li><a href="${page3Url}">${page3}</a></li>
            <li><a href="${page4Url}">${page4}</a></li>
        </ul>
     </nav>

       <nav class="cta-btns">
        <ul>
            ${brandButton({
               url: "/#contact",
               className: "homeCta",
               content: "Contact Me"
            })}
        </ul>
      </nav>  
      
   </aside>
   </div>
    `;
}

export function setupHeader() {
    const button = document.querySelector(".close-icon");
    const sideNav = document.querySelector("#sideNav");
    const blurBg = document.querySelector("#blurBg");
    
     blurBg.addEventListener("click", function () {
      sideNav.style.display = "none";
      blurBg.style.display = "none";
    });

    button.addEventListener("click", function () {
      sideNav.style.display = "none";
      blurBg.style.display = "none";
    });

     const menuIcon = document.querySelector("#menuIcon");
     menuIcon.addEventListener("click", function (){
       sideNav.style.display = "flex";
      blurBg.style.display = "flex";
     });
}