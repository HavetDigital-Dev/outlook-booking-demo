FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY public/ /usr/share/nginx/html/
COPY public/config.js /usr/share/nginx/html/config.js.template
COPY docker-entrypoint.sh /docker-entrypoint.sh

RUN chmod +x /docker-entrypoint.sh \
  && sed -i 's/\r$//' /docker-entrypoint.sh

ENV CALENDLY_URL=""
ENV SITE_NAME="Plateforme RDV"

EXPOSE 80

ENTRYPOINT ["/docker-entrypoint.sh"]
