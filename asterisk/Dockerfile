FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && \
    apt-get install -y asterisk && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

RUN printf "\nnoload => chan_sip.so\nnoload => app_voicemail_odbc.so\nnoload => app_voicemail_imap.so\n" >> /etc/asterisk/modules.conf

COPY pjsip.conf /etc/asterisk/pjsip.conf.tpl
COPY extensions.conf /etc/asterisk/extensions.conf
COPY rtp.conf /etc/asterisk/rtp.conf

EXPOSE 5060/udp 10000-10020/udp

CMD ["sh", "-c", "sed -e \"s/__HOST_IP__/${HOST_IP}/g\" -e \"s/__EXT_1001_PASSWORD__/${EXT_1001_PASSWORD}/g\" -e \"s/__EXT_2001_PASSWORD__/${EXT_2001_PASSWORD}/g\" /etc/asterisk/pjsip.conf.tpl > /etc/asterisk/pjsip.conf && chmod 644 /etc/asterisk/pjsip.conf && exec /usr/sbin/asterisk -f -U asterisk"]