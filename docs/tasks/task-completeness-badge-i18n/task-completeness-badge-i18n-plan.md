# Plan: task-completeness-badge-i18n

## 實作步驟
以 main 4e172e5 建立功能分支。獨立標籤資源模組，在 selection.html 掛接切換及兩種檢視。以合成資料實測。
## 風險與注意事項
狀態碼與篩選保持不變。避免重繪表單。若需跨模組重構即停。另以隔離副本反向套用差異，核對基準及重測。
## 預計影響範圍
app/static/selection.html、app/static/js/completeness.js、對應測試及任務文件。
## 驗證指令
沿用 CI 的 python -m compileall -q app run_server.py setup_first_run.py、python -m ruff check app tests run_server.py setup_first_run.py、python -m mypy（依 ci.yml 清單）、python -m pytest -q。另以本機 Chrome 驗證切換、插值、缺譯及窄幅，截圖留於庫外。
## 成果報告
- result_report_mode: none
- 適用情境：本機試辦，證據與驗收報告另存庫外。
