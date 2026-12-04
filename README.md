# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## RFQ PHP backend and database

The quote form sends a request to `POST /api/rfq.php`. The PHP code is in
`backend/api/rfq.php`; it is not bundled into the React JavaScript. The browser
can call this public endpoint, but database and mail credentials stay in the
server-side `.env` file.

### Local setup

You need PHP 8.1 or later with `pdo_mysql` and `openssl` enabled, Composer, and a
MySQL/MariaDB server.

1. Install the PHP mail and environment packages:

   ```sh
   composer install
   ```

2. Create the database: open `database/rfq.sql` in phpMyAdmin or MySQL Workbench
   and run it. This creates `milan_chemicals`, the `rfq_products` catalog, and
   the `rfq_requests` table.
3. Create a `private` folder in the project root and copy `.env.example` to
   `private/.env`. Set the SMTP settings, including the private recipient
   address in `RFQ_TO_EMAIL`. For local development, PHP defaults to MySQL
   `root` with no password when `APP_ENV=local`; set `DB_USER` and
   `DB_PASSWORD` in `private/.env` if your local MySQL needs them. Production
   must use a dedicated MySQL user and password. Change `APP_KEY` to a long
   random secret; for Gmail, use an App Password with 2-Step Verification
   enabled. `private/.env` is ignored by Git and is outside the PHP web root.
4. Start the PHP API and Vite frontend in separate terminals:

   ```sh
   php -S 127.0.0.1:8000 -t backend
   npm run dev
   ```

   Vite forwards `/api` calls to the PHP server. To submit a test request,
   provide a real product, contact details, and quantity in kilograms.
5. In phpMyAdmin, open `milan_chemicals` → `rfq_requests` to see submissions.
   The `email_status` column shows whether the email was sent or failed.

### Production

Deploy the frontend and PHP backend to hosting that supports PHP and MySQL. Map
the public path `/api/rfq.php` to `backend/api/rfq.php` on the PHP host, and
configure the production environment variables there. If the frontend and API
use different domains, set `VITE_API_URL` before building and add the frontend
origin to `RFQ_ALLOWED_ORIGINS`. If using a `.env` file on the PHP host, keep it
outside the web root and place it in the backend's configured private folder.

The API validates request fields and product IDs on the server, stores each
request in MySQL, and sends an email to `RFQ_TO_EMAIL`. It allows up to five
requests from an IP address per 15-minute window; only a keyed hash of the IP is
stored.
