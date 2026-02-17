/**
 * Product Card Interaction Logic
 * Handles navigation for product cards and "Choose Plan" buttons.
 */

document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        // 1. Add click event listener to the card itself
        card.addEventListener('click', (e) => {
            // Check if the click originated from the "Choose Plan" button
            if (e.target.closest('.choose-plan-btn')) {
                return; // Let the button's own default behavior (link) handle it
            }

            // Get the product slug from the data-product attribute
            const productSlug = card.dataset.product;

            if (productSlug) {
                // Redirect to the product detail page
                window.location.href = `product-detail.html?product=${productSlug}`;
            } else {
                console.warn('Product slug missing for card:', card);
            }
        });

        // 2. Enhance Accessibility
        // Make the card focusable if it's not already (though divs aren't usually focusable by default, 
        // we can make them so or rely on the button inside and good structure). 
        // Better practice for "clickable cards" often involves a main link, 
        // but per requirements we are using JS events.
        // Let's add a role and enter key support for better a11y on the container.
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `View details for ${card.querySelector('h3')?.innerText || 'Product'}`);

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Trigger the click logic
                card.click();
            }
        });
    });
});
