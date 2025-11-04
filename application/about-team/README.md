This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Project Structure

This application consists of:

- **Frontend**: Next.js application (runs on port 3000)
- **Backend**: Express API server in the `server/` folder (runs on port 3001)

## Getting Started

### Installation

First, install dependencies for both frontend and backend:

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Running the Application

To run both the frontend and backend together:

```bash
npm run dev
```

This will start:

- Next.js frontend at [http://localhost:3000](http://localhost:3000)
- Express backend at [http://localhost:3001](http://localhost:3001)

You can also run them separately:

```bash
# Run only the frontend
npm run dev:next

# Run only the backend
npm run dev:server
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Backend API

The backend API is available at `http://localhost:3001`. You can access it directly or through Next.js API routes at `/api/*`.

Example endpoints:

- `GET /api/health` - Health check endpoint

For detailed information about the backend integration, see [SERVER_SETUP.md](./SERVER_SETUP.md).

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
