# Weather App

This is a simple web-based Weather Application that allows users to retrieve current weather conditions for a specified city.
## Live Demo
https://navileo.github.io/weather-app/
## Features

-   Search for weather by city name.
-   Displays temperature in Celsius.
-   Shows weather description and an icon.
-   Responsive design for various screen sizes.
-   Basic error handling for invalid city names or API issues.

## Technologies Used

-   HTML5
-   CSS3
-   JavaScript (ES6+)
-   OpenWeatherMap API

## Setup and Running the Application

1.  **Get an OpenWeatherMap API Key:**
    *   Go to [OpenWeatherMap](https://openweathermap.org/api).
    *   Sign up for a free account.
    *   Generate an API key. It might take a few minutes for the API key to become active.

2.  **Replace the API Key:**
    *   Open `script.js` in a text editor.
    *   Locate the line: `const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';`
    *   Replace `'YOUR_OPENWEATHERMAP_API_KEY'` with your actual OpenWeatherMap API key.

3.  **Open the Application:**
    *   Navigate to the project directory.
    *   Open the `index.html` file in your preferred web browser (e.g., Chrome, Firefox, Edge).

## Usage

1.  Enter a city name in the input field.
2.  Click the "Search" button or press Enter.
3.  The current weather conditions for the entered city will be displayed.

## Project Structure

```
.  
├── index.html      # Main HTML file
├── style.css       # Styling for the application
└── script.js       # JavaScript for functionality and API calls
└── README.md       # Project documentation
```

## Future Enhancements (Optional)

-   Display a 5-day forecast.
-   Toggle between Celsius and Fahrenheit.
-   Add more weather details like humidity or wind speed.
-   Implement dark mode styling.

## Deployment to GitHub

To deploy this project to GitHub, follow these steps:

1. **Create a GitHub Repository:**
   - Go to [GitHub](https://github.com/)
   - Click on the "+" icon in the top right corner and select "New repository"
   - Enter "weather-app" as the repository name
   - Add a description (e.g., "A simple weather application")
   - Choose visibility (public or private)
   - **DO NOT** initialize the repository with README, license, or .gitignore files
   - Click "Create repository"

2. **Link Your Local Repository:**
   - After creating the repository, copy the remote repository URL
   - In your terminal, run:
     ```bash
     git remote add origin <paste-the-copied-url-here>
     ```

3. **Push Your Code:**
   - Run the following command to push your code to GitHub:
     ```bash
     git push -u origin master
     ```
   - You'll be prompted to enter your GitHub credentials

4. **Verify Deployment:**
   - Refresh your GitHub repository page
   - You should see your project files uploaded

For more detailed instructions, refer to the `DEPLOYMENT.md` file in the project directory.
