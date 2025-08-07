# Lawxygen Blog System

A comprehensive blog management system with admin interface and frontend display.

## Project Structure

```
client/
├── admin/
│   ├── backend/          # Express.js API server
│   └── frontend/         # React admin dashboard
└── lawxygen/             # Main React frontend
```

## Features

### Admin System

- **Rich Text Editor**: Create and edit blog posts with React Quill
- **Image Upload**: Upload multiple images with preview
- **Blog Management**: CRUD operations for blog posts
- **Dashboard**: Statistics and recent posts overview
- **Search & Filter**: Find posts by title, category, and status

### Frontend Display

- **Blog Listing**: Display all published blog posts
- **Individual Post Pages**: Full blog post display with rich content
- **Search & Categories**: Filter posts by category and search
- **Related Posts**: Show related posts based on category
- **Responsive Design**: Mobile-friendly layout

## Setup Instructions

### 1. Install Dependencies

#### Admin Backend

```bash
cd admin/backend
npm install
```

#### Admin Frontend

```bash
cd admin/frontend
npm install
```

#### Lawxygen Frontend

```bash
cd lawxygen
npm install
```

### 2. Start the Services

#### Start Admin Backend (Port 5000)

```bash
cd admin/backend
npm run dev
```

#### Start Admin Frontend (Port 5173)

```bash
cd admin/frontend
npm run dev
```

#### Start Lawxygen Frontend (Port 5174)

```bash
cd lawxygen
npm run dev
```

### 3. Access the Applications

- **Admin Dashboard**: http://localhost:5173
- **Lawxygen Frontend**: http://localhost:5174
- **Admin API**: http://localhost:5000

## Usage

### Creating Blog Posts

1. Open the admin dashboard at http://localhost:5173
2. Click "Create Post" or navigate to "Blog Posts" → "New Post"
3. Fill in the blog details:
   - **Title**: The main headline
   - **Author**: Post author name
   - **Category**: Choose from predefined categories
   - **Status**: Draft or Published
   - **Excerpt**: Brief description
   - **Content**: Use the rich text editor
   - **Images**: Upload multiple images
   - **Featured**: Mark as featured post
4. Click "Save Post"

### Managing Blog Posts

- **View All Posts**: Navigate to "Blog Posts" in admin
- **Edit Posts**: Click the edit icon on any post
- **Delete Posts**: Click the delete icon (with confirmation)
- **Filter & Search**: Use the search bar and category filters

### Frontend Display

- **Blog Page**: Visit `/blog` on the lawxygen frontend
- **Individual Posts**: Click on any blog post to view full content
- **Search & Filter**: Use the search bar and category buttons
- **Related Posts**: View related posts at the bottom of each post

## API Endpoints

### Blog Posts

- `GET /api/blogs` - Get all blog posts
- `GET /api/blogs/:id` - Get single blog post
- `POST /api/blogs` - Create new blog post
- `PUT /api/blogs/:id` - Update blog post
- `DELETE /api/blogs/:id` - Delete blog post

### File Upload

- `POST /api/blogs` - Upload images with blog post
- Images are stored in `admin/backend/uploads/`

## Data Storage

- **Blog Data**: Stored in `admin/backend/data/blogs.json`
- **Images**: Stored in `admin/backend/uploads/`
- **File Structure**: Each blog post includes metadata and image references

## Technologies Used

### Admin System

- **Backend**: Express.js, Multer (file upload), fs-extra
- **Frontend**: React, React Router, React Quill, Axios
- **Styling**: Tailwind CSS, Headless UI

### Frontend Display

- **Framework**: React with TypeScript
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

## Features in Detail

### Rich Text Editor

- **Bold, Italic, Underline**: Basic text formatting
- **Headers**: H1, H2, H3 headings
- **Lists**: Ordered and unordered lists
- **Colors**: Text and background colors
- **Alignment**: Left, center, right alignment
- **Links**: Add hyperlinks
- **Images**: Insert images in content

### Image Management

- **Multiple Upload**: Upload up to 10 images per post
- **Preview**: See uploaded images before saving
- **Remove**: Delete individual images
- **File Types**: JPEG, PNG, GIF, WebP
- **Size Limit**: 10MB per file

### Blog Post Structure

```json
{
  "id": "uuid",
  "title": "Post Title",
  "excerpt": "Brief description",
  "content": "Rich HTML content",
  "author": "Author Name",
  "category": "Category",
  "tags": ["tag1", "tag2"],
  "status": "published|draft",
  "featured": true|false,
  "createdAt": "ISO date",
  "updatedAt": "ISO date",
  "images": [
    {
      "filename": "generated-name.jpg",
      "originalName": "original-name.jpg",
      "path": "/uploads/filename.jpg"
    }
  ]
}
```

## Development Notes

### Adding New Categories

Edit the categories array in `admin/frontend/src/components/BlogEditor.jsx`:

```javascript
const categories = [
  "General",
  "Legal",
  "Tax",
  "Trademark",
  "Compliance",
  "Finance",
  "Startup",
  "Marketing",
  "Business",
  "Technology",
  "Your New Category",
];
```

### Customizing Styles

- Admin styles: `admin/frontend/src/index.css`
- Lawxygen styles: `lawxygen/src/index.css`
- Tailwind config: `lawxygen/tailwind.config.ts`

### API Configuration

- Backend URL: `http://localhost:5000`
- CORS enabled for local development
- File upload limit: 10MB per file

## Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 5000, 5173, and 5174 are available
2. **CORS Errors**: Backend has CORS enabled for localhost
3. **Image Upload Fails**: Check file size (max 10MB) and format
4. **Rich Text Not Working**: Ensure React Quill CSS is imported

### File Permissions

- Ensure write permissions for `admin/backend/uploads/`
- Ensure write permissions for `admin/backend/data/`

## Future Enhancements

- User authentication for admin
- Blog post scheduling
- SEO optimization
- Social media sharing
- Comments system
- Email newsletter integration
- Analytics dashboard
- Multi-language support
