# echoip-worker

一個讓訪客查詢自己對外 IP 與其概略位置、網路歸屬的服務。只回答「你是誰」，不查詢任意 IP。

## Language

**Visitor IP（訪客 IP）**:
Cloudflare 邊緣節點實際看到的連線來源 IP。走 VPN 或 proxy 時就是出口 IP。
_Avoid_: Client IP, real IP, forwarded IP

**Visitor Info（訪客資訊）**:
Visitor IP 加上 Cloudflare 對它估算的位置（國家、區域、城市、座標、時區）與網路歸屬（ASN、組織名稱）。是估算值，不是權威資料。
_Avoid_: Geo data, IP info, location
