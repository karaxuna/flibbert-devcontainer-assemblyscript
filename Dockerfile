# Base build image
FROM node:21

# Install AssemblyScript (Node.js dependency), see https://www.assemblyscript.org/getting-started.html
RUN npm install -g assemblyscript

# Install inotify-tools for inotifywait
RUN apt-get update && apt-get install -y inotify-tools curl xz-utils

# Set up the working directory
WORKDIR /usr/src/app

# Copy files
COPY sync-watch.sh /usr/local/bin/sync-watch.sh
RUN chmod a+x /usr/local/bin/sync-watch.sh
COPY ./src src/
