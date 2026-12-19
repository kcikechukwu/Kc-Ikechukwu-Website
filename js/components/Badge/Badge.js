export function badge({className, content}={}) {
    return`
    <div class="badge ${className}">
     <div class="circle"></div>
     <span>${content}</span>
    </div>
    `;
}