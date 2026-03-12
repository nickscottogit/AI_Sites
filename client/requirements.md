## Packages
react-hook-form | Form state management for the intake form
@hookform/resolvers | Zod resolver for form validation
framer-motion | Smooth page transitions and micro-interactions
date-fns | Human-readable date formatting for admin dashboard
lucide-react | Essential icons for navigation and actions

## Notes
- App uses a soft civic color palette (blues, warm grays)
- Authentication is session-based via /api/admin/login
- The status lookup feature assumes a public endpoint `/api/requests/status-lookup` might be needed, or relies on letting it fail if missing from backend contract.
- CSV export uses window.open('/api/requests/export') assuming standard browser download behavior.
