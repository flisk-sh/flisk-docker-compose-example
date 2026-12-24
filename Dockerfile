FROM ubuntu:26.04@sha256:a8417def3fc37c2d8cf513fe69ef871d415a45a27847779fae461c5047710edd

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates curl nodejs sudo unzip git \
  && rm -rf /var/lib/apt/lists/*

# Fetch the installer from its canonical source and fail if the download fails.
RUN curl -fsSL --proto '=https' --proto-redir '=https' --retry 3 --max-time 60 \
    https://raw.githubusercontent.com/flisk-sh/flisk-sh.github.io/11dd63059ef7be861320d45a2f50aafeade66c9c/install.sh \
    -o /tmp/install-flisk.sh \
  && echo '9692a2348495e02ec5a4ba35b370a9aeb90c7515cee34ad462b6164f16eb27b8  /tmp/install-flisk.sh' | sha256sum -c - \
  && sh /tmp/install-flisk.sh \
  && rm /tmp/install-flisk.sh \
  && flisk --version

# Flisk 1.4+ needs Bun 1.2+ on PATH for `flisk project`.
COPY --from=oven/bun:1.4.4@sha256:1d22548f177f4ff38e0c15baa3c2c46c6c2060ba2d1bc573bb4720b407548f1d /usr/local/bin/bun /usr/local/bin/bun
RUN ln -s /usr/local/bin/bun /usr/local/bin/bunx

WORKDIR /workspace

CMD ["flisk", "--help"]
