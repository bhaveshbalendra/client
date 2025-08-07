# Lawxygen Admin Backend

A modular Node.js/Express backend for the Lawxygen admin panel with MVC architecture and individual blog folder structure.

## 🏗️ Project Structure

```
admin/backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database configuration and file paths
│   ├── controllers/
│   │   ├── index.js             # Controller exports
│   │   ├── blogController.js     # Blog request handlers
│   │   └── healthController.js   # Health check handlers
│   ├── middleware/
│   │   ├── upload.js            # File upload configuration (multer)
│   │   ├── errorHandler.js      # Global error handling middleware
│   │   └── validation.js        # Request validation middleware
│   ├── routes/
│   │   ├── index.js             # Main routes index
│   │   └── blogRoutes.js        # Blog-related routes
│   ├── services/
│   │   └── blogService.js       # Business logic for blog operations
│   ├── scripts/
│   │   └── migrateBlogs.js      # Migration script for blog structure
│   ├── app.js                   # Express app configuration
│   └── server.js                # Server entry point
├── data/                        # Data storage (if needed)
├── uploads/                     # File uploads (if needed)
├── package.json
└── README.md
```

## 📁 Blog Data Structure

Each blog is stored in its own folder with the following structure:

```
lawxygen/src/data/blogs/
├── {blog-id-1}/
│   ├── data.json               # Blog metadata and content
│   └── images/                 # Blog-specific images
│       ├── image1.jpg
│       └── image2.png
├── {blog-id-2}/
│   ├── data.json
│   └── images/
│       └── featured.jpg
└── ...
```

### Blog Data Format (`data.json`)

```json
{
  "id": "uuid-string",
  "title": "Blog Title",
  "excerpt": "Blog excerpt...",
  "content": "<p>HTML content...</p>",
  "author": "Author Name",
  "category": "Category",
  "tags": ["tag1", "tag2"],
  "status": "published|draft",
  "featured": true|false,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "images": [
    {
      "filename": "image1.jpg",
      "originalName": "original.jpg",
      "path": "/blogs/{blog-id}/images/image1.jpg"
    }
  ]
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
cd admin/backend
npm install
```

### Running the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

### Migration from Old Structure

If you have existing blog data in the old `blogs.json` format, run the migration:

```bash
npm run migrate
```

This will:

1. Read existing blogs from `lawxygen/src/data/blogs.json`
2. Create individual folders for each blog
3. Move images to blog-specific folders
4. Update image paths in the data

## 📁 Module Structure

### 1. **Config Module** (`src/config/`)

- **database.js**: Manages file paths and data directory initialization
- Handles paths to lawxygen data folder and uploads directory
- Ensures required directories exist on startup
- Provides helper functions for blog folder management

### 2. **Controllers Module** (`src/controllers/`)

- **blogController.js**: Handles HTTP requests and responses for blog operations
- **healthController.js**: System health and status endpoints
- **index.js**: Centralized controller exports
- Separates HTTP logic from business logic

### 3. **Middleware Module** (`src/middleware/`)

- **upload.js**: Multer configuration for file uploads
- **errorHandler.js**: Global error handling with specific error types
- **validation.js**: Request validation and sanitization
- Handles file size limits, file type validation, and input validation

### 4. **Routes Module** (`src/routes/`)

- **index.js**: Main routes aggregator
- **blogRoutes.js**: Blog CRUD operations with validation
- Clean separation of route logic from business logic

### 5. **Services Module** (`src/services/`)

- **blogService.js**: Business logic for blog operations
- Handles data persistence, file management, and data validation
- Separates business logic from HTTP handlers

### 6. **Scripts Module** (`src/scripts/`)

- **migrateBlogs.js**: Migration script for converting old blog structure to new folder-based structure

### 7. **App Module** (`src/app.js`)

- Express application setup
- Middleware configuration
- Route mounting
- Error handling setup
- Static file serving for blog images

### 8. **Server Module** (`src/server.js`)

- Server entry point
- Port configuration
- Startup logging

## 🔧 API Endpoints

### Blog Management

- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/:id` - Get blog by ID
- `POST /api/blogs` - Create new blog (with file upload)
- `PUT /api/blogs/:id` - Update blog (with file upload)
- `DELETE /api/blogs/:id` - Delete blog
- `GET /api/blogs/stats/overview` - Get blog statistics
- `GET /api/blogs/search` - Search blogs with filters

### Health Check

- `GET /api/health` - Server health status
- `GET /api/health/system` - System information
- `GET /api/health/status` - API status overview

### File Uploads

- `GET /uploads/:filename` - Serve uploaded files
- `GET /blogs/:blogId/images/:filename` - Serve blog images

## 📦 Key Features

### ✅ **Individual Blog Folders**

- Each blog has its own folder with unique ID
- Blog data stored in `data.json` file
- Images stored in blog-specific `images/` folder
- Better organization and scalability

### ✅ **MVC Architecture**

- **Models**: Data structure and validation
- **Views**: JSON responses
- **Controllers**: Request/response handling
- Clear separation of concerns

### ✅ **Request Validation**

- Input sanitization and validation
- File upload validation
- UUID format validation
- Search parameter validation

### ✅ **Enhanced Error Handling**

- Detailed error messages
- Proper HTTP status codes
- Validation error details
- Structured error responses

### ✅ **File Upload Management**

- Image file validation
- Automatic file naming
- File size limits (10MB)
- Cleanup on deletion
- Blog-specific image storage

### ✅ **Search & Filtering**

- Full-text search across blog content
- Category filtering
- Status filtering
- Featured post filtering

### ✅ **System Monitoring**

- Health check endpoints
- System resource monitoring
- API status tracking
- Performance metrics

### ✅ **Security**

- CORS configuration
- File type validation
- Request size limits
- Input sanitization

## 🔄 Adding New Features

### To add a new controller:

1. Create controller file in `src/controllers/`
2. Add business logic in `src/services/`
3. Create routes in `src/routes/`
4. Mount routes in `src/routes/index.js`

### To add new middleware:

1. Create middleware file in `src/middleware/`
2. Import and use in routes or `src/app.js`

### To add new validation:

1. Add validation functions in `src/middleware/validation.js`
2. Apply to routes as needed

## 🛠️ Development

### Environment Variables

```bash
PORT=5000  # Server port (default: 5000)
NODE_ENV=development  # Environment (development/production)
```

### API Response Format

```json
{
  "message": "Success message",
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response Format

```json
{
  "error": "Error type",
  "message": "Human readable message",
  "details": ["Specific validation errors"],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### File Structure Benefits

- **Scalability**: Easy to add new features
- **Maintainability**: Clear separation of concerns
- **Testability**: Modular structure enables unit testing
- **Reusability**: Services can be reused across controllers
- **Organization**: Individual blog folders for better data management

## 📝 Notes

- All blog data is stored in individual folders under `lawxygen/src/data/blogs/`
- Each blog has its own `data.json` file and `images/` folder
- Uploaded files go to blog-specific image folders
- The backend integrates with the lawxygen frontend seamlessly
- File uploads support multiple images per blog post
- Automatic cleanup of files when blogs are deleted
- Enhanced validation prevents invalid data
- Search functionality supports multiple filters
- Migration script available for converting old structure
