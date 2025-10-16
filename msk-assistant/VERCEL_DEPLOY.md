# Deploying to Vercel

This guide explains how to deploy the MSK Assistant to Vercel.

## Setup

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Add MSK Assistant"
   git push
   ```

2. **Import in Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New..." → "Project"
   - Import your Git repository
   - In the project setup:
     - Set **Root Directory** to `msk-assistant`
     - Framework will be auto-detected as Next.js
     - Build Command: `npm run build` (default)
     - Output Directory: `.next` (default)

3. **Configure Environment Variables**
   - In Vercel project settings, go to "Environment Variables"
   - Add the following:
     - `OPENAI_API_KEY`: Your OpenAI API key (get from [OpenAI](https://platform.openai.com/api-keys))
     - `LIVEBLOCKS_SECRET_KEY`: Your Liveblocks secret key (get from [Liveblocks](https://liveblocks.io/dashboard))

4. **Deploy**
   - Click "Deploy"
   - Wait for the deployment to complete
   - Your app will be available at `https://your-project.vercel.app`

## Getting API Keys

### OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (it starts with `sk-`)

### Liveblocks Secret Key

1. Go to [Liveblocks Dashboard](https://liveblocks.io/dashboard)
2. Sign up or log in
3. Create a new project or select an existing one
4. Go to the "API keys" section
5. Copy the Secret Key (it starts with `sk_`)

## Testing Deployment

1. Visit your deployed app URL
2. Click "Start a Session"
3. Open the same session URL in multiple browser tabs
4. You should see:
   - Different colored avatars for each tab
   - Real-time cursor movements
   - Shared messages across all tabs

## Troubleshooting

### Build Fails

- Check that environment variables are set correctly
- Verify that the Root Directory is set to `msk-assistant`
- Check build logs for specific errors

### Liveblocks Not Working

- Verify that `LIVEBLOCKS_SECRET_KEY` is set
- Check that the key starts with `sk_` (not `pk_`)
- Ensure the key is from the correct Liveblocks project

### AI Endpoint Not Working

- Verify that `OPENAI_API_KEY` is set
- Check that the key starts with `sk-`
- Ensure you have API credits in your OpenAI account

## Custom Domain

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions
