<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>個人全方位行事曆與進度規劃系統</title>
  <!-- 載入 Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- 載入 Google Fonts: Inter 與 Noto Sans TC -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Inter"', '"Noto Sans TC"', 'sans-serif'],
          },
          colors: {
            canvas: '#F6F7F9',
            ink: '#181C23',
            slateSub: '#5B6472',
          }
        }
      }
    }
  </script>
  <style>
    body {
      background-color: #F6F7F9;
      color: #181C23;
      -webkit-tap-highlight-color: transparent;
    }

    /* 隱藏捲軸但保留滑動 */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    /* 核取方塊動效 */
    .chk-box {
      appearance: none;
      -webkit-appearance: none;
      width: 1.2rem;
      height: 1.2rem;
      border: 2px solid #CBD5E1;
      border-radius: 0.4rem;
      background-color: #FFFFFF;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.18s ease;
      flex-shrink: 0;
    }
    .chk-box:hover {
      border-color: #3B82F6;
    }
    .chk-box:checked {
      background-color: #10B981;
      border-color: #10B981;
    }
    .chk-box:checked::after {
      content: '';
      width: 0.34rem;
      height: 0.64rem;
      border: solid #FFFFFF;
      border-width: 0 2.2px 2.2px 0;
      transform: rotate(45deg) translate(-1px, -1px);
    }

    /* 月曆格子最小高度 */
    .cal-cell {
      min-height: 92px;
    }
    @media (min-width: 768px) {
      .cal-cell {
        min-height: 112px;
      }
    }
  </style>
</head>
<body class="min-h-screen pb-14 selection:bg-slate-800 selection:text-white">

  <!-- 頂部導覽與資料管理列 -->
  <header class="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
      <!-- 品牌與標題 -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-base shadow-xs shrink-0">
            PLAN
          </div>
          <div>
            <h1 class="text-base sm:text-lg font-bold tracking-tight text-ink">
              全方位排班・備考・生活規劃行事曆
            </h1>
            <p class="text-xs text-slateSub">
              工作排班 × 日文 N2 × 跆拳道健身 × 117導遊領隊 × 旅遊
            </p>
          </div>
        </div>

        <!-- 手機版快捷新增按鈕 -->
        <button
          type="button"
          id="mobileAddBtn"
          class="lg:hidden inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xs active:scale-95 transition cursor-pointer"
        >
          <span>＋ 新增</span>
        </button>
      </div>

      <!-- 工具列按鈕群 -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
        <button
          type="button"
          id="desktopAddBtn"
          class="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition cursor-pointer whitespace-nowrap"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          新增行程
        </button>

        <button
          type="button"
          id="exportCsvBtn"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
          title="匯出當月行程為 Google 日曆可匯入的 CSV 檔"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
          匯出 Google 日曆 CSV
        </button>

        <button
          type="button"
          id="exportJsonBtn"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
        >
          匯出備份 JSON
        </button>

        <label class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition cursor-pointer whitespace-nowrap">
          <span>匯入 JSON</span>
          <input type="file" id="importJsonInput" accept=".json,application/json" class="hidden" />
        </label>

        <button
          type="button"
          id="openResetModalBtn"
          class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
          title="重新載入 12/12 起跑預設課表範本"
        >
          重載範本
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 sm:px-6 pt-5 space-y-5">

    <!-- 1. 重要考試里程碑倒數橫幅（可點擊自訂編輯） -->
    <section aria-label="重要目標倒數" class="grid grid-cols-1 sm:grid-cols-3 gap-3" id="countdownContainer">
      <!-- 由 JS 動態渲染倒數卡片 -->
    </section>

    <!-- 2. 五大分類標籤篩選列 -->
    <section class="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0" id="categoryFilterBar">
        <!-- 由 JS 動態渲染分類篩選按鈕 -->
      </div>
      <div class="flex items-center justify-between md:justify-end gap-3 text-xs text-slateSub shrink-0 border-t md:border-t-0 pt-2 md:pt-0 border-slate-100">
        <span id="monthSummaryText" class="font-medium text-slate-700">本月行程統計：0 項</span>
        <span class="text-slate-400">自動本機存檔中</span>
      </div>
    </section>

    <!-- 3. 核心雙視圖：左側月曆檢視 ＋ 右側單日詳情時間軸 -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

      <!-- 左側 7 欄：互動式月曆 -->
      <section class="lg:col-span-7 xl:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <!-- 月份控制標頭 -->
        <div class="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              id="prevMonthBtn"
              class="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition cursor-pointer"
              aria-label="上個月"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <h2 id="currentMonthLabel" class="text-base sm:text-lg font-bold text-ink min-w-[125px] text-center">
              2026年 12月
            </h2>
            <button
              type="button"
              id="nextMonthBtn"
              class="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition cursor-pointer"
              aria-label="下個月"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              id="jumpDec2026Btn"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition cursor-pointer"
            >
              回到 12/12 起跑週
            </button>
          </div>
        </div>

        <!-- 星期標頭 -->
        <div class="grid grid-cols-7 bg-slate-50/80 border-b border-slate-200/70 text-center py-2.5 text-xs font-semibold text-slate-500">
          <div class="text-rose-500">日</div>
          <div>一</div>
          <div>二</div>
          <div>三</div>
          <div>四</div>
          <div>五</div>
          <div class="text-indigo-600">六</div>
        </div>

        <!-- 月曆網格 -->
        <div id="calendarGrid" class="grid grid-cols-7 divide-x divide-y divide-slate-100 bg-white">
          <!-- 由 JS 動態生成日期格子 -->
        </div>
      </section>

      <!-- 右側 5 欄：單日詳情與時間軸排程编辑器 -->
      <aside class="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden lg:sticky lg:top-20">
        <!-- 單日標頭 -->
        <div class="p-4 sm:p-5 bg-slate-900 text-white space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span id="selectedDayBadge" class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/15 text-slate-200 mb-1">
                週六
              </span>
              <h3 id="selectedDateTitle" class="text-lg sm:text-xl font-bold tracking-tight">
                2026年12月12日
              </h3>
            </div>
            <button
              type="button"
              id="addEventForDayBtn"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
            >
              ＋ 排入行程
            </button>
          </div>

          <!-- 該日快速一鍵套用列 -->
          <div class="pt-2 border-t border-white/15">
            <p class="text-[11px] text-slate-300 mb-2">一鍵快速加入今日常用行程：</p>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-quick-template="work" class="quick-day-btn px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/15 text-[11px] font-medium text-slate-100 transition cursor-pointer">
                💼 全班 10:30-21:30
              </button>
              <button type="button" data-quick-template="gym" class="quick-day-btn px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/15 text-[11px] font-medium text-slate-100 transition cursor-pointer">
                🏋️ 健身 21:45-22:45
              </button>
              <button type="button" data-quick-template="tkd" class="quick-day-btn px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/15 text-[11px] font-medium text-slate-100 transition cursor-pointer">
                🥋 跆拳道 10:00-11:00
              </button>
              <button type="button" data-quick-template="commute" class="quick-day-btn px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/15 text-[11px] font-medium text-slate-100 transition cursor-pointer">
                📚 通勤單字 09:30
              </button>
            </div>
          </div>
        </div>

        <!-- 單日時間軸清單 -->
        <div class="p-4 sm:p-5 max-h-[65vh] overflow-y-auto space-y-3" id="dayTimelineList">
          <!-- 由 JS 動態渲染該日時間軸 -->
        </div>
      </aside>
    </div>
  </main>

  <!-- 新增 / 編輯行程 Modal -->
  <div id="eventModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
    <div class="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 id="eventModalTitle" class="text-base sm:text-lg font-bold text-ink">新增行程</h3>
        <button type="button" id="closeEventModalBtn" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- 快捷模板按鈕列 -->
      <div class="bg-slate-50 rounded-xl p-3 border border-slate-200/70 space-y-2">
        <span class="block text-[11px] font-semibold text-slate-500">⚡ 點擊快速填入模板：</span>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-fill-tpl="work" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            💼 上班 10:30-21:30
          </button>
          <button type="button" data-fill-tpl="off" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            🛋️ 排班休假日
          </button>
          <button type="button" data-fill-tpl="gym" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            🏋️ 健身 21:45-22:45
          </button>
          <button type="button" data-fill-tpl="tkd" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            🥋 跆拳道 10:00-11:00
          </button>
          <button type="button" data-fill-tpl="commute" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            📚 通勤單字 09:30-10:00
          </button>
          <button type="button" data-fill-tpl="guide" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            🧭 導遊領隊考古題
          </button>
          <button type="button" data-fill-tpl="travel" class="modal-tpl-btn px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition cursor-pointer">
            ✈️ 旅遊行程規劃
          </button>
        </div>
      </div>

      <form id="eventForm" class="space-y-3.5">
        <input type="hidden" id="editEventId" />

        <!-- 分類選擇 -->
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">分類標籤</label>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2" id="modalCategoryRadios">
            <!-- 由 JS 渲染五大類別選項 -->
          </div>
        </div>

        <!-- 標題 -->
        <div>
          <label for="eventTitleInput" class="block text-xs font-semibold text-slate-600 mb-1">行程標題 <span class="text-rose-500">*</span></label>
          <input
            type="text"
            id="eventTitleInput"
            required
            placeholder="例如：Unit 2 新詞 30 詞音檔跟讀"
            class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-slate-800"
          />
        </div>

        <!-- 日期與時間 -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label for="eventDateInput" class="block text-xs font-semibold text-slate-600 mb-1">日期 <span class="text-rose-500">*</span></label>
            <input
              type="date"
              id="eventDateInput"
              required
              class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-slate-800"
            />
          </div>
          <div>
            <label for="eventStartInput" class="block text-xs font-semibold text-slate-600 mb-1">開始時間</label>
            <input
              type="time"
              id="eventStartInput"
              value="09:30"
              class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-slate-800"
            />
          </div>
          <div>
            <label for="eventEndInput" class="block text-xs font-semibold text-slate-600 mb-1">結束時間</label>
            <input
              type="time"
              id="eventEndInput"
              value="10:00"
              class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-slate-800"
            />
          </div>
        </div>

        <!-- 備註 -->
        <div>
          <label for="eventNoteInput" class="block text-xs font-semibold text-slate-600 mb-1">詳細內容／檢核重點（選填）</label>
          <textarea
            id="eventNoteInput"
            rows="2"
            placeholder="可填寫讀書頁數、重訓部位、班別注意事項或旅遊訂房資訊..."
            class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-slate-800"
          ></textarea>
        </div>

        <!-- 編輯模式專屬：快速順延 / 複製 / 刪除 -->
        <div id="editExtraActions" class="hidden pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <button type="button" id="postponeOneDayBtn" class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold transition cursor-pointer">
              順延一天 (+1日)
            </button>
            <button type="button" id="duplicateNextDayBtn" class="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-semibold transition cursor-pointer">
              複製到隔天
            </button>
          </div>
          <button type="button" id="deleteEventBtn" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition cursor-pointer">
            刪除此行程
          </button>
        </div>

        <!-- 送出列 -->
        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" id="cancelEventModalBtn" class="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer">
            取消
          </button>
          <button type="submit" class="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white shadow-xs cursor-pointer">
            儲存行程
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- 編輯考試倒數里程碑 Modal -->
  <div id="milestoneModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-ink">編輯目標里程碑倒數</h3>
        <button type="button" id="closeMilestoneModalBtn" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <form id="milestoneForm" class="space-y-3.5">
        <input type="hidden" id="editMilestoneIndex" />
        <div>
          <label for="milestoneTitleInput" class="block text-xs font-semibold text-slate-600 mb-1">目標名稱</label>
          <input type="text" id="milestoneTitleInput" required class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-slate-800" />
        </div>
        <div>
          <label for="milestoneDateInput" class="block text-xs font-semibold text-slate-600 mb-1">目標日期</label>
          <input type="date" id="milestoneDateInput" required class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-slate-800" />
        </div>
        <div>
          <label for="milestoneSubInput" class="block text-xs font-semibold text-slate-600 mb-1">補充說明（如報名月份）</label>
          <input type="text" id="milestoneSubInput" class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-slate-800" />
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" id="cancelMilestoneModalBtn" class="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer">取消</button>
          <button type="submit" class="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">更新倒數</button>
        </div>
      </form>
    </div>
  </div>

  <!-- 重載預設範本確認 Modal -->
  <div id="resetModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
    <div class="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200 space-y-4">
      <h3 class="text-base font-bold text-ink">確定要重新載入預設範本嗎？</h3>
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
        這將會恢復 2026/12/12 起跑的四週 N4 總複習進度、預設上班班表、健身與跆拳道排程（建議可先按「匯出備份 JSON」保存目前紀錄）。
      </p>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" id="cancelResetBtn" class="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer">取消</button>
        <button type="button" id="confirmResetBtn" class="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">確定重載</button>
      </div>
    </div>
  </div>

  <!-- Toast 提示 -->
  <div id="toast" class="fixed bottom-5 right-5 z-50 pointer-events-none opacity-0 translate-y-2 transition-all duration-300 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg">
    已更新
  </div>

  <script>
    /**
     * 個人全方位行事曆與進度規劃系統
     * 整合五大類別：工作排班、日文N2讀書、運動與跆拳道、導遊領隊考試、旅遊規劃
     */
    const STORAGE_KEY = 'omni_planner_116_117_v1';

    // 五大分類定義與現代感配色系統
    const CATEGORIES = {
      work: {
        id: 'work',
        label: '工作排班',
        emoji: '💼',
        badgeBg: 'bg-slate-100',
        badgeText: 'text-slate-700',
        border: 'border-slate-300',
        dot: 'bg-slate-600',
        pillBg: 'bg-slate-800 text-white'
      },
      japanese: {
        id: 'japanese',
        label: '日文 N2 進度',
        emoji: '📚',
        badgeBg: 'bg-indigo-50',
        badgeText: 'text-indigo-700',
        border: 'border-indigo-200',
        dot: 'bg-indigo-600',
        pillBg: 'bg-indigo-600 text-white'
      },
      sport: {
        id: 'sport',
        label: '運動與跆拳道',
        emoji: '🥋',
        badgeBg: 'bg-emerald-50',
        badgeText: 'text-emerald-700',
        border: 'border-emerald-200',
        dot: 'bg-emerald-600',
        pillBg: 'bg-emerald-600 text-white'
      },
      guide: {
        id: 'guide',
        label: '導遊領隊考試',
        emoji: '🧭',
        badgeBg: 'bg-amber-50',
        badgeText: 'text-amber-800',
        border: 'border-amber-200',
        dot: 'bg-amber-600',
        pillBg: 'bg-amber-600 text-white'
      },
      travel: {
        id: 'travel',
        label: '旅遊規劃',
        emoji: '✈️',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-sky-700',
        border: 'border-sky-200',
        dot: 'bg-sky-600',
        pillBg: 'bg-sky-600 text-white'
      }
    };

    // 預設三大考試倒數里程碑
    const DEFAULT_MILESTONES = [
      {
        title: '116年 JLPT N2（7月場）',
        date: '2027-07-04',
        sub: '預估 2027/03 中下旬開放報名'
      },
      {
        title: '116年 JLPT N2（12月場）',
        date: '2027-12-05',
        sub: '預估 2027/08 下旬開放報名'
      },
      {
        title: '117年 日語導遊領隊筆試',
        date: '2028-03-04',
        sub: '116/12 上旬報名・口試約 117/05 下旬'
      }
    ];

    // 建構 2026/12/12 起跑的 4 週完整預設行程範本（涵蓋工作、日文N4總複習、健身、跆拳道、導遊暖身）
    function buildDefaultEvents() {
      const ev = [];
      let seq = 1;
      const pushEv = (date, start, end, category, title, note = '') => {
        ev.push({
          id: `init-${seq++}`,
          date,
          start,
          end,
          category,
          title,
          note,
          completed: false
        });
      };

      // --- 第 1 週 (2026-12-12 ~ 2026-12-18) ---
      pushEv('2026-12-12', '10:00', '11:00', 'sport', '跆拳道課（60m）', '休假日 1 上午與教練約課');
      pushEv('2026-12-12', '14:00', '16:00', 'japanese', 'N5 基礎快篩＋動詞五段／一段變化總表', '確認 て形、ない形、辞書形、た形音便規則無死角');
      pushEv('2026-12-13', '10:00', '11:00', 'sport', '跆拳道課（60m）', '休假日 2 上午課程');
      pushEv('2026-12-13', '14:00', '15:30', 'japanese', '《N4 單字》Unit 1（30 詞）＋ N5 漏洞整理', '邊聽音檔邊跟讀，標記不熟詞彙');
      pushEv('2026-12-13', '16:00', '16:40', 'guide', '瀏覽 117 導遊領隊考試科目與歷屆題型架構', '先熟悉觀光法規、觀光資源與日語科配分比重');

      pushEv('2026-12-14', '09:30', '10:00', 'japanese', '《N4 單字》Unit 2 新詞（30 詞）音檔跟讀', '上班前／通勤時段');
      pushEv('2026-12-14', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '排班工作日');
      pushEv('2026-12-14', '21:45', '22:45', 'sport', '下班健身訓練 1（60m）', '重訓 1 小時');
      pushEv('2026-12-14', '23:15', '23:35', 'japanese', '睡前默寫一類（五段）動詞音便變化', '20 分鐘睡前記憶強化');

      pushEv('2026-12-15', '09:30', '10:00', 'japanese', '複習 Unit 1–2 錯詞', '通勤碎片時間');
      pushEv('2026-12-15', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '排班工作日');
      pushEv('2026-12-15', '21:45', '22:45', 'japanese', 'Unit 3（30 詞）＋《N4 文法》可能形、意向形、命令禁止形', '無健身日：專心文法精讀 40m ＋ 短對話聽力 20m');

      pushEv('2026-12-16', '09:30', '10:00', 'japanese', '《N4 單字》Unit 4 新詞（30 詞）', '通勤音檔跟讀');
      pushEv('2026-12-16', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '排班工作日');
      pushEv('2026-12-16', '21:45', '22:45', 'sport', '下班健身訓練 2（60m）', '重訓 1 小時');
      pushEv('2026-12-16', '23:15', '23:35', 'japanese', '睡前快刷 Unit 1–4 共 120 詞標記星號', '挑出不熟單字待週末重刷');

      pushEv('2026-12-17', '09:30', '10:00', 'japanese', '複習授受動詞基本方向圖', '通勤快速預習');
      pushEv('2026-12-17', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '排班工作日');
      pushEv('2026-12-17', '21:45', '22:45', 'japanese', 'Unit 5（30 詞）＋ 授受動詞（あげる・くれる・もらう）', '無健身日：精讀授受句型＋短文閱讀 2 篇');

      pushEv('2026-12-18', '09:30', '10:00', 'japanese', '聽本周文法例句音檔跟讀', '培養語感');
      pushEv('2026-12-18', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '排班工作日');
      pushEv('2026-12-18', '21:45', '22:45', 'sport', '下班健身訓練 3（60m）', '本週第 3 次重訓');
      pushEv('2026-12-18', '23:15', '23:35', 'japanese', '睡前預習「被動形、使役形」接續表', '為週末主攻暖身');

      // --- 第 2 週 (2026-12-19 ~ 2026-12-25) ---
      pushEv('2026-12-19', '10:00', '11:00', 'sport', '跆拳道課（60m）', '休假日 1 訓練');
      pushEv('2026-12-19', '14:00', '16:00', 'japanese', '被動形（～られる）與使役形（～させる）＋ Unit 1–5 錯詞總複習', '重點區分助詞「に／を」搭配，重刷 150 詞星號錯字');
      pushEv('2026-12-20', '10:00', '11:00', 'sport', '跆拳道課（60m）', '休假日 2 訓練');
      pushEv('2026-12-20', '14:00', '15:30', 'japanese', '★ 第 1 週小測驗（半回 N4 模擬題）＋ 錯題本整理', '檢核第 1 週弱點並抄錄例句');

      pushEv('2026-12-21', '09:30', '10:00', 'japanese', 'Unit 6 新詞（35 詞・自他動詞成對詞彙）', '如 開く／開ける、閉まる／閉める');
      pushEv('2026-12-21', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-21', '21:45', '22:45', 'sport', '下班健身訓練 1（60m）', '');
      pushEv('2026-12-21', '23:15', '23:35', 'japanese', '睡前複習第 1 週錯題小本', '');

      pushEv('2026-12-22', '09:30', '10:00', 'japanese', 'Unit 7 新詞（35 詞）音檔跟讀', '');
      pushEv('2026-12-22', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-22', '21:45', '22:45', 'japanese', '使役被動形（～させられる／縮約形～される）＋ 職場短對話聽力', '熟練五段動詞縮約形（書かされる）');

      pushEv('2026-12-23', '09:30', '10:00', 'japanese', 'Unit 8 新詞（35 詞）', '');
      pushEv('2026-12-23', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-23', '21:45', '22:45', 'sport', '下班健身訓練 2（60m）', '');
      pushEv('2026-12-23', '23:15', '23:35', 'japanese', '睡前默寫 10 組動詞「使役／被動／使役被動」三態', '');

      pushEv('2026-12-24', '09:30', '10:00', 'japanese', 'Unit 9 新詞（35 詞）', '');
      pushEv('2026-12-24', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-24', '21:45', '22:45', 'japanese', '基礎敬語（尊敬語 vs. 謙讓語）特殊動詞對照＋郵件閱讀', 'いらっしゃる、おっしゃる、伺う、拝見する');

      pushEv('2026-12-25', '09:30', '10:00', 'japanese', 'Unit 10 新詞（35 詞・累計 325 詞）', '');
      pushEv('2026-12-25', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-25', '21:45', '22:45', 'sport', '下班健身訓練 3（60m）', '');
      pushEv('2026-12-25', '23:15', '23:35', 'japanese', '睡前聽敬語句型音檔練習口頭替換', '');

      // --- 第 3 週 (2026-12-26 ~ 2027-01-01) ---
      pushEv('2026-12-26', '10:00', '11:00', 'sport', '跆拳道課（60m）', '');
      pushEv('2026-12-26', '14:00', '16:00', 'japanese', '條件表現四大句型（～と、～ば、～たら、～なら）＋ Unit 6–10 錯詞重刷', '累計 350 詞檢核達成');
      pushEv('2026-12-27', '10:00', '11:00', 'sport', '跆拳道課（60m）', '');
      pushEv('2026-12-27', '14:00', '15:30', 'japanese', '★ 第 2 週小測驗（敬語＋條件句專項）＋ 短文閱讀 2 篇計時', '目標正確率達 80%');

      pushEv('2026-12-28', '09:30', '10:00', 'japanese', 'Unit 11 新詞（40 詞・副詞與擬聲擬態詞）', '');
      pushEv('2026-12-28', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-28', '21:45', '22:45', 'sport', '下班健身訓練 1（60m）', '');
      pushEv('2026-12-28', '23:15', '23:35', 'japanese', '睡前快刷第 2 週星號錯字', '');

      pushEv('2026-12-29', '09:30', '10:00', 'japanese', 'Unit 12 新詞（40 詞）', '');
      pushEv('2026-12-29', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-29', '21:45', '22:45', 'japanese', '「～そうだ」樣態 vs. 傳聞接續差異 ＋ 氣象新聞轉述聽力', '注意 よい→よさそうだ 例外');

      pushEv('2026-12-30', '09:30', '10:00', 'japanese', 'Unit 13 新詞（40 詞）', '');
      pushEv('2026-12-30', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2026-12-30', '21:45', '22:45', 'sport', '下班健身訓練 2（60m）', '');
      pushEv('2026-12-30', '23:15', '23:35', 'japanese', '睡前整理「～ようだ、～らしい、～みたいだ」語氣小卡', '');

      pushEv('2026-12-31', '09:30', '10:00', 'japanese', 'Unit 14 新詞（40 詞）', '');
      pushEv('2026-12-31', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '跨年夜班表（若調班可直接編輯）');
      pushEv('2026-12-31', '21:45', '22:45', 'japanese', '推測與義務句型（～はずだ、～かもしれない、～なければならない）', '');

      pushEv('2027-01-01', '09:30', '10:00', 'japanese', 'Unit 15 新詞（40 詞・累計 550 詞）', '元旦保持單字手感');
      pushEv('2027-01-01', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '若元旦排休可一鍵修改為休假');
      pushEv('2027-01-01', '23:15', '23:35', 'japanese', '聽本週 5 個單元單字音檔盲測反應速度', '');

      // --- 第 4 週 (2027-01-02 ~ 2027-01-09) ---
      pushEv('2027-01-02', '10:00', '11:00', 'sport', '跆拳道課（60m）', '');
      pushEv('2027-01-02', '14:00', '16:00', 'japanese', '原因逆接與接續詞（～ので／～のに、～ために）＋ Unit 11–15 錯詞總檢核', '累計 550 詞檢核達成');
      pushEv('2027-01-03', '10:00', '11:00', 'sport', '跆拳道課（60m）', '');
      pushEv('2027-01-03', '14:00', '15:30', 'japanese', '★ 第 3 週小測驗（句子重組★排列題 10 題 ＋ 讀解聽解混合）', '');

      pushEv('2027-01-04', '09:30', '10:00', 'japanese', 'Unit 16 新詞（40 詞・外來語與複合名詞）', '');
      pushEv('2027-01-04', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2027-01-04', '21:45', '22:45', 'sport', '下班健身訓練 1（60m）', '');
      pushEv('2027-01-04', '23:15', '23:35', 'japanese', '睡前快刷第 3 週星號錯字', '');

      pushEv('2027-01-05', '09:30', '10:00', 'japanese', 'Unit 17 新詞（40 詞）', '');
      pushEv('2027-01-05', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2027-01-05', '21:45', '22:45', 'japanese', 'Unit 18 新詞 ＋ 補助動詞（～ておく、～てしまう、～てある）', '');

      pushEv('2027-01-06', '09:30', '10:00', 'japanese', 'Unit 19 新詞（40 詞）', '');
      pushEv('2027-01-06', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2027-01-06', '21:45', '22:45', 'sport', '下班健身訓練 2（60m）', '');
      pushEv('2027-01-06', '23:15', '23:35', 'japanese', '睡前翻閱 N4 助詞總整理表', '');

      pushEv('2027-01-07', '09:30', '10:00', 'japanese', 'Unit 20 新詞（40 詞・完成全書 750 詞）', '');
      pushEv('2027-01-07', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2027-01-07', '21:45', '22:45', 'japanese', 'N4 文法總目錄遮字自我掃描 ＋ 資訊檢索題練習', '');

      pushEv('2027-01-08', '09:30', '10:00', 'japanese', '輕鬆聽高頻句型音檔保持語感', '');
      pushEv('2027-01-08', '10:30', '21:30', 'work', '早晚全班（10:30-21:30）', '');
      pushEv('2027-01-08', '21:45', '22:45', 'sport', '下班健身訓練 3（60m）', '早點休息準備隔天全真模考');

      pushEv('2027-01-09', '10:00', '11:00', 'sport', '跆拳道課（60m）', '');
      pushEv('2027-01-09', '14:00', '16:10', 'japanese', '🏆 N4 完整全真模擬考（計時 125 分鐘）', '言語知識＋讀解 90m、聽解 35m，檢驗 4 週總複習成果');

      return ev;
    }

    // 應用程式狀態
    let appState = {
      currentYear: 2026,
      currentMonth: 11, // 0-indexed: 11 = 12月
      selectedDate: '2026-12-12',
      filterCategory: 'all', // 'all' | 'work' | 'japanese' | 'sport' | 'guide' | 'travel'
      events: [],
      milestones: []
    };

    // 載入 localStorage
    function loadAppState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.events)) {
            appState.events = parsed.events;
            appState.milestones = Array.isArray(parsed.milestones) && parsed.milestones.length === 3
              ? parsed.milestones
              : JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
            return;
          }
        }
      } catch (err) {
        console.error('讀取本機資料失敗，使用預設範本:', err);
      }
      appState.events = buildDefaultEvents();
      appState.milestones = JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
    }

    // 儲存至 localStorage
    function saveAppState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          events: appState.events,
          milestones: appState.milestones
        }));
      } catch (err) {
        console.error('儲存失敗:', err);
      }
    }

    // 輕量提示 Toast
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove('opacity-100', 'translate-y-0');
        el.classList.add('opacity-0', 'translate-y-2');
      }, 2200);
    }

    // HTML 安全跳脫
    function esc(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    // 日期工具：YYYY-MM-DD 加減天數
    function addDaysToDateStr(dateStr, deltaDays) {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      dt.setDate(dt.getDate() + deltaDays);
      const yy = dt.getFullYear();
      const mm = String(dt.getMonth() + 1).padStart(2, '0');
      const dd = String(dt.getDate()).padStart(2, '0');
      return `${yy}-${mm}-${dd}`;
    }

    // 取得星期幾中文
    function getWeekdayZh(dateStr) {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const names = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
      return names[dt.getDay()];
    }

    // 計算距離目標日期的天數
    function calcDaysLeft(targetDateStr) {
      const now = new Date();
      const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const [ty, tm, td] = targetDateStr.split('-').map(Number);
      const targetMidnight = new Date(ty, tm - 1, td);
      const diffMs = targetMidnight - todayMidnight;
      return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    }

    // 1. 渲染頂部三大考試倒數橫幅
    function renderCountdowns() {
      const container = document.getElementById('countdownContainer');
      const accentStyles = [
        { border: 'border-indigo-200/90', tag: 'bg-indigo-50 text-indigo-700', num: 'text-indigo-700' },
        { border: 'border-violet-200/90', tag: 'bg-violet-50 text-violet-700', num: 'text-violet-700' },
        { border: 'border-amber-200/90', tag: 'bg-amber-50 text-amber-800', num: 'text-amber-700' }
      ];

      container.innerHTML = appState.milestones.map((m, idx) => {
        const days = calcDaysLeft(m.date);
        const st = accentStyles[idx % accentStyles.length];
        const daysLabel = days > 0 ? `倒數 ${days} 天` : days === 0 ? '就是今天！' : `已過 ${Math.abs(days)} 天`;

        return `
          <div
            data-milestone-idx="${idx}"
            class="milestone-card group bg-white rounded-2xl border ${st.border} p-3.5 sm:p-4 shadow-2xs hover:shadow-sm transition cursor-pointer flex items-center justify-between gap-3"
            title="點擊可自訂目標名稱或日期"
          >
            <div class="min-w-0 space-y-1">
              <div class="flex items-center gap-1.5">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${st.tag}">
                  ${esc(m.date)}
                </span>
                <span class="text-[11px] text-slate-400 opacity-0 group-hover:opacity-100 transition">✎ 編輯</span>
              </div>
              <h2 class="text-xs sm:text-sm font-bold text-ink truncate">${esc(m.title)}</h2>
              <p class="text-[11px] text-slateSub truncate">${esc(m.sub || '')}</p>
            </div>
            <div class="text-right shrink-0">
              <span class="text-base sm:text-lg font-extrabold ${st.num}">${daysLabel}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    // 2. 渲染五大分類篩選按鈕列
    function renderCategoryFilters() {
      const bar = document.getElementById('categoryFilterBar');
      const allBtnActive = appState.filterCategory === 'all';
      let html = `
        <button
          type="button"
          data-cat-filter="all"
          class="cat-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
            allBtnActive ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
          }"
        >
          全部類別
        </button>
      `;

      Object.values(CATEGORIES).forEach(cat => {
        const isActive = appState.filterCategory === cat.id;
        html += `
          <button
            type="button"
            data-cat-filter="${cat.id}"
            class="cat-filter-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap border ${
              isActive
                ? `${cat.pillBg} border-transparent shadow-2xs`
                : `bg-white text-slate-700 ${cat.border} hover:bg-slate-50`
            }"
          >
            <span>${cat.emoji}</span>
            <span>${cat.label}</span>
          </button>
        `;
      });

      bar.innerHTML = html;
    }

    // 3. 渲染月曆檢視
    function renderCalendar() {
      const year = appState.currentYear;
      const month = appState.currentMonth; // 0-11
      document.getElementById('currentMonthLabel').textContent = `${year}年 ${month + 1}月`;

      const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) - 6 (Sat)
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // 統計當月可見行程數量
      const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
      const monthEvents = appState.events.filter(e => {
        const matchMonth = e.date.startsWith(monthPrefix);
        const matchCat = appState.filterCategory === 'all' || e.category === appState.filterCategory;
        return matchMonth && matchCat;
      });
      const doneMonthEvents = monthEvents.filter(e => e.completed).length;
      document.getElementById('monthSummaryText').textContent =
        `本月顯示：${monthEvents.length} 項（已完成 ${doneMonthEvents} 項）`;

      const todayObj = new Date();
      const todayStr = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, '0')}-${String(todayObj.getDate()).padStart(2, '0')}`;

      let cellsHtml = '';

      // 前置空白格
      for (let i = 0; i < firstDayOfMonth; i++) {
        cellsHtml += `<div class="cal-cell bg-slate-50/50 p-1.5"></div>`;
      }

      // 當月每一天
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isSelected = dateStr === appState.selectedDate;
        const isToday = dateStr === todayStr;

        // 該日符合篩選的行程並按開始時間排序
        const dayEvents = appState.events
          .filter(e => e.date === dateStr && (appState.filterCategory === 'all' || e.category === appState.filterCategory))
          .sort((a, b) => (a.start || '').localeCompare(b.start || ''));

        // 最多顯示 3 條色塊，超過顯示 +N 項
        const visibleBadges = dayEvents.slice(0, 3).map(ev => {
          const cat = CATEGORIES[ev.category] || CATEGORIES.work;
          return `
            <div class="flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] sm:text-[11px] leading-tight truncate border ${cat.badgeBg} ${cat.badgeText} ${cat.border} ${ev.completed ? 'opacity-50 line-through' : 'font-medium'}">
              <span class="w-1.5 h-1.5 rounded-full ${cat.dot} shrink-0"></span>
              <span class="truncate">${esc(ev.title)}</span>
            </div>
          `;
        }).join('');

        const moreCount = dayEvents.length - 3;

        cellsHtml += `
          <div
            data-cal-date="${dateStr}"
            class="cal-cell p-1.5 sm:p-2 transition cursor-pointer flex flex-col justify-between gap-1 ${
              isSelected
                ? 'bg-indigo-50/70 ring-2 ring-inset ring-slate-900'
                : 'hover:bg-slate-50/90'
            }"
          >
            <div class="flex items-center justify-between">
              <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                isSelected
                  ? 'bg-slate-900 text-white'
                  : isToday
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-700'
              }">
                ${day}
              </span>
              ${dayEvents.length > 0 ? `
                <span class="text-[10px] font-medium text-slate-400 hidden sm:inline">
                  ${dayEvents.filter(x => x.completed).length}/${dayEvents.length}
                </span>
              ` : ''}
            </div>

            <div class="space-y-1 overflow-hidden">
              ${visibleBadges}
              ${moreCount > 0 ? `
                <div class="text-[10px] font-semibold text-slate-500 pl-1">
                  + 還有 ${moreCount} 項...
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }

      // 補齊尾端空白格讓網格整齊
      const totalCells = firstDayOfMonth + daysInMonth;
      const remainder = totalCells % 7;
      if (remainder !== 0) {
        for (let i = 0; i < 7 - remainder; i++) {
          cellsHtml += `<div class="cal-cell bg-slate-50/50 p-1.5"></div>`;
        }
      }

      document.getElementById('calendarGrid').innerHTML = cellsHtml;
    }

    // 4. 渲染右側單日時間軸排程
    function renderDayTimeline() {
      const dateStr = appState.selectedDate;
      const [y, m, d] = dateStr.split('-').map(Number);
      document.getElementById('selectedDateTitle').textContent = `${y}年${m}月${d}日`;
      document.getElementById('selectedDayBadge').textContent = getWeekdayZh(dateStr);

      const listContainer = document.getElementById('dayTimelineList');
      const dayEvents = appState.events
        .filter(e => e.date === dateStr && (appState.filterCategory === 'all' || e.category === appState.filterCategory))
        .sort((a, b) => (a.start || '').localeCompare(b.start || ''));

      if (dayEvents.length === 0) {
        listContainer.innerHTML = `
          <div class="text-center py-10 px-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 space-y-2">
            <p class="text-sm font-semibold text-slate-600">這一天目前沒有排定行程</p>
            <p class="text-xs text-slate-400">可點擊上方「＋ 排入行程」或一鍵套用常用班表與運動模板</p>
          </div>
        `;
        return;
      }

      listContainer.innerHTML = dayEvents.map(ev => {
        const cat = CATEGORIES[ev.category] || CATEGORIES.work;
        const timeRange = ev.start && ev.end ? `${ev.start} – ${ev.end}` : ev.start || '全天';

        return `
          <div class="group rounded-xl border transition p-3.5 ${
            ev.completed
              ? 'bg-slate-50/80 border-slate-200/70'
              : `bg-white ${cat.border} hover:shadow-xs`
          }">
            <div class="flex items-start gap-3">
              <!-- 完成勾選框 -->
              <div class="pt-0.5">
                <input
                  type="checkbox"
                  data-toggle-id="${ev.id}"
                  class="chk-box"
                  ${ev.completed ? 'checked' : ''}
                  aria-label="標記完成 ${esc(ev.title)}"
                />
              </div>

              <!-- 行程主體（點擊開啟編輯） -->
              <div data-edit-id="${ev.id}" class="edit-event-trigger flex-1 min-w-0 cursor-pointer space-y-1">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${cat.badgeBg} ${cat.badgeText} ${cat.border}">
                    <span>${cat.emoji}</span>
                    <span>${cat.label}</span>
                  </span>
                  <span class="text-xs font-bold text-slate-500 tabular-nums">
                    ${esc(timeRange)}
                  </span>
                </div>

                <h4 class="text-sm font-bold leading-snug ${ev.completed ? 'line-through text-slate-400' : 'text-ink group-hover:text-indigo-700 transition'}">
                  ${esc(ev.title)}
                </h4>

                ${ev.note ? `
                  <p class="text-xs text-slateSub leading-relaxed">
                    ${esc(ev.note)}
                  </p>
                ` : ''}

                <!-- 快捷微調動作列 -->
                <div class="pt-1.5 flex items-center gap-2 text-[11px] text-slate-400">
                  <span class="group-hover:text-slate-700 font-medium">點擊編輯</span>
                  <span>•</span>
                  <button type="button" data-quick-postpone="${ev.id}" class="quick-postpone-btn hover:text-amber-700 font-medium cursor-pointer">
                    順延至明天
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // 渲染所有畫面模組
    function renderAll() {
      renderCountdowns();
      renderCategoryFilters();
      renderCalendar();
      renderDayTimeline();
    }

    // 渲染新增/編輯視窗內的五大分類單選按鈕
    function renderModalCategoryRadios(selectedCat = 'japanese') {
      const container = document.getElementById('modalCategoryRadios');
      container.innerHTML = Object.values(CATEGORIES).map(cat => {
        const checked = cat.id === selectedCat ? 'checked' : '';
        return `
          <label class="cursor-pointer">
            <input type="radio" name="eventCategory" value="${cat.id}" class="peer sr-only" ${checked} />
            <div class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white transition">
              <span>${cat.emoji}</span>
              <span>${cat.label}</span>
            </div>
          </label>
        `;
      }).join('');
    }

    // 套用快捷模板數值至表單
    function applyTemplateToForm(tplKey) {
      const titleEl = document.getElementById('eventTitleInput');
      const startEl = document.getElementById('eventStartInput');
      const endEl = document.getElementById('eventEndInput');
      const noteEl = document.getElementById('eventNoteInput');

      const map = {
        work: { cat: 'work', title: '早晚全班（10:30-21:30）', start: '10:30', end: '21:30', note: '排班工作日' },
        off: { cat: 'work', title: '排班休假日', start: '09:00', end: '18:00', note: '休假日可安排跆拳道與 2 小時讀書塊' },
        gym: { cat: 'sport', title: '下班健身訓練（60m）', start: '21:45', end: '22:45', note: '重訓 1 小時' },
        tkd: { cat: 'sport', title: '跆拳道課（60m）', start: '10:00', end: '11:00', note: '與教練約課 1 小時' },
        commute: { cat: 'japanese', title: '通勤日文單字音檔跟讀（30m）', start: '09:30', end: '10:00', note: '聆聽單字例句並跟讀' },
        guide: { cat: 'guide', title: '117 導遊領隊考古題練習（觀光法規／資源）', start: '14:00', end: '15:30', note: '刷近 5 年歷屆考題並整理錯題' },
        travel: { cat: 'travel', title: '旅遊行程與交通住宿規劃', start: '20:00', end: '21:00', note: '確認機票、住宿與景點動線' }
      };

      const item = map[tplKey];
      if (!item) return;
      renderModalCategoryRadios(item.cat);
      titleEl.value = item.title;
      startEl.value = item.start;
      endEl.value = item.end;
      noteEl.value = item.note;
    }

    // 開啟新增或編輯行程 Modal
    function openEventModal(eventObj = null) {
      const modal = document.getElementById('eventModal');
      const form = document.getElementById('eventForm');
      form.reset();

      if (eventObj) {
        document.getElementById('eventModalTitle').textContent = '編輯行程內容';
        document.getElementById('editEventId').value = eventObj.id;
        renderModalCategoryRadios(eventObj.category);
        document.getElementById('eventTitleInput').value = eventObj.title;
        document.getElementById('eventDateInput').value = eventObj.date;
        document.getElementById('eventStartInput').value = eventObj.start || '09:30';
        document.getElementById('eventEndInput').value = eventObj.end || '10:30';
        document.getElementById('eventNoteInput').value = eventObj.note || '';
        document.getElementById('editExtraActions').classList.remove('hidden');
        document.getElementById('editExtraActions').classList.add('flex');
      } else {
        document.getElementById('eventModalTitle').textContent = '新增行程';
        document.getElementById('editEventId').value = '';
        renderModalCategoryRadios('japanese');
        document.getElementById('eventDateInput').value = appState.selectedDate;
        document.getElementById('eventStartInput').value = '09:30';
        document.getElementById('eventEndInput').value = '10:00';
        document.getElementById('editExtraActions').classList.add('hidden');
        document.getElementById('editExtraActions').classList.remove('flex');
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeEventModal() {
      const modal = document.getElementById('eventModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // 匯出 Google 日曆標準 CSV（含 UTF-8 BOM 確保 Excel 與 Google 日曆中文不亂碼）
    function exportGoogleCalendarCsv() {
      const year = appState.currentYear;
      const month = appState.currentMonth;
      const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;

      const targetEvents = appState.events
        .filter(e => e.date.startsWith(monthPrefix))
        .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

      if (targetEvents.length === 0) {
        showToast('本月沒有可匯出的行程');
        return;
      }

      const csvEscape = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
      const headers = ['Subject', 'Start Date', 'Start Time', 'End Date', 'End Time', 'Description'];
      const rows = [headers.join(',')];

      targetEvents.forEach(ev => {
        const cat = CATEGORIES[ev.category] || CATEGORIES.work;
        const subject = `[${cat.label}] ${ev.title}`;
        const startDate = ev.date;
        const endDate = ev.date;
        const startTime = ev.start || '09:00';
        const endTime = ev.end || '10:00';
        const desc = ev.note || '';
        rows.push([
          csvEscape(subject),
          csvEscape(startDate),
          csvEscape(startTime),
          csvEscape(endDate),
          csvEscape(endTime),
          csvEscape(desc)
        ].join(','));
      });

      const bom = '\uFEFF';
      const blob = new Blob([bom + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Google日曆匯入_${year}年${month + 1}月行程.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`已匯出 ${year}年${month + 1}月 Google 日曆 CSV`);
    }

    // 匯出 JSON 完整備份
    function exportBackupJson() {
      const dataStr = JSON.stringify({
        exportedAt: new Date().toISOString(),
        events: appState.events,
        milestones: appState.milestones
      }, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `全方位行事曆備份_${appState.selectedDate}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已下載 JSON 備份檔案');
    }

    // 綁定所有互動事件
    function setupEvents() {
      // 月份切換
      document.getElementById('prevMonthBtn').addEventListener('click', () => {
        if (appState.currentMonth === 0) {
          appState.currentMonth = 11;
          appState.currentYear -= 1;
        } else {
          appState.currentMonth -= 1;
        }
        renderCalendar();
      });

      document.getElementById('nextMonthBtn').addEventListener('click', () => {
        if (appState.currentMonth === 11) {
          appState.currentMonth = 0;
          appState.currentYear += 1;
        } else {
          appState.currentMonth += 1;
        }
        renderCalendar();
      });

      document.getElementById('jumpDec2026Btn').addEventListener('click', () => {
        appState.currentYear = 2026;
        appState.currentMonth = 11;
        appState.selectedDate = '2026-12-12';
        renderAll();
        showToast('已跳轉至 2026/12/12 起跑日');
      });

      // 點擊月曆日期格
      document.getElementById('calendarGrid').addEventListener('click', (e) => {
        const cell = e.target.closest('[data-cal-date]');
        if (!cell) return;
        appState.selectedDate = cell.getAttribute('data-cal-date');
        renderCalendar();
        renderDayTimeline();
      });

      // 分類篩選列
      document.getElementById('categoryFilterBar').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat-filter]');
        if (!btn) return;
        appState.filterCategory = btn.getAttribute('data-cat-filter');
        renderAll();
      });

      // 單日快速一鍵加入按鈕
      document.querySelectorAll('.quick-day-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const tpl = btn.getAttribute('data-quick-template');
          const presets = {
            work: { category: 'work', title: '早晚全班（10:30-21:30）', start: '10:30', end: '21:30', note: '排班工作日' },
            gym: { category: 'sport', title: '下班健身訓練（60m）', start: '21:45', end: '22:45', note: '重訓 1 小時' },
            tkd: { category: 'sport', title: '跆拳道課（60m）', start: '10:00', end: '11:00', note: '與教練約課 1 小時' },
            commute: { category: 'japanese', title: '通勤單字音檔跟讀（30m）', start: '09:30', end: '10:00', note: '單字例句跟讀' }
          };
          const item = presets[tpl];
          if (!item) return;

          appState.events.push({
            id: 'ev-' + Date.now(),
            date: appState.selectedDate,
            start: item.start,
            end: item.end,
            category: item.category,
            title: item.title,
            note: item.note,
            completed: false
          });
          saveAppState();
          renderCalendar();
          renderDayTimeline();
          showToast(`已加入「${item.title}」`);
        });
      });

      // 單日時間軸事件委派（勾選、編輯、快速順延）
      document.getElementById('dayTimelineList').addEventListener('change', (e) => {
        if (e.target.classList.contains('chk-box')) {
          const id = e.target.getAttribute('data-toggle-id');
          const found = appState.events.find(x => x.id === id);
          if (found) {
            found.completed = !found.completed;
            saveAppState();
            renderCalendar();
            renderDayTimeline();
            showToast(found.completed ? '已完成項目！' : '已取消完成標記');
          }
        }
      });

      document.getElementById('dayTimelineList').addEventListener('click', (e) => {
        // 快速順延至明天
        const postponeBtn = e.target.closest('.quick-postpone-btn');
        if (postponeBtn) {
          e.stopPropagation();
          const id = postponeBtn.getAttribute('data-quick-postpone');
          const found = appState.events.find(x => x.id === id);
          if (found) {
            found.date = addDaysToDateStr(found.date, 1);
            saveAppState();
            renderCalendar();
            renderDayTimeline();
            showToast(`已順延至 ${found.date}`);
          }
          return;
        }

        // 點擊卡片編輯
        const editTrigger = e.target.closest('.edit-event-trigger');
        if (editTrigger) {
          const id = editTrigger.getAttribute('data-edit-id');
          const found = appState.events.find(x => x.id === id);
          if (found) openEventModal(found);
        }
      });

      // 開啟新增 Modal 按鈕群
      document.getElementById('desktopAddBtn').addEventListener('click', () => openEventModal(null));
      document.getElementById('mobileAddBtn').addEventListener('click', () => openEventModal(null));
      document.getElementById('addEventForDayBtn').addEventListener('click', () => openEventModal(null));

      document.getElementById('closeEventModalBtn').addEventListener('click', closeEventModal);
      document.getElementById('cancelEventModalBtn').addEventListener('click', closeEventModal);
      document.getElementById('eventModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('eventModal')) closeEventModal();
      });

      // Modal 內快捷模板填充
      document.querySelectorAll('.modal-tpl-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          applyTemplateToForm(btn.getAttribute('data-fill-tpl'));
        });
      });

      // 送出新增 / 編輯表單
      document.getElementById('eventForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const editId = document.getElementById('editEventId').value;
        const catRadio = document.querySelector('input[name="eventCategory"]:checked');
        const category = catRadio ? catRadio.value : 'japanese';
        const title = document.getElementById('eventTitleInput').value.trim();
        const date = document.getElementById('eventDateInput').value;
        const start = document.getElementById('eventStartInput').value;
        const end = document.getElementById('eventEndInput').value;
        const note = document.getElementById('eventNoteInput').value.trim();

        if (!title || !date) return;

        if (editId) {
          const idx = appState.events.findIndex(x => x.id === editId);
          if (idx !== -1) {
            appState.events[idx] = {
              ...appState.events[idx],
              category,
              title,
              date,
              start,
              end,
              note
            };
          }
          showToast('已更新行程內容');
        } else {
          appState.events.push({
            id: 'ev-' + Date.now(),
            category,
            title,
            date,
            start,
            end,
            note,
            completed: false
          });
          showToast('已新增行程');
        }

        // 同步切換視角到該行程日期
        appState.selectedDate = date;
        const [yy, mm] = date.split('-').map(Number);
        appState.currentYear = yy;
        appState.currentMonth = mm - 1;

        saveAppState();
        renderAll();
        closeEventModal();
      });

      // Modal 內順延一天 / 複製到隔天 / 刪除
      document.getElementById('postponeOneDayBtn').addEventListener('click', () => {
        const editId = document.getElementById('editEventId').value;
        const found = appState.events.find(x => x.id === editId);
        if (!found) return;
        found.date = addDaysToDateStr(found.date, 1);
        appState.selectedDate = found.date;
        const [yy, mm] = found.date.split('-').map(Number);
        appState.currentYear = yy;
        appState.currentMonth = mm - 1;
        saveAppState();
        renderAll();
        closeEventModal();
        showToast(`已順延至 ${found.date}`);
      });

      document.getElementById('duplicateNextDayBtn').addEventListener('click', () => {
        const editId = document.getElementById('editEventId').value;
        const found = appState.events.find(x => x.id === editId);
        if (!found) return;
        const nextDate = addDaysToDateStr(found.date, 1);
        appState.events.push({
          ...found,
          id: 'ev-' + Date.now(),
          date: nextDate,
          completed: false
        });
        saveAppState();
        renderAll();
        closeEventModal();
        showToast(`已複製一份至 ${nextDate}`);
      });

      document.getElementById('deleteEventBtn').addEventListener('click', () => {
        const editId = document.getElementById('editEventId').value;
        appState.events = appState.events.filter(x => x.id !== editId);
        saveAppState();
        renderAll();
        closeEventModal();
        showToast('已刪除該行程');
      });

      // 編輯三大考試倒數里程碑
      const mModal = document.getElementById('milestoneModal');
      document.getElementById('countdownContainer').addEventListener('click', (e) => {
        const card = e.target.closest('[data-milestone-idx]');
        if (!card) return;
        const idx = Number(card.getAttribute('data-milestone-idx'));
        const item = appState.milestones[idx];
        if (!item) return;
        document.getElementById('editMilestoneIndex').value = idx;
        document.getElementById('milestoneTitleInput').value = item.title;
        document.getElementById('milestoneDateInput').value = item.date;
        document.getElementById('milestoneSubInput').value = item.sub || '';
        mModal.classList.remove('hidden');
        mModal.classList.add('flex');
      });

      const closeMModal = () => {
        mModal.classList.add('hidden');
        mModal.classList.remove('flex');
      };
      document.getElementById('closeMilestoneModalBtn').addEventListener('click', closeMModal);
      document.getElementById('cancelMilestoneModalBtn').addEventListener('click', closeMModal);
      mModal.addEventListener('click', (e) => {
        if (e.target === mModal) closeMModal();
      });

      document.getElementById('milestoneForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const idx = Number(document.getElementById('editMilestoneIndex').value);
        appState.milestones[idx] = {
          title: document.getElementById('milestoneTitleInput').value.trim(),
          date: document.getElementById('milestoneDateInput').value,
          sub: document.getElementById('milestoneSubInput').value.trim()
        };
        saveAppState();
        renderCountdowns();
        closeMModal();
        showToast('已更新考試目標倒數');
      });

      // 匯出 CSV / JSON 與匯入 JSON
      document.getElementById('exportCsvBtn').addEventListener('click', exportGoogleCalendarCsv);
      document.getElementById('exportJsonBtn').addEventListener('click', exportBackupJson);

      document.getElementById('importJsonInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (parsed && Array.isArray(parsed.events)) {
              appState.events = parsed.events;
              if (Array.isArray(parsed.milestones) && parsed.milestones.length === 3) {
                appState.milestones = parsed.milestones;
              }
              saveAppState();
              renderAll();
              showToast('成功匯入 JSON 備份紀錄！');
            } else {
              showToast('檔案格式不符，請選擇正確的備份檔');
            }
          } catch (err) {
            showToast('讀取 JSON 檔案失敗');
          }
          e.target.value = '';
        };
        reader.readAsText(file);
      });

      // 重載預設範本 Modal
      const resetModal = document.getElementById('resetModal');
      document.getElementById('openResetModalBtn').addEventListener('click', () => {
        resetModal.classList.remove('hidden');
        resetModal.classList.add('flex');
      });
      const closeResetModal = () => {
        resetModal.classList.add('hidden');
        resetModal.classList.remove('flex');
      };
      document.getElementById('cancelResetBtn').addEventListener('click', closeResetModal);
      resetModal.addEventListener('click', (e) => {
        if (e.target === resetModal) closeResetModal();
      });
      document.getElementById('confirmResetBtn').addEventListener('click', () => {
        appState.events = buildDefaultEvents();
        appState.milestones = JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
        appState.currentYear = 2026;
        appState.currentMonth = 11;
        appState.selectedDate = '2026-12-12';
        saveAppState();
        renderAll();
        closeResetModal();
        showToast('已重新載入 12/12 起跑預設課表範本');
      });
    }

    // 啟動應用程式
    window.addEventListener('DOMContentLoaded', () => {
      loadAppState();
      renderAll();
      setupEvents();
    });
  </script>
</body>
</html>
