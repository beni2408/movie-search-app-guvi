# 🔑 API Key Setup Instructions

## Getting Your OMDB API Key

1. **Visit OMDB API**: Go to [https://www.omdbapi.com/](https://www.omdbapi.com/)

2. **Register**: Click on "API Key" and fill out the registration form

3. **Get Your Key**: You'll receive a free API key via email

## Setting Up the API Key

1. **Open the API file**: Navigate to `src/services/api.js`

2. **Find this line**:

```javascript
const API_KEY = "your-api-key";
```

3. **Replace with your actual key**:

```javascript
const API_KEY = "your-actual-api-key-here";
```

## Example

If your API key is `abc123def456`, your file should look like:

```javascript
const API_KEY = "abc123def456";
```

## Testing Your Setup

1. Start the development server: `npm run dev`
2. Open the app in your browser
3. Try searching for a movie (e.g., "Batman")
4. If you see results, your API key is working correctly!

## Troubleshooting

- **"Invalid API Key"**: Double-check that you've replaced the placeholder text
- **"No results found"**: Try searching for popular movies like "Batman", "Superman", or "Avengers"
- **Network errors**: Check your internet connection

## Free Tier Limits

The free OMDB API key allows:

- 1,000 requests per day
- Basic movie information
- Perfect for development and testing

---

**Important**: Never commit your actual API key to version control. Always use placeholder text in your repository.
