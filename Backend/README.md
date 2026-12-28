# Perfect Building Construction · Backend

## Start in IntelliJ IDEA

Open the folder containing pom.xml as a Maven project. Use JDK 17. In the IntelliJ PowerShell terminal run:

    .\Start-PBC.cmd

Choose a private password at the hidden prompt. The username is **admin**. Once Spring has started, open [the admin dashboard](http://localhost:8080/admin.html). The launcher uses the local dev profile and binds to the loopback interface. Stop the older backend first if it occupies port 8080. On systems that restrict PowerShell scripts, use the Java run configuration below.

Alternatively, run PbcBackendApplication with this folder as the working directory. Set SERVER_ADDRESS=127.0.0.1 and PBC_ADMIN_PASSWORD in the local run environment. Use 14 or more characters and at most 72 UTF-8 bytes. Missing or invalid configuration disables admin login. Do not commit credentials. The example environment file is a reference, not automatically loaded.

## Try a complete workflow

1. Run the existing React app on localhost:5173. Leave VITE_API_BASE_URL at http://localhost:8080. Submit a fictional contact inquiry.
2. Open admin.html and choose Inquiries. Set the status to CONTACTED and save. Reload and sign in again to check persistence.
3. Submit a test quote with a PDF, JPG or PNG. The admin can download it from Quotes and change its status. Limit of five files, 10 MB per file and 25 MB per request including form overhead. Header checks are not a malware scanner.
4. Edit the catalog in Projects or Services. Check /api/v1/projects and /api/v1/services. The existing public React catalog still reads local data files.
5. Run .\Start-PBC.cmd -Test or open WorkflowTest.java and run the class in IntelliJ. Tests use an in-memory database and synthetic records. Maven needs internet access on first use.

## API access

POST /api/v1/auth/login takes JSON username and password. Supply the returned accessToken in the Authorization header as Bearer followed by a space and the token. Tokens last 30 minutes. This is a single-admin, single-process design. Restarting rotates the signing key. Sign-out clears the browser's in-memory token. Previously issued tokens remain valid until expiry or restart.

Public routes include health, catalog reads, contact and quote submissions, AI chat and estimates, the sign-in page and Swagger. Admin access is required for customer lists, uploads, advisor history, catalog writes and the following routes.

| Method | Route | Purpose |
|---|---|---|
| GET | /api/v1/admin/dashboard | Counts and pending work |
| PATCH | /api/v1/admin/inquiries/{id}/status | NEW, CONTACTED or CLOSED |
| PATCH | /api/v1/admin/quotes/{id}/status | PENDING_REVIEW, IN_PROGRESS, QUOTED, ACCEPTED or DECLINED |
| POST | /api/v1/projects or /api/v1/services | Create a record |
| PUT, DELETE | /api/v1/projects/{id} or /api/v1/services/{id} | Replace or delete by numeric ID |
| GET | /uploads/{name} | Download a stored attachment |

PATCH body example — {"status":"CONTACTED"}. Service lookup by GET uses the slug. The development database seeds empty catalogs on startup unless PBC_SEED=false. The PostgreSQL profile does not seed by default. H2 console is disabled.

## Optional SMTP alerts

Configure SPRING_MAIL_HOST, SPRING_MAIL_PORT, SPRING_MAIL_USERNAME, SPRING_MAIL_PASSWORD, PBC_NOTIFY_FROM and PBC_NOTIFY_TO for a STARTTLS mail server. Notifications contain the record type and ID only. Delivery is best effort after saving. No email is sent by default.

## Deployment notes

This folder is a source-only copy. It has its own database under data and files under uploads. Back up the original folders before migration. Stop both applications before moving a file database. Review schema changes on a staging copy. Before exposing this app publicly configure TLS, limits on public submissions and login attempts, upload scanning, managed secrets and durable storage. Keep the UI and backend on the same origin for admin access. Review which customer messages can go to external AI providers.

## Switching to PostgreSQL

1. Set DB_PASSWORD in your terminal environment to a private PostgreSQL password. Start PostgreSQL locally or with Docker using that same environment.
   ```powershell
   docker compose up -d
   ```
2. Run with the `postgres` profile:
   ```powershell
   $env:SPRING_PROFILES_ACTIVE="postgres"
   .\mvnw.cmd spring-boot:run
   ```

## Enabling Live AI (Gemini or OpenAI)

Set either environment variable before running (Gemini is checked first):
```powershell
$env:GEMINI_API_KEY="your-gemini-api-key"
# or
$env:OPENAI_API_KEY="your-openai-api-key"
```
When no API key is set, the AI endpoints automatically use the built-in **PBC Local Advisor** engine so the chat & estimator preview always work out of the box.

## Main API Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Status, active DB profile & AI provider |
| `GET` | `/api/v1/projects` | List/filter projects (`?category=`) |
| `POST` | `/api/v1/projects` | Create project |
| `GET` | `/api/v1/services` | List all 8 services |
| `POST` | `/api/v1/inquiries` | Save Contact form inquiry |
| `POST` | `/api/v1/quotes` | Save Quote request (JSON or multipart file upload) |
| `POST` | `/api/v1/ai/chat` | AI Construction Advisor chat |
| `POST` | `/api/v1/ai/estimate` | AI Cost & Timeline Estimator (INR breakdown) |
| `GET` | `/api/v1/ai/history` | Recent AI conversation/estimate logs |
