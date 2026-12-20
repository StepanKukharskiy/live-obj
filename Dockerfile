FROM node:24-bookworm-slim

# SvelteKit adapter-node defaults to 512K. UV dream enhancement sends
# base64 BMP atlases plus the scene source, which can exceed 8M in production.
ENV BODY_SIZE_LIMIT=24M

# Install Python 3.11 and X11/graphics libraries for OCP
RUN apt-get update \
 && apt-get install -y python3.11 python3-pip libgl1 libxrender1 libxext6 \
 && rm -rf /var/lib/apt/lists/*
# Install optional CAD kernel dependencies used by live_obj_executor_v02.py
RUN python3.11 -m pip install --no-cache-dir --break-system-packages cadquery trimesh shapely manifold3d
WORKDIR /app
# Copy package files
COPY package*.json ./
# Install dependencies (skip Playwright browser download — not needed in production)
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
RUN npm ci
# Generate SvelteKit types without running the full prepare script (which installs Playwright)
RUN npx svelte-kit sync
# Copy application code
COPY . .
# Isolate the optional /studio endpoint dependencies from the main app.
RUN npm ci --prefix studio --omit=dev --ignore-scripts --no-audit --no-fund
# Build the application
RUN npm run build
# Set the start command
CMD ["node", "build/index.js"]
