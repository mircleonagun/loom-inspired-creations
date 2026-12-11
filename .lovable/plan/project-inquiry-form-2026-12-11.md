# Project inquiry form

## User experience
- Add service, budget, timeline, and project-details fields to the contact form while retaining the existing contact fields.
- Provide clear required-field validation, submission progress, success, and failure states.

## Data handling
- Enable Lovable Cloud and save every valid inquiry in a `contact_submissions` table.
- Keep submissions private from visitors and send a notification to the project owner's Lovable sign-in address after a successful save.

## Technical details
- Validate inputs with Zod in the browser and again inside a TanStack server function.
- Create the table with row-level security and appropriate grants; perform inserts only from server code.
- Use the existing service and budget options, and add practical timeline choices.

## Verification
- Submit a test inquiry through the contact page, confirm the stored row and owner notification, then remove only that test row.
