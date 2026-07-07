/**
 * 太陽動物醫院 - 前端互動邏輯 (main.js)
 * 功能：手機版漢堡選單切換、平滑滾動優化、點擊選單自動收合
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 獲取手機版漢堡選單的 DOM 節點
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenuList = document.getElementById('nav-menu-list');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // 2. 點擊漢堡選單按鈕的開關邏輯
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenuList.classList.toggle('active');
    });

    // 3. UX 優化：當點擊選單內的任意連結時，自動關閉手機版側邊欄 (避免畫面被擋住)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenuList.classList.remove('active');
        });
    });

    // 4. 進階平滑滾動補強 (Smooth Scroll Offset Fix)
    // 傳統 CSS smooth scroll 會導致錨點頂部被「固定導覽列 (Sticky Navbar)」遮住
    // 這裡用 JS 計算精準高度來修正這個痛點
    const allInternalLinks = document.querySelectorAll('a[href^="#"]');
    
    allInternalLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // 如果只有 "#" 則不執行
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault(); // 阻斷原生跳轉
                
                // 獲取導覽列的動態高度
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                // 計算目標區塊距離網頁頂部的精準位置，並減去導覽列高度
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight - 15; // 額外加 15px 留白更優雅

                // 執行精準的平滑滾動
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    // 5. 醫療團隊頁籤切換 (Tabs Control)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有按鈕的 active 狀態
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // 隱藏所有醫師面板
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // 為當前點擊的按鈕加上 active
            button.classList.add('active');
            
            // 找出對應的面板 ID 並顯示它
            const targetPanelId = button.getAttribute('data-tab');
            const targetPanel = document.getElementById(targetPanelId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    // 6. 門診時間固定時段 vs 圖片班表切換
    const switchButtons = document.querySelectorAll('.switch-btn');
    const schedulePanels = document.querySelectorAll('.schedule-view-panel');

    switchButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchButtons.forEach(b => b.classList.remove('active'));
            schedulePanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });
});