let yowlButton = null;
let yowlPanel = null;
let isPanelOpen = false;
document.addEventListener('DOMContentLoaded', initYowl);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initYowl);
} else {
  initYowl();
}

function initYowl() {
  injectButton();
  setupMessageListener();
}

function injectButton() {
  if (document.getElementById('yowl-btn')) return;
  
  const button = document.createElement('button');
  button.id = 'yowl-btn';
  button.innerHTML = 'YOWL';
  button.title = 'Ouvrir YOWL - Commenter cette page';
  
  Object.assign(button.style, {
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: '999999',
        padding: '12px 16px',
        borderRadius: '25px',
        background: '#0f3460',
        color: '#ffffff',
        border: 'none',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        fontSize: '14px',
        fontWeight: 'bold',
        fontFamily: 'Arial, sans-serif',
        transition: 'all 0.3s ease',
        userSelect: 'none'
    });
  
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.05)';
    button.style.background = '#16213e';
    button.style.boxShadow = '0 6px 20px rgba(15, 52, 96, 0.4)';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
    button.style.background = '#0f3460';
    button.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
  });
  
  button.addEventListener('click', togglePanel);
  
  document.body.appendChild(button);
  yowlButton = button;
}

function togglePanel() {
  if (isPanelOpen) {
    closePanel();
  } else {
    const sel = window.getSelection();
    const selectedText = sel ? sel.toString().trim() : '';
    openPanel(selectedText);
  }
}

function openPanel(selectedText = '') {
  if (yowlPanel) {
    yowlPanel.style.display = 'block';
    isPanelOpen = true;
    return;
  }
  
  const iframe = document.createElement('iframe');
  iframe.id = 'yowl-panel';
  iframe.src = chrome.runtime.getURL('ui/panel.html') + 
    `?url=${encodeURIComponent(location.href)}&selectedText=${encodeURIComponent(selectedText)}`;
  
  Object.assign(iframe.style, {
    position: 'fixed',
    right: '20px',
    bottom: '80px',
    zIndex: '9999999',
    width: '400px',
    height: '500px',
    border: 'none',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    background: '#ffffff'
  });
  
  document.body.appendChild(iframe);
  yowlPanel = iframe;
  isPanelOpen = true;
  
  addOverlay();
}

function closePanel() {
  if (yowlPanel) {
    yowlPanel.style.display = 'none';
    isPanelOpen = false;
    removeOverlay();
  }
}

function addOverlay() {
  if (document.getElementById('yowl-overlay')) return;
  
  const overlay = document.createElement('div');
  overlay.id = 'yowl-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.1);
    z-index: 9999998;
    cursor: pointer;
  `;
  
  overlay.addEventListener('click', closePanel);
  document.body.appendChild(overlay);
}

function removeOverlay() {
  const overlay = document.getElementById('yowl-overlay');
  if (overlay) {
    overlay.remove();
  }
}

function setupMessageListener() {
  chrome.runtime.onMessage.addListener((message, _sender, _sendResponse) => {
    switch (message.action) {
      case 'openPanel':
        openPanel(message.selectedText);
        break;
        
      case 'closePanel':
        closePanel();
        break;
        
      case 'refreshComments':
        if (yowlPanel && yowlPanel.contentWindow) {
          yowlPanel.contentWindow.postMessage({
            action: 'refreshComments'
          }, '*');
        }
        break;
    }
  });
}

document.addEventListener('mouseup', (_event) => {
  const selection = window.getSelection();
  const selectedText = selection.toString().trim();
  
  if (selectedText.length > 0) {
    highlightSelection(selection);
  }
});

function highlightSelection(selection) {
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const span = document.createElement('span');
    span.style.cssText = `
      background: rgba(26, 26, 46, 0.2);
      border-radius: 3px;
      padding: 1px 2px;
      transition: background 0.3s ease;
    `;
    
    try {
      range.surroundContents(span);
      
      setTimeout(() => {
        if (span.parentNode) {
          span.parentNode.replaceChild(document.createTextNode(span.textContent), span);
        }
      }, 3000);
    } catch (e) {
    }
  }
}

window.addEventListener('beforeunload', () => {
  if (yowlButton) yowlButton.remove();
  if (yowlPanel) yowlPanel.remove();
  removeOverlay();
});
