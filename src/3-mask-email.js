const maskEmail = (email) => {
    const trimmed = email.trim();
    const username = trimmed.slice(0, trimmed.indexOf('@'));
    const domain = trimmed.slice(trimmed.indexOf('@'));
    let masked;
    if (username.length > 2) {
        masked = username.slice(0, 1) + '***' + domain;
    } else {
        masked = trimmed;
    }
    return masked;
}

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)
