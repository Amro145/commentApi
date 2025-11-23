# Comment API

A lightweight, serverless comment system API built with [Hono](https://hono.dev/) and deployed on [Cloudflare Workers](https://workers.cloudflare.com/). This API allows you to add a commenting system to any blog or website using Cloudflare's edge network and D1 database.

## 🚀 Features

- **Serverless & Fast**: Runs on Cloudflare Workers for global, low-latency responses
- **RESTful API**: Simple and intuitive endpoints for managing comments
- **CORS Enabled**: Works seamlessly with frontend applications
- **D1 Database**: Uses Cloudflare's D1 SQLite database for persistent storage
- **Slug-based Comments**: Organize comments by post/page slug
- **Lightweight**: Built with Hono, a fast and minimal web framework

## 🛠️ Tech Stack

- **Framework**: [Hono](https://hono.dev/) v4.10.6
- **Runtime**: Cloudflare Workers
- **Database**: Cloudflare D1 (SQLite)
- **Package Manager**: npm
- **Testing**: Vitest

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A [Cloudflare account](https://dash.cloudflare.com/sign-up) (free tier works)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) (installed as dev dependency)

## 📦 Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd comment-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Cloudflare D1 Database

First, create a D1 database:

```bash
npx wrangler d1 create d1-example
```

This will output a database ID. Update the `wrangler.jsonc` file with your database details:

```jsonc
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "d1-example",
    "database_id": "your-database-id-here",
    "remote": true
  }
]
```

### 4. Initialize the Database Schema

Execute the SQL schema to create the necessary tables:

```bash
npx wrangler d1 execute d1-example --remote --file=./schemas/schema.sql
```

## 🚀 Development

### Run Locally

Start the development server:

```bash
npm run dev
# or
npx wrangler dev
```

The API will be available at `http://localhost:8787`

### Run Tests

```bash
npm test
```

## 🌐 Deployment

Deploy to Cloudflare Workers:

```bash
npm run deploy
# or
npx wrangler deploy
```

Your API will be deployed to: `https://comment-api.<your-subdomain>.workers.dev`

## 📖 API Endpoints

### Get Comments for a Post

Retrieve all comments for a specific post/page.

**Endpoint**: `GET /api/post/:id/comments`

**Parameters**:
- `:id` - The slug/identifier of the post

**Example**:
```bash
curl https://comment-api.amroaltayeb14.workers.dev/api/post/hello-world/comments
```

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "author": "John Doe",
    "body": "Great article!",
    "slug": "hello-world",
    "created_at": "2025-11-23 04:00:00",
    "updated_at": "2025-11-23 04:00:00"
  }
]
```

### Create a Comment

Add a new comment to a post/page.

**Endpoint**: `POST /api/post/:id/comments`

**Parameters**:
- `:id` - The slug/identifier of the post

**Request Body**:
```json
{
  "author": "John Doe",
  "body": "This is a great post!"
}
```

**Example**:
```bash
curl -X POST https://comment-api.amroaltayeb14.workers.dev/api/post/hello-world/comments \
  -H "Content-Type: application/json" \
  -d '{"author":"John Doe","body":"Great article!"}'
```

**Response** (201 Created):
```json
[
  {
    "id": 1,
    "author": "John Doe",
    "body": "Great article!",
    "slug": "hello-world",
    "created_at": "2025-11-23 04:00:00",
    "updated_at": "2025-11-23 04:00:00"
  }
]
```

**Error Response** (400 Bad Request):
```json
{
  "error": "Missing author or body"
}
```

## 📁 Project Structure

```
comment-api/
├── src/
│   └── index.js          # Main application file with API routes
├── schemas/
│   └── schema.sql        # Database schema and seed data
├── test/
│   └── index.spec.js     # Test files
├── wrangler.jsonc        # Cloudflare Workers configuration
├── package.json          # Project dependencies and scripts
├── vitest.config.js      # Vitest configuration
└── README.md             # This file
```

## 🗄️ Database Schema

The `comments` table has the following structure:

| Column       | Type      | Description                          |
|-------------|-----------|--------------------------------------|
| `id`        | INTEGER   | Primary key (auto-increment)         |
| `author`    | TEXT      | Name of the comment author           |
| `body`      | TEXT      | Comment content                      |
| `slug`      | TEXT      | Post/page identifier                 |
| `created_at`| TIMESTAMP | When the comment was created         |
| `updated_at`| TIMESTAMP | When the comment was last updated    |

An index is created on the `slug` column for faster queries.

## 🔧 Configuration

### Environment Variables

This project uses Cloudflare Workers bindings instead of traditional environment variables. The D1 database binding is configured in `wrangler.jsonc`.

### CORS

CORS is enabled by default for all origins. To restrict CORS, modify the middleware in `src/index.js`:

```javascript
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Useful Links

- [Hono Documentation](https://hono.dev/)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Cloudflare D1 Documentation](https://developers.cloudflare.com/d1/)
- [Wrangler CLI Documentation](https://developers.cloudflare.com/workers/wrangler/)

## 📧 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Built with ❤️ using Hono and Cloudflare Workers
