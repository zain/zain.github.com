# Deploying MSK Assistant to Vercel

Follow these steps to deploy the app:

1. **Push to Git**
   ```bash
   git add .
   git commit -m "Add MSK Assistant"
   git push
   ```

2. **Import into Vercel**
   - Visit the [Vercel dashboard](https://vercel.com/dashboard)
   - Click **Add New... → Project** and choose your repository
   - Set **Root Directory** to `msk-assistant`
   - Keep the default build command `npm run build`
   - Output directory is `.next`

3. **Configure Environment Variables**
   In the project settings add:
   - `OPENAI_API_KEY`
   - `LIVEBLOCKS_SECRET_KEY`

4. **Deploy**
   - Trigger a deployment from Vercel
   - Once complete, open the deployed URL and verify:
     - Landing page loads
     - Navigating to `/session/demo-room` works
     - Opening the same URL in multiple tabs shows presence avatars & cursors

## Getting API Keys

### OpenAI API Key
1. Go to the [OpenAI dashboard](https://platform.openai.com/)
2. Create an API key (prefixed with `sk-`)
3. Add it to Vercel

### Liveblocks Secret Key
1. Visit [Liveblocks](https://liveblocks.io/dashboard)
2. Create or select a project
3. Copy the secret key (prefixed with `sk_`)
4. Add it to Vercel

## Troubleshooting

- **Build fails**: Ensure environment variables are configured and the root directory is `msk-assistant`.
- **Liveblocks errors**: Verify the secret key (must start with `sk_`).
- **AI endpoint issues**: Confirm the OpenAI key is correct and active.
