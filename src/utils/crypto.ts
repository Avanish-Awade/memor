import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";

// We require a 32-byte (256-bit) key. For the demo, we provide a static fallback 
// if one isn't defined in the environment. In production, NEVER hardcode this.
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "a".repeat(32);

export function encrypt(text: string): string {
  if (!text) return text;
  
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(ENCRYPTION_KEY), iv);
  
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  
  const authTag = cipher.getAuthTag().toString("hex");
  
  // Format: iv:authTag:encryptedText
  return `${iv.toString("hex")}:${authTag}:${encrypted}`;
}

export function decrypt(ciphertext: string): string {
  if (!ciphertext) return ciphertext;
  
  try {
    const parts = ciphertext.split(":");
    if (parts.length !== 3) return ciphertext; // Return as-is if it doesn't match our format (e.g. unencrypted legacy data)
    
    const [ivHex, authTagHex, encryptedHex] = parts;
    
    const decipher = crypto.createDecipheriv(
      ALGORITHM,
      Buffer.from(ENCRYPTION_KEY),
      Buffer.from(ivHex, "hex")
    );
    
    decipher.setAuthTag(Buffer.from(authTagHex, "hex"));
    
    let decrypted = decipher.update(encryptedHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    
    return decrypted;
  } catch (error) {
    console.error("Decryption failed:", error);
    return "[[ ENCRYPTED_DATA_UNREADABLE ]]";
  }
}
