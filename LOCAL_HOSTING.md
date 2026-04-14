# Local Hosting Instructions for KIU Campus Radio & Portal

To run this application on your local computer, follow these steps:

## 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).

## 2. Setup
1.  **Extract the ZIP**: Unzip the project folder you downloaded from AI Studio.
2.  **Open Terminal**: Open your terminal (Command Prompt, PowerShell, or Terminal) and navigate to the project folder.
3.  **Install Dependencies**:
    ```bash
    npm install
    ```

## 3. Environment Variables
Create a file named `.env` in the root of your project and add your Gemini API key:
```env
GEMINI_API_KEY=your_actual_key_here
```
*(Note: Since we moved KIU AI to the server-side for security, use `GEMINI_API_KEY` without the `VITE_` prefix. The Firebase configuration is already included in `firebase-applet-config.json`).*

## 4. Run the Application
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000` (or the port shown in your terminal).

## 5. Firebase Storage (Free Tier)
If you are seeing messages about payment for Firebase Storage:
*   **Spark Plan**: Firebase has a **Free (Spark) Plan** that includes 5GB of storage. You do NOT need a credit card for this.
*   **Quota Exceeded**: If you have uploaded many large videos, you might have hit the 5GB limit.
*   **Recommendation**: For large videos, we recommend uploading them to **YouTube** or **Google Drive** and pasting the link into the "Video URL" field instead of uploading the file directly. This will keep your storage usage low and free forever.

## 7. Deployment (GitHub & Vercel)
### GitHub
1. Create a new repository on GitHub.
2. Push your code to the repository.
3. Ensure you do NOT commit your `.env` file (it's already in `.gitignore`).

### Vercel
1. Connect your GitHub repository to Vercel.
2. In the Vercel project settings, add the **Environment Variable**:
   - `GEMINI_API_KEY`: (Your Gemini API Key)
3. Vercel will automatically detect the build settings. If it asks:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. For the backend to work on Vercel, ensure you have configured the project as a "Node.js" project if using the server.
