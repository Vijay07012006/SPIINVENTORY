# Security status
This inventory/e-commerce project is a learning prototype. Keep it on synthetic data until an independent access-control and deployment review is complete.

A tracked local environment configuration has been removed from the current tree. Its historical JWT signing value must be treated as exposed if it was ever reused in any deployment. Replace it privately in the appropriate hosting environment and invalidate sessions affected by the old signing value; a Git change cannot rotate live credentials. A local MongoDB connection URI by itself does not establish remote database exposure. No production credential value should be committed, shared or printed.

Copy the blank example configuration to a private local environment file and use independently generated secrets. Startup now fails closed if mandatory signing/database/lifetime configuration is absent. Administrator creation and full user listing require a verified administrator token; initial administrator provisioning should occur through a separately reviewed operator process, not an unauthenticated route.

Existing vendored dependencies, build artifacts, file uploads and other authorization routes require separate review. Removing a tracked environment file does not remove its historical copies from Git. Do not rewrite history or delete production records without an approved recovery plan.

Report concerns privately to the repository owner with a synthetic reproduction, not raw credential values or user data.
