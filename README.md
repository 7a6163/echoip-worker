# echoip-worker

在 Cloudflare Worker 上查詢自己的對外 IP，路徑與 JSON 欄位相容 [echoip](https://github.com/mpolden/echoip)。

```sh
curl echo.2ac.io            # IP
curl -4 echo.2ac.io         # 強制 IPv4（-6 強制 IPv6）
curl echo.2ac.io/json
```

| 路徑 | 回傳 |
|---|---|
| `/`、`/ip` | IP |
| `/country` | 國家英文名 |
| `/country-iso` | ISO 國碼（Tor 為 `T1`） |
| `/city` | 城市 |
| `/coordinates` | `緯度,經度` |
| `/asn` | `AS3462` 格式 |
| `/json` | 全部欄位，缺值欄位省略 |

純文字路徑在值不存在時回 404。位置資訊是 Cloudflare 的估算值。詞彙見 [GLOSSARY.md](GLOSSARY.md)，設計決策見 [docs/adr](docs/adr)。

```sh
npm test         # 單元測試
npm run check    # 型別檢查
npm run dev      # 本機執行
npm run deploy   # 部署到 echo.2ac.io
```
