// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get elements
    const card = document.querySelector('.blog-post-card');
    const readMoreBtn = document.querySelector('.read-more');
    const postExcerpt = document.querySelector('.post-excerpt');
    const postTitle = document.querySelector('.post-title');
    const postImg = document.querySelector('.post-img');
    
    // Full article text
    const fullText = "Discover the latest trends and best practices in web development. Learn how to create stunning, responsive designs that engage your audience and deliver exceptional user experiences. Modern web development encompasses HTML5, CSS3, JavaScript frameworks, responsive design, accessibility, performance optimization, and much more. Whether you're a beginner or an experienced developer, staying up-to-date with the latest technologies and techniques is essential for building amazing web applications.";
    const shortText = "Discover the latest trends and best practices in web development. Learn how to create stunning, responsive designs that engage your audience and deliver exceptional user experiences.";
    
    let isExpanded = false;
    
    // Read More button functionality
    readMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!isExpanded) {
            postExcerpt.textContent = fullText;
            readMoreBtn.textContent = 'Read Less';
            card.style.height = 'auto';
        } else {
            postExcerpt.textContent = shortText;
            readMoreBtn.textContent = 'Read More';
        }
        
        isExpanded = !isExpanded;
        
        // Add pulse animation
        readMoreBtn.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            readMoreBtn.style.animation = '';
        }, 300);
    });
    
    // 3D tilt effect on card
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
    
    // Typing effect for title
    const originalTitle = postTitle.textContent;
    postTitle.textContent = '';
    let charIndex = 0;
    
    function typeTitle() {
        if (charIndex < originalTitle.length) {
            postTitle.textContent += originalTitle.charAt(charIndex);
            charIndex++;
            setTimeout(typeTitle, 80);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeTitle, 500);
    
    // Image click to change
    let imageIndex = 0;
    const images = [
        'https://cdn.freecodecamp.org/curriculum/labs/cover-photo.jpg',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
        'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800'
    ];
    
    postImg.addEventListener('click', function() {
        imageIndex = (imageIndex + 1) % images.length;
        
        // Fade out effect
        postImg.style.opacity = '0';
        
        setTimeout(() => {
            postImg.src = images[imageIndex];
            postImg.style.opacity = '1';
        }, 300);
    });
    
    // Add cursor pointer to image
    postImg.style.cursor = 'pointer';
    
    // Like button functionality
    const likeBtn = document.createElement('button');
    likeBtn.className = 'like-btn';
    likeBtn.innerHTML = '❤️ <span class="like-count">0</span>';
    
    const postContent = document.querySelector('.post-content');
    postContent.insertBefore(likeBtn, readMoreBtn);
    
    let likeCount = 0;
    let isLiked = false;
    
    likeBtn.addEventListener('click', function() {
        if (!isLiked) {
            likeCount++;
            likeBtn.classList.add('liked');
            likeBtn.innerHTML = `❤️ <span class="like-count">${likeCount}</span>`;
            
            // Create floating hearts
            createFloatingHeart();
        } else {
            likeCount--;
            likeBtn.classList.remove('liked');
            likeBtn.innerHTML = `❤️ <span class="like-count">${likeCount}</span>`;
        }
        
        isLiked = !isLiked;
    });
    
    // Floating hearts animation
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '❤️';
        heart.style.left = (Math.random() * 100) + '%';
        card.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
    
    // Double click card for surprise effect
    let clickCount = 0;
    card.addEventListener('dblclick', function() {
        card.classList.add('surprise');
        
        // Create confetti effect
        for (let i = 0; i < 20; i++) {
            createConfetti();
        }
        
        setTimeout(() => {
            card.classList.remove('surprise');
        }, 1000);
    });
    
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = (Math.random() * 100) + '%';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.animationDelay = Math.random() * 0.3 + 's';
        card.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
    
    // Scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    card.appendChild(progressBar);
    
    postExcerpt.addEventListener('scroll', function() {
        const scrollPercentage = (postExcerpt.scrollTop / (postExcerpt.scrollHeight - postExcerpt.clientHeight)) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });
    
    // Add view counter
    const viewCounter = document.createElement('div');
    viewCounter.className = 'view-counter';
    const views = Math.floor(Math.random() * 1000) + 100;
    viewCounter.innerHTML = `👁️ ${views} views`;
    postContent.appendChild(viewCounter);
    
    // Animate view counter
    let currentViews = 0;
    const increment = Math.ceil(views / 50);
    
    const counterInterval = setInterval(() => {
        currentViews += increment;
        if (currentViews >= views) {
            currentViews = views;
            clearInterval(counterInterval);
        }
        viewCounter.innerHTML = `👁️ ${currentViews} views`;
    }, 30);
    
    console.log('🎉 Interactive blog card loaded successfully!');
});
