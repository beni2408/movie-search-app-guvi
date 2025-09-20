# 🎬 Movie Search App

A full-featured movie search application built with React that integrates with the OMDB API. Users can search for movies, view detailed information, and filter results by type.

## ✨ Features

- **Movie Search**: Search for movies, TV series, and episodes using keywords
- **Detailed View**: Comprehensive movie information including plot, cast, ratings, and more
- **Type Filtering**: Filter results by movie type (Movies, TV Series, Episodes) using API endpoints
- **Pagination**: Navigate through large sets of search results
- **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS
- **Error Handling**: User-friendly error messages and loading states
- **React Router**: Seamless navigation between search and detail pages

## 🚀 Tech Stack

- **React 19** - Frontend framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **OMDB API** - Movie database integration
- **Vite** - Build tool and development server

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd movie-search-app-guvi
```

2. Install dependencies:

```bash
npm install
```

3. Set up your OMDB API key:

   - Get a free API key from [OMDB API](https://www.omdbapi.com/)
   - Replace `'your-api-key'` in `src/services/api.js` with your actual API key

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🔧 Configuration

### API Key Setup

1. Visit [OMDB API](https://www.omdbapi.com/) and register for a free API key
2. Open `src/services/api.js`
3. Replace `const API_KEY = 'your-api-key';` with your actual API key:

```javascript
const API_KEY = "your-actual-api-key-here";
```

## 📱 Usage

### Search Movies

1. Enter a movie title or keyword in the search bar
2. Optionally select a type filter (Movies, TV Series, Episodes)
3. Click "Search" or press Enter
4. Browse through the results in a responsive grid layout

### View Movie Details

1. Click on any movie card from the search results
2. View comprehensive information including:
   - Movie poster and basic info
   - Plot summary
   - Cast and crew details
   - Ratings from various sources
   - Awards and box office information

### Filter by Type

- Use the dropdown filter to show only specific types of content
- The filter uses API endpoints rather than client-side filtering
- Available types: All Types, Movies, TV Series, Episodes

### Pagination

- Navigate through multiple pages of results
- Smart pagination shows relevant page numbers
- Previous/Next buttons for easy navigation

## 🏗️ Project Structure

```
src/
├── components/
│   ├── SearchPage.jsx      # Main search interface
│   ├── MovieDetails.jsx    # Detailed movie view
│   ├── MovieCard.jsx       # Movie card component
│   ├── Pagination.jsx      # Pagination controls
│   ├── LoadingSpinner.jsx  # Loading indicator
│   └── ErrorMessage.jsx    # Error display component
├── services/
│   └── api.js             # OMDB API integration
├── App.jsx                # Main app component with routing
├── main.jsx              # Application entry point
└── index.css             # Global styles with Tailwind
```

## 🔌 API Integration

The app integrates with the OMDB API through several service functions:

- `searchMovies(query, page, type)` - Search for movies with pagination and type filtering
- `getMovieDetails(imdbID)` - Fetch detailed information for a specific movie
- `getMovieByTitle(title)` - Get movie details by title
- `getMoviesByType(type, page)` - Filter movies by type using API

## 🎨 Styling

The application uses Tailwind CSS for styling with:

- Responsive grid layouts
- Modern card-based design
- Consistent color scheme
- Smooth hover effects and transitions
- Mobile-first responsive design

## 🚀 Deployment

### Netlify Deployment

1. Build the project:

```bash
npm run build
```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy!

### GitHub Setup

1. Initialize git repository:

```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a GitHub repository and push:

```bash
git remote add origin <your-github-repo-url>
git push -u origin main
```

## 🐛 Error Handling

The application includes comprehensive error handling:

- **API Errors**: Network failures, invalid responses, rate limiting
- **No Results**: User-friendly messages when no movies are found
- **Loading States**: Visual feedback during API requests
- **Image Fallbacks**: Placeholder images for missing movie posters

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue in the GitHub repository.

---

**Note**: This application requires a valid OMDB API key to function properly. Make sure to obtain your free API key from [OMDB API](https://www.omdbapi.com/) and configure it in the `src/services/api.js` file.
