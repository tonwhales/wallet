import { wordlist } from '@ton/crypto/dist/mnemonic/wordlist';

// Create a Set for O(1) lookup of BIP39 words
const bip39WordSet = new Set(wordlist);

// Redact whole runs, including phrases embedded in a longer log message.
function removeSeedPhrases(input: string): string {
    return input.replace(/\b[a-zA-Z]+(?:\s+[a-zA-Z]+){11,}\b/g, text => {
        const words = text.split(/\s+/);
        const separators = text.match(/\s+/g) ?? [];
        let output = '';
        let start = 0;
        while (start < words.length) {
            let end = start;
            while (end < words.length && bip39WordSet.has(words[end].toLowerCase())) {
                end++;
            }
            if (end - start >= 12) {
                output += '[seed_phrase_removed]' + (separators[end - 1] ?? '');
            } else {
                for (let i = start; i < end; i++) {
                    output += words[i] + (separators[i] ?? '');
                }
            }
            if (end < words.length) {
                output += words[end] + (separators[end] ?? '');
            }
            start = end + 1;
        }
        return output;
    });
}

/**
 * Sanitize URL query parameters that might contain secrets
 * Replaces long alphanumeric values in query strings with placeholders
 */
function sanitizeUrlParams(input: string): string {
    // Match URLs with query parameters
    return input.replace(
        /(https?:\/\/[^\s?#]*)\?([^\s#]*)/gi,
        (match, baseUrl, queryString) => {
            // Sanitize individual query parameters
            const sanitizedParams = queryString.replace(
                /([^=&]+)=([^&]*)/g,
                (paramMatch: string, key: string, value: string) => {
                    // Sanitize long alphanumeric values (potential tokens/sessions)
                    if (value.length >= 20 && /^[A-Za-z0-9_\-+/=]+$/.test(value)) {
                        return `${key}=[secret_param]`;
                    }
                    return paramMatch;
                }
            );
            return `${baseUrl}?${sanitizedParams}`;
        }
    );
}

/**
 * Sanitize URL path segments that might contain session IDs or secrets
 * e.g., /connect/{session_id} -> /connect/[secret_path]
 */
function sanitizeUrlPaths(input: string): string {
    // Match URLs and sanitize long path segments that look like tokens
    return input.replace(
        /(https?:\/\/[^\s]*)/gi,
        (url) => {
            try {
                // Split URL into parts
                const questionIndex = url.indexOf('?');
                const hashIndex = url.indexOf('#');
                let pathEnd = url.length;
                if (questionIndex !== -1) pathEnd = Math.min(pathEnd, questionIndex);
                if (hashIndex !== -1) pathEnd = Math.min(pathEnd, hashIndex);

                const pathPart = url.substring(0, pathEnd);
                const rest = url.substring(pathEnd);

                // Sanitize path segments that look like secrets (long base64/alphanumeric)
                const sanitizedPath = pathPart.replace(
                    /\/([A-Za-z0-9_\-+/=]{20,})/g,
                    '/[secret_path]'
                );

                return sanitizedPath + rest;
            } catch {
                return url;
            }
        }
    );
}

export function sanitizeErrorData(input: string): string {
    if (!input) return input;

    let sanitized = input;

    // First sanitize URLs (before other patterns might corrupt them)
    sanitized = sanitizeUrlPaths(sanitized);
    sanitized = sanitizeUrlParams(sanitized);

    sanitized = sanitized
        // hex with 0x prefix, 20+ chars
        .replace(/0x[0-9A-Fa-f]{20,}/g, "[hex_string_data]")
        // hex with separators (like MAC addresses, but longer)
        .replace(/(?:[0-9A-Fa-f]{2}(?:(?::| |-)[0-9A-Fa-f]{2}){9,})/g, "[hex_string_data]")
        // pure hex, 40+ chars (to avoid false positives, increased threshold)
        .replace(/\b[0-9A-Fa-f]{40,}\b/g, "[hex_string_data]")
        // A labelled Base58 key can be shorter than the general token threshold.
        .replace(/(\b[Kk]ey:\s*)[1-9A-HJ-NP-Za-km-z]{20,31}\b/g, "$1[base58_string_data]")
        // base64 strings, 32+ chars (session tokens, keys, etc.)
        .replace(/\b[A-Za-z0-9+/]{32,}={0,2}(?![A-Za-z0-9+/=])/g, "[base64_string_data]")
        // base58, 32+ chars (increased threshold to avoid false positives)
        .replace(/\b[1-9A-HJ-NP-Za-km-z]{32,}\b/g, "[base58_string_data]")
        // uint8array representation, 20+ elements
        .replace(/\d{1,3}(?:,\d{1,3}){19,}/g, "[uint8array_object]");

    // Remove potential seed phrases
    sanitized = removeSeedPhrases(sanitized);

    return sanitized;
}
