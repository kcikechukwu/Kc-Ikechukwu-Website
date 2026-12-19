import { ContentDescriptionCard } from "../ContentDescriptionCard/ContentDescriptionCard.js";
import { badge } from "../Badge/Badge.js";

export function fullPortfolioSection({
    ContentDescriptionCard1,
    ContentDescriptionCard2,
    ContentDescriptionCard3,
    ContentDescriptionCard4,
    ContentDescriptionCard5,
    ContentDescriptionCard6,
    ContentDescriptionCard7,
    ContentDescriptionCard8,
    ContentDescriptionCard9,
    ContentDescriptionCard10,
    ContentDescriptionCard11,
    ContentDescriptionCard12
}={}) {
    return `
<section class="fullportfolioSection">

    ${badge({
            className: "badge",
            content: "ALL PROJECTS"
        })}

    <div class="portfolioHeading">
      <h1>Selected Projects</h1>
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
        ${ContentDescriptionCard(ContentDescriptionCard7)}
        ${ContentDescriptionCard(ContentDescriptionCard8)}
        ${ContentDescriptionCard(ContentDescriptionCard9)}
        ${ContentDescriptionCard(ContentDescriptionCard10)}
        ${ContentDescriptionCard(ContentDescriptionCard11)}
        ${ContentDescriptionCard(ContentDescriptionCard12)}
    </div>

</section>
`;
}