FROM nginx:alpine

ENV PORT=10000
COPY index.html /usr/share/nginx/html/index.html
COPY admin.html /usr/share/nginx/html/admin.html
COPY firebase-config.js /usr/share/nginx/html/firebase-config.js
COPY firebase-init.js /usr/share/nginx/html/firebase-init.js
COPY default.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 10000
