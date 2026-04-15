/* ==================== Main Functions ==================== */

// Discord Link
const DISCORD_INVITE = 'https://discord.gg/zaYjMZSt';

function openDiscord() {
    window.open(DISCORD_INVITE, '_blank');
}

// Copy IP to Clipboard
function copyIP() {
    const ip = 'nebula.play';
    navigator.clipboard.writeText(ip).then(() => {
        // Show notification
        showNotification('IP copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy IP');
    });
}

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00b4ff, #00ff88);
        color: #0a0e27;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

/* ==================== Authentication Functions ==================== */

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // Simulate login
    showNotification('Redirecting to dashboard...');
    setTimeout(() => {
        // Redirect to home or dashboard
        window.location.href = 'index.html';
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // Validation
    if (!username || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    // Simulate registration
    showNotification('Account created successfully!');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

function handleForgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    
    if (!email) {
        alert('Please enter your email');
        return;
    }
    
    // Simulate password reset
    showNotification('Password reset link sent to your email!');
    setTimeout(() => {
        document.querySelector('form').reset();
    }, 1500);
}

function loginDiscord() {
    showNotification('Discord login feature coming soon!');
}

function registerDiscord() {
    showNotification('Discord registration feature coming soon!');
}

/* ==================== Rocket Animation Canvas ==================== */
function initRocketCanvas() {
    const canvas = document.getElementById('rocketCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const rockets = [];
    const rocketCount = 5;
    
    class Rocket {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.size = Math.random() * 20 + 10;
            this.rotation = Math.random() * Math.PI * 2;
            this.opacity = Math.random() * 0.5 + 0.3;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            
            // Rocket body
            ctx.fillStyle = '#00b4ff';
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            
            // Rocket tip
            ctx.fillStyle = '#ff6b6b';
            ctx.beginPath();
            ctx.moveTo(0, -this.size / 2);
            ctx.lineTo(-this.size / 3, 0);
            ctx.lineTo(this.size / 3, 0);
            ctx.closePath();
            ctx.fill();
            
            // Flame effect
            ctx.fillStyle = 'rgba(255, 200, 0, 0.6)';
            ctx.beginPath();
            ctx.moveTo(-this.size / 4, this.size / 2);
            ctx.lineTo(this.size / 4, this.size / 2);
            ctx.lineTo(0, this.size / 2 + this.size / 2);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += 0.05;
            
            // Wrap around screen
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
    }
    
    // Create rockets
    for (let i = 0; i < rocketCount; i++) {
        rockets.push(new Rocket());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        rockets.forEach(rocket => {
            rocket.update();
            rocket.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initRocketCanvas();
});

/* ==================== Smooth Scroll ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* ==================== Active Nav Link ==================== */
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(current => {
        const sectionDistance = current.offsetTop;
        const sectionHeight = current.clientHeight;
        
        if (scrollPos >= sectionDistance && scrollPos < sectionDistance + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="#${current.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
});
