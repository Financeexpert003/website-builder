# SHOOTIX Cinematic Production Website

## Experience
- Replace the starter screen with a complete, responsive SHOOTIX website: Home, Who We Are, What We Do, Portfolio, Shoot Gallery, Creator Gallery, and Contact.
- Build a distinctive black, white, and electric-green identity with a reusable text wordmark until the supplied logo is available.
- Add clear navigation, a strong cinematic homepage, editorial project showcases, service details, creator profiles, image/video viewing interactions, and a polished footer.
- Create original production imagery and use it in the main visual sections; respect reduced-motion preferences and keep mobile controls usable.
- Make portfolio filters, gallery lightbox, project viewing, mobile navigation, and form validation work. Avoid claiming unverified clients or inventing contact details.
- Give every page its own title, description, Open Graph title/description/type, and Twitter card metadata.
- Connect valid enquiries to Lovable Cloud after it is enabled; show a clear confirmation only after a successful save.

## Technical decisions
- Use TanStack Start file-based routes and shared React components; keep all pages public and add page-specific `head()` metadata.
- Use semantic design tokens in `src/styles.css`, and existing design-system controls for interactive UI.
- Store generated media through the project asset flow and keep only asset pointers in source control.
- Validate enquiry data on the client and server. Lovable Cloud activation and an approved data schema are prerequisites for persistent submissions.

## Not supplied yet
- SHOOTIX logo, public email address, and WhatsApp number are requested separately; use a wordmark and omit unverified contact details until supplied.
