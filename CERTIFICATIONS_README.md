# DevLog Certifications

This section documents the certifications earned during the learning journey.

## How to add a new certificate

1.  **Prepare the image**:
    *   Format: PNG or JPG.
    *   Location: `/public/certificates/`
    *   Naming Convention: `[platform]-[course-slug].[ext]` (e.g., `coursera-machine-learning.png`)

2.  **Update the data**:
    *   Open `/src/content/certifications.ts`.
    *   Add a new entry to the `CERTIFICATIONS` array following the `Certification` interface.

3.  **Fields**:
    *   `id`: Unique string ID.
    *   `title`: Full name of the certificate.
    *   `platform`: Issuing platform (e.g., Coursera, Udemy).
    *   `issuedBy`: Specific organization if applicable.
    *   `issueDate`: Format `YYYY-MM`.
    *   `topic`: One of the predefined topics.
    *   `certificateImage`: The filename you used in step 1.
    *   `courseUrl`: Link to the original course or verification page.
    *   `featured`: Set to `true` to show on the homepage.

## Technical Details

*   **Animations**: Powered by Framer Motion.
*   **Icons**: Lucide React.
*   **Styling**: Tailwind CSS with theme-aware variables.
*   **Lightbox**: Custom implementation with keyboard navigation and smooth transitions.
