# Application Folder

## Purpose

The purpose of this folder is to store all the source code and related files for your team's application. Source code MUST NOT be in any of folder. <strong>YOU HAVE BEEN WARNED</strong>

You are free to organize the contents of the folder as you see fit. But remember your team is graded on how you use Git. This does include the structure of your application. Points will be deducted from poorly structured application folders.

## Project Structure

### about-team/

The main Next.js application following the **Backend For Frontend (BFF)** architecture pattern.

This is a unified full-stack Next.js application that includes:

- **Frontend**: React components, pages, and UI
- **Backend API**: Next.js API routes in `src/app/api/`
- **Database Layer**: Knex.js ORM with MySQL
- **Migrations & Seeds**: Database schema management in `server/`

#### Key Features:

- Single deployment unit for AWS EC2
- No CORS issues (frontend and backend in same app)
- Built-in API routes instead of separate Express server
- Database connection pooling and migrations
- Environment-based configuration

#### Getting Started:

```bash
cd about-team
npm install
npm run db:setup    # Setup database
npm run dev         # Start development server
```

See `about-team/SERVER_README.md` for detailed documentation on:

- API endpoints
- Database setup
- Deployment to AWS EC2
- Environment configuration

## Architecture Decision

This project uses the **BFF (Backend For Frontend)** pattern where the backend is integrated into the Next.js application rather than being a separate Express server. This provides:

1. **Simplified Deployment**: Single application to deploy on EC2
2. **Better Performance**: API routes run in the same Node.js process
3. **Easier Development**: No CORS configuration needed
4. **Type Safety**: Can share types between frontend and backend
5. **Unified Tooling**: One package.json, one build process
