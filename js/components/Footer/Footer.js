export function Footer({ logoText, copyrightText }={}) {
    return `
<footer class="footer">
    <p class="footerLogo">${logoText}</p>

    <div class="footerLinks">
        <a href="#projects">Portfolio</a>
        <a href="#services">Services</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#about">About</a>
    </div>

    <p class="footerCopyright">${copyrightText}</p>
</footer>
`;
}