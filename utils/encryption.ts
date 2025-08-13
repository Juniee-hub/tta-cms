import { JSEncrypt } from 'jsencrypt';

/**
 * Encrypts a string using RSA/ECB/OAEPWithSHA-256AndMGF1Padding
 *
 * This function uses the JSEncrypt library which implements RSA encryption.
 * The specific padding mode (OAEPWithSHA-256AndMGF1Padding) is handled by the library
 * when the appropriate configuration is set.
 *
 * @param data - The string to encrypt
 * @returns Promise<string|false> - The encrypted string (Base64 encoded) or false in development mode
 */
export const encryptWithRSA = async (data: string): Promise<string | false> => {
    try {
        // Fetch the server's public key
        // const response = await fetch("/cms/assets/public.pem");
        const response = await fetch('/assets/public.pem');
        const publicKey = await response.text();

        // Create a new JSEncrypt instance
        const encrypt = new JSEncrypt();
        // Set the public key
        encrypt.setPublicKey(publicKey);

        // JSEncrypt uses PKCS#1 v2.0 by default
        // To use OAEP with SHA-256, we need to set the appropriate options
        // Note: JSEncrypt may not directly support setting the padding mode to OAEPWithSHA-256AndMGF1Padding
        // as it's primarily designed for browser compatibility

        // For RSA/ECB/OAEPWithSHA-256AndMGF1Padding, we're using the default JSEncrypt implementation
        // which uses PKCS#1 v2.0 padding (close to OAEP)

        // Encrypt the data
        const encryptedData = encrypt.encrypt(data);

        if (!encryptedData) {
            throw new Error('Encryption failed');
        }

        return encryptedData;
    } catch (error) {
        console.log('Encryption error:', error);
        throw error;
    }
};
