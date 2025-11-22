// Love Calculator Logic
class LoveCalculator {
    constructor() {
        this.history = this.loadHistory();
        this.isAdmin = this.checkAdminStatus();
        this.adminPassword = 'admin123'; // Change this to your desired password
        this.init();
    }

    checkAdminStatus() {
        // Check if admin is logged in via sessionStorage
        return sessionStorage.getItem('adminLoggedIn') === 'true';
    }

    loginAdmin(password) {
        if (password === this.adminPassword) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            this.isAdmin = true;
            return true;
        }
        return false;
    }

    logoutAdmin() {
        sessionStorage.removeItem('adminLoggedIn');
        this.isAdmin = false;
    }

    showAdminLogin() {
        const password = prompt('Enter Admin Password:');
        if (password) {
            if (this.loginAdmin(password)) {
                alert('Admin access granted! You can now see all calculation results and history.');
                this.updateAdminUI();
                // Show history section
                const historySection = document.querySelector('.history-section');
                if (historySection) {
                    historySection.classList.remove('hidden');
                }
            } else {
                alert('Invalid password!');
            }
        }
    }

    updateAdminUI() {
        const adminBtn = document.getElementById('adminBtn');
        const historySection = document.querySelector('.history-section');
        
        if (this.isAdmin) {
            adminBtn.textContent = '🔓 Logout Admin';
            // Show history section for admin
            if (historySection) {
                historySection.classList.remove('hidden');
            }
            adminBtn.onclick = () => {
                this.logoutAdmin();
                alert('Logged out as admin');
                this.updateAdminUI();
                // Hide history section when logged out
                if (historySection) {
                    historySection.classList.add('hidden');
                }
                // Refresh stats and history
                this.updateStats();
                this.displayHistory();
            };
        } else {
            adminBtn.textContent = '🔐 Admin Login';
            // Hide history section for non-admin
            if (historySection) {
                historySection.classList.add('hidden');
            }
            adminBtn.onclick = () => this.showAdminLogin();
        }
        // Refresh stats and history when admin status changes
        this.updateStats();
        this.displayHistory();
    }

    init() {
        const form = document.getElementById('loveForm');
        const clearBtn = document.getElementById('clearHistory');
        const shareBtn = document.getElementById('shareBtn');

        form.addEventListener('submit', (e) => this.handleCalculate(e));
        clearBtn.addEventListener('click', () => this.clearHistory());
        shareBtn.addEventListener('click', () => this.copyResult());

        // Create admin button if it doesn't exist
        if (!document.getElementById('adminBtn')) {
            const adminBtn = document.createElement('button');
            adminBtn.id = 'adminBtn';
            adminBtn.className = 'admin-btn';
            adminBtn.textContent = this.isAdmin ? '🔓 Logout Admin' : '🔐 Admin Login';
            adminBtn.onclick = () => {
                if (this.isAdmin) {
                    this.logoutAdmin();
                    alert('Logged out as admin');
                    this.updateAdminUI();
                } else {
                    this.showAdminLogin();
                }
            };
            document.querySelector('header').appendChild(adminBtn);
        } else {
            this.updateAdminUI();
        }

        // Hide/show history section based on admin status
        const historySection = document.querySelector('.history-section');
        if (historySection) {
            if (this.isAdmin) {
                historySection.classList.remove('hidden');
            } else {
                historySection.classList.add('hidden');
            }
        }

        this.updateStats();
        this.displayHistory();
    }

    calculateLove(name1, name2) {
        // Combine names and create a deterministic but fun calculation
        const combined = (name1.toLowerCase() + name2.toLowerCase()).replace(/\s/g, '');
        let hash = 0;
        
        for (let i = 0; i < combined.length; i++) {
            hash = ((hash << 5) - hash) + combined.charCodeAt(i);
            hash = hash & hash; // Convert to 32bit integer
        }
        
        // Get percentage between 50-100% for more positive results
        const percentage = Math.abs(hash % 51) + 50;
        
        return percentage;
    }

    calculateFeatures(mainPercentage) {
        // Generate related feature percentages
        const base = mainPercentage;
        const variation = 15; // ±15% variation
        
        return {
            friendship: Math.max(0, Math.min(100, base + (Math.random() * variation * 2 - variation))),
            romance: Math.max(0, Math.min(100, base + (Math.random() * variation * 2 - variation))),
            trust: Math.max(0, Math.min(100, base + (Math.random() * variation * 2 - variation))),
            passion: Math.max(0, Math.min(100, base + (Math.random() * variation * 2 - variation)))
        };
    }

    getCompatibilityMessage(percentage) {
        if (percentage >= 90) {
            return "🌟 Perfect Match! You two are meant to be together! 🌟";
        } else if (percentage >= 80) {
            return "💕 Excellent Compatibility! A beautiful relationship awaits! 💕";
        } else if (percentage >= 70) {
            return "❤️ Great Match! You have strong potential together! ❤️";
        } else if (percentage >= 60) {
            return "💖 Good Compatibility! With effort, you can make it work! 💖";
        } else if (percentage >= 50) {
            return "💝 Moderate Match! Friendship could blossom into more! 💝";
        } else {
            return "🤔 Interesting Match! Time will tell what develops! 🤔";
        }
    }

    animatePercentage(target, elementId) {
        const element = document.getElementById(elementId);
        const duration = 1500;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    animateFeature(target, elementId) {
        const element = document.getElementById(elementId);
        const duration = 1000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + '%';
        }, 16);
    }

    handleCalculate(e) {
        e.preventDefault();
        
        const name1 = document.getElementById('name1').value.trim();
        const name2 = document.getElementById('name2').value.trim();

        if (!name1 || !name2) {
            alert('Please enter both names!');
            return;
        }

        const percentage = this.calculateLove(name1, name2);
        const features = this.calculateFeatures(percentage);
        const message = this.getCompatibilityMessage(percentage);

        // Show calculation result to user
        console.log('=== LOVE CALCULATION RESULT ===');
        console.log(`${name1} ❤️ ${name2}`);
        console.log(`Love Percentage: ${percentage}%`);
        console.log(`Message: ${message}`);
        console.log(`Features:`);
        console.log(`  - Friendship: ${Math.round(features.friendship)}%`);
        console.log(`  - Romance: ${Math.round(features.romance)}%`);
        console.log(`  - Trust: ${Math.round(features.trust)}%`);
        console.log(`  - Passion: ${Math.round(features.passion)}%`);
        console.log('==============================');

        // Display results
        this.displayResults(percentage, features, message, name1, name2);

        // Save to history
        this.saveToHistory(name1, name2, percentage);

        // Update stats
        this.updateStats();
        this.displayHistory();
    }

    displayResults(percentage, features, message, name1, name2) {
        const resultsDiv = document.getElementById('results');
        
        // Show results to all users
        resultsDiv.classList.remove('hidden');

        // Animate percentage
        this.animatePercentage(percentage, 'percentage');

        // Set message
        document.getElementById('compatibility-message').textContent = message;

        // Animate features
        setTimeout(() => {
            this.animateFeature(features.friendship, 'friendship');
            this.animateFeature(features.romance, 'romance');
            this.animateFeature(features.trust, 'trust');
            this.animateFeature(features.passion, 'passion');
        }, 200);

        // Scroll to results
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    saveToHistory(name1, name2, percentage) {
        const entry = {
            name1: name1,
            name2: name2,
            percentage: percentage,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleString()
        };

        this.history.push(entry);
        this.saveHistory();
    }

    saveHistory() {
        localStorage.setItem('loveCalculatorHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const stored = localStorage.getItem('loveCalculatorHistory');
        return stored ? JSON.parse(stored) : [];
    }

    displayHistory() {
        const historyList = document.getElementById('historyList');
        
        if (this.history.length === 0) {
            historyList.innerHTML = '<p class="no-history">No calculations yet. Calculate your love percentage above!</p>';
            return;
        }

        // Only show history details if admin is logged in
        if (!this.isAdmin) {
            historyList.innerHTML = `<p class="no-history">History is only visible to admin. Please login to view.</p>`;
            return;
        }

        // Show ALL entries with full details for admin (reverse to show newest first)
        const allHistory = [...this.history].reverse();
        
        historyList.innerHTML = `
            <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 8px;">
                <strong>Total Calculations: ${this.history.length}</strong>
            </div>
            ${allHistory.map((entry, index) => `
            <div class="history-item">
                <div class="history-item-header">
                    <span class="history-names">${entry.name1} ❤️ ${entry.name2}</span>
                    <span class="history-percentage">${entry.percentage}%</span>
                </div>
                <div class="history-date">${entry.date}</div>
                <div style="margin-top: 8px; font-size: 0.85rem; color: #666;">
                    Entry #${this.history.length - index} | Timestamp: ${entry.timestamp}
                </div>
            </div>
        `).join('')}`;
    }

    clearHistory() {
        if (confirm('Are you sure you want to clear all history?')) {
            this.history = [];
            this.saveHistory();
            this.displayHistory();
            this.updateStats();
        }
    }

    updateStats() {
        // Only show stats if admin is logged in
        if (!this.isAdmin) {
            document.getElementById('totalCalculations').textContent = '***';
            document.getElementById('mostCommonName').textContent = '***';
            document.getElementById('averagePercentage').textContent = '***';
            return;
        }

        // Total calculations
        document.getElementById('totalCalculations').textContent = this.history.length;

        // Most common name
        const nameCounts = {};
        this.history.forEach(entry => {
            nameCounts[entry.name1] = (nameCounts[entry.name1] || 0) + 1;
            nameCounts[entry.name2] = (nameCounts[entry.name2] || 0) + 1;
        });

        const mostCommon = Object.keys(nameCounts).reduce((a, b) => 
            nameCounts[a] > nameCounts[b] ? a : b, null
        );

        document.getElementById('mostCommonName').textContent = mostCommon || '-';

        // Average percentage
        if (this.history.length > 0) {
            const sum = this.history.reduce((acc, entry) => acc + entry.percentage, 0);
            const avg = Math.round(sum / this.history.length);
            document.getElementById('averagePercentage').textContent = avg + '%';
        } else {
            document.getElementById('averagePercentage').textContent = '0%';
        }
    }

    copyResult() {
        const resultsDiv = document.getElementById('results');
        if (resultsDiv.classList.contains('hidden')) {
            alert('No result to copy! Calculate first.');
            return;
        }

        const name1 = document.getElementById('name1').value.trim();
        const name2 = document.getElementById('name2').value.trim();
        const percentage = document.getElementById('percentage').textContent;
        const message = document.getElementById('compatibility-message').textContent;

        const text = `💕 Love Calculator Result 💕\n\n${name1} ❤️ ${name2}\nLove Percentage: ${percentage}%\n${message}\n\nCalculate yours at: ${window.location.href}`;

        navigator.clipboard.writeText(text).then(() => {
            const shareBtn = document.getElementById('shareBtn');
            const originalText = shareBtn.textContent;
            shareBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                shareBtn.textContent = originalText;
            }, 2000);
        }).catch(() => {
            alert('Failed to copy. Please copy manually.');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LoveCalculator();
});

