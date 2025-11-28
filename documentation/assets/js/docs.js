// ===========================
// DOCUMENTATION JAVASCRIPT
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Sidebar active link tracking
    initActiveLinkTracking();
    
    // Accordion functionality
    initAccordions();
    
    // Mobile sidebar toggle
    initSidebarToggle();
    
    // Smooth scroll with offset
    initSmoothScroll();
    
    // Copy code blocks
    initCodeCopy();
});

// ===========================
// ACTIVE LINK TRACKING
// ===========================
function initActiveLinkTracking() {
    const sections = document.querySelectorAll('.docs-section');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -66%'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===========================
// ACCORDION FUNCTIONALITY
// ===========================
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const isActive = accordionItem.classList.contains('active');
            
            // Close all accordions in the same group
            const allItems = accordionItem.parentElement.querySelectorAll('.accordion-item');
            allItems.forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current accordion
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });
}

// ===========================
// SIDEBAR TOGGLE (MOBILE)
// ===========================
function initSidebarToggle() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebarToggle');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('closed');
        });
        
        // Close sidebar when clicking a link on mobile
        const navLinks = document.querySelectorAll('.sidebar-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    sidebar.classList.add('closed');
                }
            });
        });
    }
}

// ===========================
// SMOOTH SCROLL
// ===========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offset = 20;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================
// COPY CODE BLOCKS
// ===========================
function initCodeCopy() {
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach((block, index) => {
        // Create copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = 'Copy';
        copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
        
        // Style the button
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: #0FA4AF;
            color: white;
            border: none;
            padding: 6px 12px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.85rem;
            opacity: 0;
            transition: opacity 0.2s ease;
        `;
        
        // Make code block relative for button positioning
        block.style.position = 'relative';
        
        // Show button on hover
        block.addEventListener('mouseenter', () => {
            copyBtn.style.opacity = '1';
        });
        
        block.addEventListener('mouseleave', () => {
            copyBtn.style.opacity = '0';
        });
        
        // Copy functionality
        copyBtn.addEventListener('click', async () => {
            const code = block.querySelector('code').textContent;
            
            try {
                await navigator.clipboard.writeText(code);
                copyBtn.innerHTML = 'Copied!';
                copyBtn.style.background = '#28A745';
                
                setTimeout(() => {
                    copyBtn.innerHTML = 'Copy';
                    copyBtn.style.background = '#0FA4AF';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
                copyBtn.innerHTML = 'Error';
                setTimeout(() => {
                    copyBtn.innerHTML = 'Copy';
                }, 2000);
            }
        });
        
        block.appendChild(copyBtn);
    });
}

// ===========================
// BACK TO TOP BUTTON
// ===========================
window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        showBackToTop();
    } else {
        hideBackToTop();
    }
});

function showBackToTop() {
    let btn = document.getElementById('backToTop');
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'backToTop';
        btn.innerHTML = '↑';
        btn.setAttribute('aria-label', 'Back to top');
        btn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #0FA4AF;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.5rem;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            transition: all 0.3s ease;
        `;
        
        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-5px)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
        
        document.body.appendChild(btn);
    }
    btn.style.opacity = '1';
    btn.style.visibility = 'visible';
}

function hideBackToTop() {
    const btn = document.getElementById('backToTop');
    if (btn) {
        btn.style.opacity = '0';
        btn.style.visibility = 'hidden';
    }
}
