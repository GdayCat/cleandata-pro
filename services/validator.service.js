const { parsePhoneNumberFromString } = require('libphonenumber-js');
const validator = require('validator');

class ValidatorService {
    /**
     * Format and validate phone numbers
     */
    formatPhone(phone, country = 'US') {
        const phoneNumber = parsePhoneNumberFromString(phone, country);
        if (!phoneNumber || !phoneNumber.isValid()) {
            return { isValid: false, error: 'Invalid phone number for specified country' };
        }

        return {
            isValid: true,
            e164: phoneNumber.format('E.164'),
            national: phoneNumber.formatNational(),
            international: phoneNumber.formatInternational(),
            uri: phoneNumber.getURI(),
            country: phoneNumber.country,
            type: phoneNumber.getType() || 'unknown'
        };
    }

    /**
     * Verify email and check for disposable domains
     */
    verifyEmail(email) {
        if (!validator.isEmail(email)) {
            return { isValid: false, error: 'Invalid email syntax' };
        }

        const domain = email.split('@')[1].toLowerCase();

        // Simplified disposable list for demonstration
        const disposableDomains = ['temp-mail.org', 'guerrillamail.com', '10minutemail.com', 'mailinator.com'];
        const isDisposable = disposableDomains.includes(domain);

        return {
            isValid: true,
            email: email.toLowerCase(),
            isDisposable,
            domain
        };
    }

    /**
     * Polish names (Proper Capitalization)
     */
    polishName(name) {
        if (!name || typeof name !== 'string') return '';

        // Basic cleaning
        let cleanName = name.trim().toLowerCase();

        // Capitalize first letter of each word
        cleanName = cleanName.replace(/(^|\s)\S/g, l => l.toUpperCase());

        // Handle special cases (Mc, O', etc.)
        // Irish/Scottish names like McCarthy
        cleanName = cleanName.replace(/(\bMc)([a-z])/g, (match, p1, p2) => p1 + p2.toUpperCase());
        // Names with apostrophes like O'Reilly
        cleanName = cleanName.replace(/(\b[A-Z]')([a-z])/g, (match, p1, p2) => p1 + p2.toUpperCase());
        // Hyphenated names
        cleanName = cleanName.replace(/-([a-z])/g, (match, p1) => '-' + p1.toUpperCase());

        return cleanName;
    }
}

module.exports = new ValidatorService();
