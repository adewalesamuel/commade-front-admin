const win = globalThis.window;

function hideElement(selector: string) {
    const elem = win.document.querySelector(selector) as HTMLElement;
    if (!elem) return;
    elem.style.display = 'none';
}

function showElement(selector: string) {
    const elem = win.document.querySelector(selector) as HTMLElement;
    if (!elem) return;
    elem.style.display = 'block';
}

function toggleElement(selector: string) {
    const elem = win.document.querySelector(selector) as HTMLElement;
    if (!elem) return;

    if (elem.style.display === 'none' || !elem.style.display) {
        showElement(selector);
        return;
    }
    
    hideElement(selector);
}

function toggleVisibility(selector: string) {
    const elem = win.document.querySelector(selector) as HTMLElement;
    if (!elem) return;
    elem.classList.toggle('show');
}


export const Dom = {
    hideElement,
    showElement,
    toggleElement,
    toggleVisibility
}