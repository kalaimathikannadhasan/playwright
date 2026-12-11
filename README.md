# Dynamic Playwright MFE Starter

Small starter structure for a Micro Frontend-based Excel-driven Playwright automation project.

## Structure
- `host-app/` - React host dashboard
- `url-upload/` - Remote for website URL and Excel upload
- `test-manager/` - Remote for previewing test cases
- `execution-monitor/` - Remote for execution status
- `backend/` - Node.js API and Playwright engine

## Suggested build order
1. Set up Webpack 5 Module Federation for host and remotes.
2. Build URL + Excel upload.
3. Add backend Excel parsing with ExcelJS.
4. Execute approved test steps using Playwright.
5. Add live status updates and reports.

Note: This is a lightweight scaffold, not a fully working application yet.
