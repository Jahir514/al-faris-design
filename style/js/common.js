
document.addEventListener('DOMContentLoaded', function() {
    console.log("hello")
        // Get the current page filename
        const currentPage = window.location.pathname.split('/').pop();
        console.log("currentPage",currentPage)
        
        // Mobile menu toggle functionality
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.getElementById('nav-links');
    
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navLinks.contains(event.target);
            const isClickOnToggle = mobileMenu.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
        
        // Get all navigation links
        const navItems = document.querySelectorAll('.nav-links a');
        
        // Remove active class from all navigation items
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Set active class based on current page
        if (!currentPage || currentPage === '' || currentPage === 'index.html') {
            // We're on the home page
            document.querySelector('.nav-links a[href="index.html"]').classList.add('active');
        } else {
            // Find and activate the matching navigation item
            navItems.forEach(item => {
                if (item.getAttribute('href') === currentPage) {
                    item.classList.add('active');
                }
            });
        }
    });