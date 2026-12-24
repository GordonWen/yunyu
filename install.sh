#!/usr/bin/env bash
set -euo pipefail

REPO="GordonWen/yunyu"
SERVICE_NAME="yunyu"
SERVICE_USER="yunyu"
INSTALL_BIN="/usr/local/bin/yunyu"
SERVICE_FILE="/etc/systemd/system/${SERVICE_NAME}.service"
PORT="8080"
VERSION=""

usage() {
  cat <<'EOF'
用法: sudo bash install.sh [选项]

从 GitHub Releases 下载 Yunyu 单文件程序，安装并注册为 systemd 开机自启服务。

选项:
  -p, --port PORT     指定监听端口（1-65535），默认 8080
  -v, --version VER   指定版本号（如 v1.0.0），默认使用最新版本
  -h, --help          显示本帮助

示例:
  sudo bash install.sh
  sudo bash install.sh -p 47129
  sudo bash install.sh --port 80
EOF
}

die() {
  echo "错误：$*" >&2
  exit 1
}

while [ $# -gt 0 ]; do
  case "$1" in
    -p|--port)
      [ $# -ge 2 ] || die "$1 需要一个端口参数"
      PORT="$2"
      shift 2
      ;;
    --port=*)
      PORT="${1#*=}"
      shift
      ;;
    -v|--version)
      [ $# -ge 2 ] || die "$1 需要一个版本号参数"
      VERSION="$2"
      shift 2
      ;;
    --version=*)
      VERSION="${1#*=}"
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      usage >&2
      die "未知参数：$1"
      ;;
  esac
done

if ! [[ "$PORT" =~ ^[0-9]{1,5}$ ]] || [ "$((10#$PORT))" -lt 1 ] || [ "$((10#$PORT))" -gt 65535 ]; then
  die "端口必须是 1-65535 之间的整数，当前为 '$PORT'"
fi
PORT=$((10#$PORT))

if [ "$(id -u)" -ne 0 ]; then
  die "请使用 root 权限运行，例如：sudo bash $0 -p $PORT"
fi

command -v systemctl >/dev/null 2>&1 || die "未找到 systemctl，本脚本需要 systemd（Debian 默认已提供）"
if [ ! -d /run/systemd/system ]; then
  echo "警告：当前似乎没有以 systemd 作为 init 运行，服务注册后可能无法立即启动。" >&2
fi

case "$(uname -m)" in
  x86_64|amd64) ARCH="amd64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  *) die "不支持的 CPU 架构：$(uname -m)（目前仅提供 amd64 / arm64）" ;;
esac

if [ -n "$VERSION" ]; then
  DOWNLOAD_URL="https://github.com/${REPO}/releases/download/${VERSION}/yunyu-linux-${ARCH}"
else
  DOWNLOAD_URL="https://github.com/${REPO}/releases/latest/download/yunyu-linux-${ARCH}"
fi

tmp_file="$(mktemp)"
trap 'rm -f "$tmp_file" "${INSTALL_BIN}.new"' EXIT

echo "正在下载 yunyu-linux-${ARCH} ..."
echo "来源：${DOWNLOAD_URL}"
if command -v curl >/dev/null 2>&1; then
  curl -fsSL --retry 3 --retry-delay 2 --connect-timeout 15 -o "$tmp_file" "$DOWNLOAD_URL" \
    || die "下载失败，请检查网络能否访问 GitHub，或稍后重试"
elif command -v wget >/dev/null 2>&1; then
  wget -q --timeout=15 --tries=3 -O "$tmp_file" "$DOWNLOAD_URL" \
    || die "下载失败，请检查网络能否访问 GitHub，或稍后重试"
else
  die "未找到 curl 或 wget，请先安装其中之一：apt-get install -y curl"
fi

if [ ! -s "$tmp_file" ]; then
  die "下载的文件为空，请稍后重试"
fi

if ! id -u "$SERVICE_USER" >/dev/null 2>&1; then
  useradd --system --user-group --no-create-home --home-dir /nonexistent --shell /usr/sbin/nologin "$SERVICE_USER" \
    || die "创建系统用户 ${SERVICE_USER} 失败"
fi

install -d -m 0755 "$(dirname "$INSTALL_BIN")"
install -m 0755 "$tmp_file" "${INSTALL_BIN}.new" || die "安装程序文件失败"
mv -f "${INSTALL_BIN}.new" "$INSTALL_BIN"
echo "已安装程序：${INSTALL_BIN}"

cat > "$SERVICE_FILE" <<EOF
[Unit]
Description=Yunyu web service
Documentation=https://github.com/${REPO}
After=network.target
Wants=network.target

[Service]
Type=simple
User=${SERVICE_USER}
Group=${SERVICE_USER}
ExecStart=${INSTALL_BIN} -addr :${PORT}
Restart=on-failure
RestartSec=3
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ProtectControlGroups=true
ProtectKernelModules=true
ProtectKernelTunables=true
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
LockPersonality=true

[Install]
WantedBy=multi-user.target
EOF
chmod 0644 "$SERVICE_FILE"
echo "已写入服务文件：${SERVICE_FILE}"

systemctl daemon-reload || die "systemctl daemon-reload 失败"
systemctl enable "$SERVICE_NAME" >/dev/null 2>&1 || die "设置开机自启失败"
systemctl restart "$SERVICE_NAME" || die "启动服务失败，请查看：journalctl -u ${SERVICE_NAME} -e"

ready=0
for _ in $(seq 1 20); do
  if systemctl is-active --quiet "$SERVICE_NAME"; then
    if command -v curl >/dev/null 2>&1; then
      if curl -fs --max-time 2 -o /dev/null "http://127.0.0.1:${PORT}/" 2>/dev/null; then
        ready=1
        break
      fi
    elif command -v wget >/dev/null 2>&1; then
      if wget -q -T 2 -O /dev/null "http://127.0.0.1:${PORT}/" 2>/dev/null; then
        ready=1
        break
      fi
    else
      ready=1
      break
    fi
  fi
  sleep 0.5
done

if [ "$ready" -ne 1 ]; then
  echo "服务未能正常响应，最近日志如下：" >&2
  systemctl status "$SERVICE_NAME" --no-pager -l >&2 || true
  journalctl -u "$SERVICE_NAME" -n 20 --no-pager >&2 || true
  die "启动失败，请检查：journalctl -u ${SERVICE_NAME} -e"
fi

echo
echo "服务已启动，本机自检通过：http://127.0.0.1:${PORT}/"
echo "Yunyu 安装完成，已设置为开机自启。"
echo "  监听地址：0.0.0.0:${PORT}"
echo "  本机访问：http://127.0.0.1:${PORT}/"
echo "  外网访问：http://<服务器公网IP>:${PORT}/"
echo "  如无法从外部访问，请确认防火墙或云安全组已放行 TCP ${PORT}（例如：ufw allow ${PORT}/tcp）"
echo
echo "常用命令："
echo "  systemctl status ${SERVICE_NAME}"
echo "  systemctl restart ${SERVICE_NAME}"
echo "  journalctl -u ${SERVICE_NAME} -f"
echo "修改端口：重新运行本脚本并指定 -p <新端口>，例如：sudo bash install.sh -p 8080"
