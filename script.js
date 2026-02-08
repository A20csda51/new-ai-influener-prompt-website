function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        // Find the button associated with this copy action
        // We assume the button is a sibling or parent, but let's grab the button that triggered the event more dynamically
        // Since we passed the ID, we'll grab the button relative to the ID's container in a real app, 
        // but for simplicity let's find the specific button in the DOM near the element.
        
        // However, the onclick passed the string ID. Let's look for the specific button in the DOM that has the onclick.
        // Or simpler: let's pass 'this' to the function in HTML, but I wrote HTML already.
        // I'll assume we iterate to find the button or just show a global toast.
        
        // Better approach: Change button text temporarily
        const container = document.getElementById(elementId).parentElement;
        const button = container.querySelector('.copy-btn');
        
        if (button) {
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Copied!';
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.classList.remove('copied');
            }, 2000);
        }
        
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}
