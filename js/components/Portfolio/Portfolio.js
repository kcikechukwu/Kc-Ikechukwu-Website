import { ContentDescriptionCard } from "../ContentDescriptionCard/ContentDescriptionCard.js";
import { badge } from "../Badge/Badge.js";
import { Button } from "../Button/Button.js";

export function portfolioSection({
    ContentDescriptionCard1,
    ContentDescriptionCard2,
    ContentDescriptionCard3,
    ContentDescriptionCard4,
    ContentDescriptionCard5,
    ContentDescriptionCard6
}={}) {
    return `
<section class="portfolioSection" id="projects">

    ${badge({
            className: "badge",
            content: "FEW PROJECTS"
        })}

    <div class="portfolioHeading">
      <h2>Selected Projects</h2>
      <p>
        We keep it focused. Here are a few projects that represent what we do best - thoughtful
        design, clean execution, and work that delivers.
      </p>
    </div>

    <div class="portfolioCardsContainer">
        ${ContentDescriptionCard(ContentDescriptionCard1)}
        ${ContentDescriptionCard(ContentDescriptionCard2)}
        ${ContentDescriptionCard(ContentDescriptionCard3)}
        ${ContentDescriptionCard(ContentDescriptionCard4)}
        ${ContentDescriptionCard(ContentDescriptionCard5)}
        ${ContentDescriptionCard(ContentDescriptionCard6)}
    </div>

</section>
`;
}