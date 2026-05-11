export interface Certification {
  id: string;
  title: string;
  platform: string;
  platformLogo?: string;        // path to platform logo in /public/logos/
  issuedBy: string;             // organisation name (e.g., "Amazon Web Services")
  issueDate: string;            // "YYYY-MM" format
  expiryDate?: string;          // "YYYY-MM" or "Lifetime"
  credentialId?: string;        // optional credential/certificate ID
  topic: "DSA" | "Java" | "AI/ML" | "OS" | "Databases" | "Networking" | "Tools" | "Cloud" | "Other";
  certificateImage: string;     // filename in /public/certificates/
  courseUrl: string;            // original course or resource URL
  description?: string;         // optional 1-2 line description of what was covered
  featured: boolean;
  skills: string[];             // array of skills covered (e.g., ["React", "Next.js", "TypeScript"])
}

export const CERTIFICATIONS: Certification[] = [];
