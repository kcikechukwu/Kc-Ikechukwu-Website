export function TestimonialCard({ svgPath, h1Text, jobTitle, pText }={}) {
    return `
    <article class="testimonialCard reveal">
        <div class="testimonialStars">
            <svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg>
            <svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg>
            <svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg>
            <svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg>
            <svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg>
        </div>

        <blockquote>
           <p class="testimonialText">${pText}</p>
        </blockquote>
        
        <div class="testimonialPerson">
            <footer>${h1Text}</footer>
            <footer>${jobTitle}</footer>
        </div>
    </article>
    `;
}