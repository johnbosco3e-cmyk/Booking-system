FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN npm install
COPY . .
RUN npm run build -w @booking/shared && npm run build -w @booking/web
EXPOSE 5173
CMD ["npm", "run", "dev", "-w", "@booking/web", "--", "--host", "0.0.0.0"]
