chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.action === 'PARSE_VACANCY') {
        const descriptionNode = document.querySelector('[data-qa="vacancy-description"]');

        let text = '';
        if (descriptionNode) {
            text = descriptionNode.textContent || '';
        } else {
            text = document.body.innerText || '';
        }

        const cleanedText = text.replace(/\s+/g, ' ').trim();

        sendResponse({ text: cleanedText });
    }

    return true;
});