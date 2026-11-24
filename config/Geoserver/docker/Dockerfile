FROM docker.osgeo.org/geoserver:2.28.0
# CVE-2026-114938: substitui o JDK embarcado (Temurin 17.0.16) pelo 17.0.21.1 corrigido.
# Remover quando a imagem oficial trouxer JDK corrigido.
COPY --from=eclipse-temurin:17.0.21.1_2-jre-noble /opt/java/openjdk /opt/java/openjdk

# Instalar dependências necessárias
USER root
RUN apt-get update --allow-insecure-repositories --allow-unauthenticated && \
    apt-get install -y --no-install-recommends --allow-unauthenticated \
    curl \
    unzip \
    && rm -rf /var/lib/apt/lists/*

# Criar diretório de dados com permissões corretas
RUN mkdir -p /var/geoserver/datadir && \
    chown -R root:root /var/geoserver/datadir && \
    chmod -R 777 /var/geoserver/datadir

# Copiar scripts
COPY populate_geoserver.sh /opt/populate_geoserver.sh
RUN chmod +x /opt/populate_geoserver.sh

# Definir variável de ambiente para o data directory
ENV GEOSERVER_DATA_DIR=/var/geoserver/datadir