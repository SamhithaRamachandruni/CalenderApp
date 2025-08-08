# Multi-stage build for better optimization
FROM node:18-alpine as build

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine

# Install serve globally
RUN npm install -g serve

# Create app directory
WORKDIR /app

# Copy built files from build stage
COPY --from=build /app/dist ./dist

# Create a simple healthcheck
RUN echo '{"name": "beautiful-calendar", "version": "1.0.0"}' > package.json

# Expose port 3000
EXPOSE 3000

# Start the application with proper configuration
CMD ["serve", "-s", "dist", "-l", "3000", "--no-clipboard", "--single"]