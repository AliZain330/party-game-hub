# Deploy Party Game Hub on Render

Party Game Hub runs a custom Express server that hosts both Next.js and
Socket.IO. Deploy it as a **Render Web Service**, not a Static Site or a
serverless function.

## Render dashboard setup

1. Push the desired version to GitHub (the deployment branch is `dev`).
2. In Render, select **New +** and then **Web Service**.
3. Connect the `AliZain330/party-game-hub` GitHub repository and select the
   `dev` branch.
4. Choose the **Node** runtime.
5. Set the build command to:

    ```text
    npm ci && npm run build
    ```

6. Set the start command to:

    ```text
    npm start
    ```

7. Leave application environment variables empty. Render supplies `PORT`, and
   the production start script sets `NODE_ENV=production`.
8. Configure exactly **one instance** for the initial deployment. Do not enable
   autoscaling or add a second instance while party state is stored in memory.
9. Optionally set Render's health-check path to `/healthz`.
10. Create the service and wait for the deploy to finish.

The repository declares Node `20.x` and npm `10.x` in `package.json`; use a
Render Node environment that honors those engine constraints.

## Important limitations

Active party state is held in the server process. A restart, redeploy, crash,
or scale-out loses active party state. For the first real-world session, use a
single long-lived instance and avoid redeploying while people are playing.

No app-specific secrets or environment variables are required for the initial
deployment.

## Verify the deployed service

1. Open `https://YOUR-SERVICE.onrender.com/healthz`; it should return
   `{"status":"ok"}`.
2. Open the service root URL and create a party.
3. From a second phone or browser, scan the displayed QR code or open the
   invite link. The joined player should appear in the host's party.
4. Keep both pages open and confirm that joining, leaving, and launching a game
   update the other device immediately. This verifies the same-origin Socket.IO
   connection is working.

QR codes and invite links are generated from the browser's current origin, and
Socket.IO connects to that same origin. Consequently, a public Render URL (or
a later custom domain) is used automatically rather than a localhost URL.

If WebSocket traffic does not connect, first confirm that the service is a Web
Service, has only one instance, and was started with `npm start`; no separate
Socket.IO port or proxy configuration is required.
