import { assets, prompts } from './data.js';

// DOM Elements
const assetGrid = document.getElementById('assetGrid');
const promptList = document.getElementById('promptList');

// Render Assets
function renderAssets() {
    assetGrid.innerHTML = assets.map(asset => `
        <div class="asset-card">
            <div class="asset-preview">
                <img src="${asset.file}" alt="${asset.name}">
            </div>
            <div class="asset-info">
                <h3>${asset.name}</h3>
                <p>${asset.desc}</p>
                <a href="${asset.file}" download="${asset.file}" class="btn-download">
                    DOWNLOAD_ASSET
                </a>
            </div>
        </div>
    `).join('');
}

// Render Prompts
function renderPrompts() {
    promptList.innerHTML = prompts.map((prompt, index) => `
        <div class="prompt-item">
            <span class="prompt-category">// ${prompt.category}</span>
            <p class="prompt-text">${prompt.text}</p>
            <button class="copy-btn" onclick="copyPrompt(this, '${index}')">COPY_DATA</button>
        </div>
    `).join('');
}

// Global functions need to be attached to window for HTML onclick attributes
window.showSection = function(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(el => el.classList.remove('active'));
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    
    // Highlight button (simple logic for now)
    const buttons = document.querySelectorAll('nav button');
    if(sectionId === 'assets') buttons[0].classList.add('active');
    if(sectionId === 'prompts') buttons[1].classList.add('active');
    if(sectionId === 'manifesto') buttons[2].classList.add('active');
};

window.copyPrompt = function(btn, index) {
    const text = prompts[index].text;
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "COPIED!";
        btn.style.color = "#00ff41";
        btn.style.borderColor = "#00ff41";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.color = "";
            btn.style.borderColor = "";
        }, 2000);
    });
};

// Initialize
renderAssets();
renderPrompts();