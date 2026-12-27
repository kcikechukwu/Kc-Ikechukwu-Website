import { badge } from "../Badge/Badge.js";
import { brandButton } from "../brandButton/BrandButton.js" 
import { Button } from "../Button/Button.js";

export function ctaSection({ heading, description, button1, button2, Badge,
    icon1Url, icon1, icon2Url, icon2, icon3Url, icon3, icon4Url, icon4, icon5Url, icon5, icon6Url, icon6, icon7Url, icon7, icon8Url, icon8, extraLinks = []
}={}) {
    return `
<section class="ctaSection reveal" id="contact">
    ${badge(Badge)}
    <h2>${heading}</h2>
    <p>${description}</p>
    <div class="ctaSectionBtnContainer">
       ${brandButton(button1)}
       <a class="btn" href="https://wa.me/2347040319882?text=Hi%20Kc%2C%20I%20saw%20your%20website%20and%20I%20want%20a%20website%20built." target="_blank" rel="noopener noreferrer">
         Chat Me
       </a>
    </div>

    <div class="socialIcons">
       <a href="${icon1Url}">${icon1}</a>
       <a href="${icon2Url}">${icon2}</a>
       <a href="${icon3Url}">${icon3}</a>
       <a href="${icon4Url}">${icon4}</a>
       <a href="${icon5Url}">${icon5}</a>
       <a href="${icon6Url}">${icon6}</a>
       <a href="${icon7Url}">${icon7}</a>
       <a href="${icon8Url}">${icon8}</a>
    </div>
    <div class="socialTextLinks">
       ${extraLinks.map(({ label, url }) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join(" · ")}
    </div>
</section>
`;
}