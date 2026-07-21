# Weather Intelligence App 

This Weather Intelligence App was generated using Google AI Studio App Build. It is built with React and Vite and uses the public Open-Meteo Geocoding and Forecast APIs to provide current weather, a 7-day forecast, and simple planning recommendations based on a user's city search.

## Deployment Guide

This application is designed to be deployed to Cloudflare Pages directly from this GitHub repository. 

### Step 1: Exporting from Google AI Studio to GitHub
1. Inside the Google AI Studio App Build interface, click the **GitHub icon** in the top right corner.
2. Authorize the connection to your GitHub account.
3. Provide a repository name and click **Create Git Repo**.
4. AI Studio will automatically push the generated source code, `package.json`, and this README directly to this repository.

### Step 2: Deploying to Cloudflare Pages
1. Log into your Cloudflare account and navigate to **Workers & Pages**.
2. Click **Create application**, select the **Pages** tab, and click **Connect to Git**.
3. Authorize Cloudflare to access your GitHub account and select this repository.
4. On the setup screen, apply the following build configurations for a Vite app:
   - **Framework preset:** None (or Vite)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. 
6. Once the build process is complete, Cloudflare will generate a live `https://weather-intelligence-dv2.pages.dev/` URL where the app can be accessed.
