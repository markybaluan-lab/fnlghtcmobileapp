# Use Node.js 20 as the base image
FROM node:20

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the application code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Final check for permissions (optional but helpful in some environments)
RUN chmod +x node_modules/.bin/prisma

# Expose the port the app runs on
EXPOSE 5000

# Command to run the application (use tsx for development/direct run from source)
CMD ["npx", "tsx", "src/server.ts"]
