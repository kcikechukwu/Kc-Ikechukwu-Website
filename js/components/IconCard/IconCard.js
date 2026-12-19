export function IconCard({svgPath,h1Text, pText}={}) {
    return`
     <article class="iconCardContainer reveal">
    
        <div class="Blur">
            <div class="iconBox">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path d="${svgPath}"/>
                </svg>
            </div>
        </div>
    
        <div class="texts">
            <h3>${h1Text}</h3>
            <p><span>${pText}</span></p>
        </div>
    
    </article>
    `;
}