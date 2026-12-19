import { badge } from "../Badge/Badge.js";
import { IconCard } from "../IconCard/IconCard.js"; 

export function serviceSection({Badge,IconCard1,IconCard2,IconCard3,IconCard4,IconCard5,IconCard6}={}) {
    return`
<section class="serviceSection" id="services">
         ${badge(Badge)}

    <div class="servicesHeading">
      <h2>What Kc Ikechukwu Does</h2>
      <p>
        I build websites, I create content that teaches, and i make gospel hip-hop. Here is what I 
        can do for you.
      </p>
    </div>

    <div class="serviceCardsContainer">
         ${IconCard(IconCard1)}
         ${IconCard(IconCard2)}
         ${IconCard(IconCard3)}
         ${IconCard(IconCard4)}
         ${IconCard(IconCard5)}
         ${IconCard(IconCard6)}
    </div>

</section>
`;
}