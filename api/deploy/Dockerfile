FROM node:24-alpine
WORKDIR /app
COPY api/server.mjs ./api/server.mjs
ENV PORT=8787 HOST=0.0.0.0 DATA_DIR=/data
VOLUME /data
EXPOSE 8787
CMD ["node","api/server.mjs"]
