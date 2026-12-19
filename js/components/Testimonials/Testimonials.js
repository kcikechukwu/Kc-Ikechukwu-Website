import { TestimonialCard } from "../TestimonialCard/TestimonialCard.js";
import { badge } from "../Badge/Badge.js";

export function testimonialsSection({
    Testimonial1,
    Testimonial2,
    Testimonial3
}={}) {
    return `
<section class="testimonialsSection" id="testimonials">

    ${badge({
        className: "badge",
        content: "TESTIMONIALS"
    })}
    <div class="testimonialsHeading">
        <h1>What people say</h1>
        <p>A few kind words from people I’ve worked with.</p>
    </div>

    <div class="testimonialCardsContainer">
        ${TestimonialCard(Testimonial1)}
        ${TestimonialCard(Testimonial2)}
        ${TestimonialCard(Testimonial3)}
    </div>
</section>
`;
}