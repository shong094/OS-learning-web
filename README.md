# 作業系統學習網站

這是一個純靜態的作業系統課程筆記網站，可以直接用瀏覽器開啟 `index.html`，也可以用本機伺服器瀏覽。

## 本機預覽

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

然後打開：

```text
http://127.0.0.1:8000/index.html
```

## 新增單元或章節

所有課程資料都放在 `topics.js` 的 `window.OS_UNITS` 陣列中。最外層是一個個課程單元，也就是網站上的上一層資料夾；每個單元底下再放 `topics` 主題。

新增單元時，複製現有的單元物件並調整：

- `id`：單元用的唯一代號，例如 `memory-management`
- `order`：單元預設排序，數字越小越前面
- `title` / `shortTitle`：單元名稱
- `summary`：單元簡介
- `topics`：這個單元底下的主題

新增主題時，在對應單元的 `topics` 裡複製現有主題並調整：

- `id`：網址用的唯一代號，例如 `process-scheduling`
- `order`：主題在單元內的預設排序，數字越小越前面
- `title` / `shortTitle`：章節標題
- `category`：主題分類
- `sections`：觀念段落；可用 `body`（文字）、`points`（列點，每項有 `term`、`text`）、`table`（比較表，有 `headers`、`rows`）、`note`（補充），可混用
- `pseudocode`：程式碼或演算法流程
- `quiz`：自我測驗

首頁也有上移、下移按鈕，會把你在瀏覽器中的單元與主題順序存在 localStorage。按「恢復預設」可以回到 `topics.js` 的 `order` 排序。
