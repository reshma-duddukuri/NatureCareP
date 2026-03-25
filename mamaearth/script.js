// Simple interactions for Mamaearth Clone

// Search button click
document.querySelector('.search-bar button').addEventListener('click', function() {
    let searchTerm = document.querySelector('.search-bar input').value;
    if (searchTerm) {
        alert("Searching for: " + searchTerm);
    } else {
        alert("Please enter a search term!");
    }
});

// Add to Cart buttons
const addToCartBtns = document.querySelectorAll('.btn-add-cart');
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Change button text and color to indicate addition
        const originalText = this.innerText;
        this.innerText = 'Added to Cart ✓';
        this.style.backgroundColor = 'var(--primary)';
        this.style.color = 'var(--white)';
        
        // Revert back after 2 seconds
        setTimeout(() => {
            this.innerText = originalText;
            this.style.backgroundColor = 'var(--white)';
            this.style.color = 'var(--primary)';
        }, 2000);
    });
});
