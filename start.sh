#!/bin/bash
cd "$(dirname "$0")" || exit 1

# Finder 啟動的終端機可能還沒載入 nvm。
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh" --no-use
  nvm use --silent 22 || exit 1
fi
if ! command -v npm >/dev/null; then
  echo "請先安裝 Node.js 22 和 npm。" >&2
  exit 1
fi
if [ ! -x node_modules/.bin/vite ]; then
  echo "首次啟動請先在專案目錄執行 npm ci。" >&2
  exit 1
fi

# Enable the native DualSense reader only for the local Mac launcher.
if [ "$(uname -s)" = Darwin ] && xcrun --find swiftc >/dev/null 2>&1; then
  helper=node_modules/.cache/br-bear-star/dual-sense
  if [ ! -x "$helper" ] || [ tools/DualSense.swift -nt "$helper" ]; then
    mkdir -p "$(dirname "$helper")"
    xcrun swiftc tools/DualSense.swift -o "$helper" || echo "無法編譯手把工具，改用瀏覽器連線。"
  fi
fi

# Keep the same browser and origin as the DualSense USB permission.
if [ -z "${BROWSER:-}" ] && [ -d "/Applications/Google Chrome.app" ]; then
  export BROWSER="Google Chrome"
fi

echo "遊戲執行期間請保留此視窗，按 Control + C 可停止服務。"
exec npm run dev -- --host 127.0.0.1 --port 5173 --strictPort --open
