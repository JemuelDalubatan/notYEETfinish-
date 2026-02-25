// Create floating banking/AI icons animation with depth
document.addEventListener('DOMContentLoaded', () => {
    const rainContainer = document.querySelector('.rain-container');
    
    if (!rainContainer) return;
    
    // Change class name back to floating-icons
    rainContainer.className = 'floating-icons';
    
    // Clear existing content
    rainContainer.innerHTML = '';
    
    // Banking and AI themed icons - expanded list
    const icons = [
        '💳', '🏦', '💰', '🤖', '💱', '📊', '🔐', '💵', '🏧', '💎', 
        '🔒', '📈', '🌐', '⚡', '🎯', '💴', '💶', '💷', '🪙', '💸',
        '📱', '💻', '🔑', '🛡️', '📉', '💹', '🏪', '🏬', '💼', '📲'
    ];
    
    // Create 30 floating icons with different depths
    for (let i = 0; i < 30; i++) {
        const iconItem = document.createElement('div');
        iconItem.className = 'icon-item';
        
        // Randomly select icon
        const icon = icons[i % icons.length];
        iconItem.textContent = icon;
        
        // Add depth classes (far, mid, close)
        if (i < 10) {
            iconItem.classList.add('icon-far'); // Small, far away
        } else if (i < 20) {
            iconItem.classList.add('icon-mid'); // Medium distance
        } else {
            iconItem.classList.add('icon-close'); // Large, close
        }
        
        rainContainer.appendChild(iconItem);
    }
    
    // Create circuit lines container
    const animatedBg = document.querySelector('.animated-background');
    let circuitContainer = document.querySelector('.circuit-lines');
    
    if (!circuitContainer) {
        circuitContainer = document.createElement('div');
        circuitContainer.className = 'circuit-lines';
        
        // Create 5 circuit lines
        for (let i = 0; i < 5; i++) {
            const line = document.createElement('div');
            line.className = 'circuit-line';
            circuitContainer.appendChild(line);
        }
        
        animatedBg.appendChild(circuitContainer);
    }
});
