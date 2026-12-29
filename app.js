/* ==========================================================================
   khiemnd-uiux.cv — Nguyễn Đình Khiêm Portfolio Application Logic
   Vanilla ES6, accessible keyboard ergonomics, zero dependencies
   ========================================================================== */

(() => {
  'use strict';

  const CONTACT_EMAIL = 'khiemnd00@gmail.com';
  const LINKEDIN_URL = 'https://vn.linkedin.com/in/khiemnd00/vi';

  /* ------------------------------------------------------------------------
     1. PROJECTS & EXPLORATIONS DATASET (Honest & NDA-safe)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'vietinbank-lc-journey',
      title: 'Hành trình LC — Tài trợ thương mại (BPM)',
      client: 'VietinBank · M2S01',
      category: 'Trade Finance',
      role: 'Senior UI/UX Designer',
      year: 2026,
      periodLabel: '2025 – 2026',
      focusLabel: 'BPM · LC Journey · SWIFT 2026',
      status: 'PRODUCTION',
      image: 'assets/case-lc-journey.jpg',
      summary:
        'Tái thiết kế toàn diện trải nghiệm xử lý Hành trình Thư tín dụng (LC — Letter of Credit) trên hệ thống nội bộ VietinBank BPM (MVP 3 & MVP 4), đồng bộ dữ liệu hai chiều với VietinBank eFAST — bao phủ từ khởi tạo, sửa đổi LC (chính thức & rà soát song song/nối tiếp), kiểm tra cấm vận AML, chuẩn điện SWIFT 2026 đến thanh toán Bộ chứng từ & UPAS LC.',
      problem:
        'Nghiệp vụ Tài trợ thương mại (LC nhập khẩu/xuất khẩu) có mật độ dữ liệu cực lớn, nhiều điều khoản SWIFT phức tạp và đòi hỏi phối hợp chặt chẽ qua nhiều vai trò chuyên môn (RM/QHKH, TTTM, HTTD, TT TTTM) giữa Chi nhánh và Hội sở. Giao diện cũ dễ gây quá tải nhận thức, khó theo dõi tiến độ giữa các phòng ban và tiềm ẩn sai sót khi luân chuyển hồ sơ giữa eFAST và BPM.',
      solution:
        'Tái cấu trúc không gian làm việc (New Design) theo hướng phân tầng rõ ràng: thanh trạng thái đa vai trò ngay đầu hồ sơ (RM · TTTM · HTTD · TT TTTM), banner định vị bước hiện tại, hệ thống form Accordion thu gọn theo ngữ cảnh kèm tooltip giải thích nghiệp vụ tại chỗ, modal tra cứu nhanh (CIF, mã ngành, số tài khoản, người hưởng) và thanh hành động cố định (Đệ trình, Chuyển trả eFAST, Chuyển luồng, Lưu) cùng bộ modal xác nhận an toàn.',
      highlights: [
        { label: 'Phạm vi', value: 'MVP 3 & 4', note: 'Sửa đổi · AML · Thanh toán' },
        { label: 'Phân vai', value: '4 Roles', note: 'RM · TTTM · HTTD · TT TTTM' },
        { label: 'Tiêu chuẩn', value: 'SWIFT 2026', note: 'Đồng bộ BPM ↔ eFAST' },
      ],
      modules: [
        {
          phase: 'MVP 3',
          name: 'Sửa đổi LC (Chính thức & Rà soát)',
          desc: 'Hàng đợi công việc, khởi tạo sửa đổi, bước Thu thập → Hoàn thiện hỗ trợ luồng rà soát song song và nối tiếp.',
        },
        {
          phase: 'SWIFT',
          name: 'Chuẩn hóa điện SWIFT 2026',
          desc: 'Cấu trúc lại biểu mẫu điều khoản, dung sai giá trị LC và màn hình LC Details cho cả luồng Phát hành & Sửa đổi.',
        },
        {
          phase: 'MVP 4',
          name: 'Kiểm tra tuân thủ & Check AML',
          desc: 'Tích hợp tra cứu cấm vận, hiển thị kết quả HIT/NO HIT, chấm điểm rủi ro AML và quản lý bên liên quan ngay trên hồ sơ.',
        },
        {
          phase: 'MVP 4',
          name: 'Thanh toán LC & UPAS LC (BCT)',
          desc: 'Xử lý xuyên suốt Chi nhánh ↔ Hội sở: Kiểm tra BCT, Thông báo sơ bộ, Trả lời sai sót, Chấp nhận & Thanh toán BCT/UPAS LC.',
        },
      ],
      gallery: [
        {
          src: 'assets/lc-screen-queue.jpg',
          title: 'Hàng đợi công việc cần xử lý',
          tag: 'MVP 3 · Sửa đổi LC',
          caption: 'Quản lý tập trung hồ sơ LC nhập khẩu/xuất khẩu, bộ lọc đa tiêu chí (BPM, eFAST, Số LC, CIF) và phân tách rõ vai trò RM / TTTM.',
        },
        {
          src: 'assets/lc-screen-collect.jpg',
          title: 'Chi tiết hồ sơ — Bước thu thập đa vai trò',
          tag: 'Multi-role UX',
          caption: 'Thanh trạng thái RM · TTTM · HTTD · TT TTTM, banner ngữ cảnh bước xử lý, form Accordion thu gọn và tooltip giải thích nghiệp vụ tại chỗ.',
        },
        {
          src: 'assets/lc-screen-init.jpg',
          title: 'Modal Khởi tạo sửa đổi LC',
          tag: 'Quick Lookup',
          caption: 'Tra cứu và chọn nhanh hồ sơ LC gốc theo CIF, BIC Code, người hưởng và phương thức cấp tín dụng ngay trong luồng làm việc.',
        },
        {
          src: 'assets/lc-screen-payment.jpg',
          title: 'Hành trình Thanh toán LC & Bộ chứng từ',
          tag: 'MVP 4 · BCT & UPAS',
          caption: 'Theo dõi tập trung các giao dịch Thanh toán BCT, Chấp nhận BCT, Thông báo sơ bộ và đồng bộ số giao dịch eFAST ↔ BPM.',
        },
      ],
      deliverables: [
        'Trade Finance UX',
        'BPM Enterprise Workspace',
        'Multi-Role Workflows',
        'SWIFT 2026 & AML UI',
        'High-Density Forms',
        'Design System Components',
      ],
    },
    {
      id: 'vietinbank-efast',
      title: 'VietinBank eFAST',
      client: 'VietinBank',
      category: 'Digital Banking',
      role: 'UI/UX Designer',
      year: 2026,
      periodLabel: 'Hiện tại',
      focusLabel: 'Omnichannel · Corporate UX',
      status: 'PRODUCTION',
      image: 'assets/case-fintech.jpg',
      summary:
        'Nền tảng ngân hàng số dành cho khách hàng doanh nghiệp của VietinBank. Nội dung được trình bày ở mức tóm tắt an toàn theo quy định bảo mật (NDA); chi tiết quy trình và màn hình sâu hơn có thể trao đổi trực tiếp khi kết nối.',
      problem:
        'Khách hàng doanh nghiệp xử lý khối lượng giao dịch, phê duyệt đa cấp và quản lý tài khoản phức tạp — đòi hỏi giao diện vừa an toàn, chính xác nghiệp vụ vừa giảm tải nhận thức cho người dùng mỗi ngày.',
      solution:
        'Thiết kế rõ ràng theo luồng công việc doanh nghiệp, ưu tiên phân cấp thông tin mạch lạc, chuẩn hóa trạng thái/thông báo bằng UX Writing dễ hiểu và đảm bảo sự liền mạch đa kênh (Web & Mobile).',
      highlights: [
        { label: 'Phạm vi', value: 'eFAST', note: 'Corporate Banking' },
        { label: 'Mức độ', value: 'NDA-safe', note: 'Tóm tắt an toàn' },
        { label: 'Trọng tâm', value: 'Trust UX', note: 'Trực quan & An toàn' },
      ],
      deliverables: ['Digital Banking UX', 'User Flows & Wireframes', 'Omnichannel Consistency', 'UX Writing', 'Developer Handoff'],
    },
    {
      id: 'banking-design-system',
      title: 'Scalable Banking UI System',
      client: 'System Exploration',
      category: 'Design System',
      role: 'Senior Product Designer',
      year: 2025,
      periodLabel: '2025',
      focusLabel: 'Tokens · WCAG 2.2 AA',
      status: 'CONCEPT',
      image: 'assets/case-design-system.jpg',
      summary:
        'Khung kiến trúc Design System định hướng mở rộng cho các nền tảng tài chính: phân tầng color/spacing tokens, bộ component cốt lõi và hướng dẫn sử dụng nhất quán giữa designer & kỹ sư.',
      problem:
        'Khi sản phẩm ngân hàng phát triển nhiều phân hệ song song (web doanh nghiệp, mobile, công cụ nội bộ), việc thiếu quy chuẩn chung dễ dẫn đến sai lệch giao diện và tốn thời gian rà soát.',
      solution:
        'Đề xuất cấu trúc token 3 lớp (Primitive → Semantic → Component), kiểm tra độ tương phản chữ/nền chuẩn WCAG AA và ghi chú rõ trạng thái focus, lỗi và tương tác bàn phím.',
      highlights: [
        { label: 'Cấu trúc', value: '3 Tiers', note: 'Token Architecture' },
        { label: 'Khả dụng', value: 'AA', note: 'Contrast & Focus' },
        { label: 'Mục tiêu', value: 'Scale', note: 'Dễ bảo trì & mở rộng' },
      ],
      deliverables: ['Token Architecture', 'Component Guidelines', 'Accessibility Rules', 'Documentation Structure'],
    },
    {
      id: 'personal-finance-mobile',
      title: 'Tài chính cá nhân & Quản lý chi tiêu',
      client: 'Concept & Study',
      category: 'Personal Finance',
      role: 'Product Designer',
      year: 2025,
      periodLabel: '2025',
      focusLabel: 'Mobile UI · UX Writing',
      status: 'CONCEPT',
      image: 'assets/case-mobile-banking.jpg',
      summary:
        'Nghiên cứu trải nghiệm ứng dụng ngân hàng số và quản lý tài chính cá nhân giúp người dùng Việt theo dõi số dư, phân loại chi tiêu và hiểu các biến động tài khoản một cách dễ dàng.',
      problem:
        'Nhiều ứng dụng tài chính hiển thị quá nhiều số liệu khô khan hoặc thuật ngữ chuyên ngành khiến người dùng phổ thông khó nắm bắt bức tranh chi tiêu hàng tháng.',
      solution:
        'Tối ưu bố cục thẻ số dư, biểu đồ danh mục đơn giản và viết lại microcopy theo ngôn ngữ đời thường, rõ ràng để người dùng an tâm thao tác trên màn hình nhỏ.',
      highlights: [
        { label: 'Nền tảng', value: 'Mobile', note: 'iOS & Android' },
        { label: 'Ngôn ngữ', value: 'VI-first', note: 'UX Writing gần gũi' },
        { label: 'Hiển thị', value: 'Clear', note: 'Phân cấp dễ quét' },
      ],
      deliverables: ['Mobile UI Design', 'Spending Visualization', 'UX Writing & Microcopy', 'Interactive Prototype'],
    },
    {
      id: 'internal-ops-system',
      title: 'Hệ thống vận hành nội bộ (Internal Systems)',
      client: 'Enterprise Pattern',
      category: 'Internal Systems',
      role: 'UI/UX Designer',
      year: 2024,
      periodLabel: '2024',
      focusLabel: 'Maker-Checker · High-Density',
      status: 'OVERVIEW',
      image: null,
      summary:
        'Tổng hợp các mẫu thiết kế cho hệ thống nội bộ và công cụ vận hành trong lĩnh vực tài chính: bảng dữ liệu mật độ cao, quy trình phê duyệt Maker–Checker và phân quyền theo vai trò.',
      problem:
        'Nhân viên nghiệp vụ phải xử lý lượng lớn hồ sơ mỗi ngày; giao diện rối rắm và thiếu cơ chế phản hồi rõ ràng làm tăng nguy cơ sai sót thao tác.',
      solution:
        'Áp dụng bố cục desktop 3 tầng, bộ lọc nhanh, hiển thị trạng thái xử lý mạch lạc (không chỉ dựa vào màu sắc) và tối ưu điều hướng bằng bàn phím.',
      highlights: [
        { label: 'Mô hình', value: 'Role-based', note: 'Maker–Checker' },
        { label: 'Thiết bị', value: 'Desktop', note: 'Mật độ thông tin cao' },
        { label: 'Mục tiêu', value: 'Accuracy', note: 'Giảm sai sót thao tác' },
      ],
      deliverables: ['Desktop Workspace Pattern', 'Data Table Specs', 'Approval Workflows', 'State & Error Handling'],
    },
    {
      id: 'omnichannel-ux-framework',
      title: 'Omnichannel Journey Framework',
      client: 'Research Note',
      category: 'Omnichannel',
      role: 'Senior Product Designer',
      year: 2024,
      periodLabel: '2024',
      focusLabel: 'Web ↔ Mobile Continuity',
      status: 'RESEARCH',
      image: null,
      summary:
        'Khung đánh giá tính liên tục trải nghiệm khi người dùng chuyển đổi giữa Web Desktop, Mobile App và các kênh hỗ trợ trong hành trình dịch vụ tài chính.',
      problem:
        'Người dùng thường khởi tạo giao dịch hoặc tra cứu trên một thiết bị rồi tiếp tục trên thiết bị khác — nếu thuật ngữ và trạng thái không đồng nhất, trải nghiệm dễ bị đứt gãy.',
      solution:
        'Chuẩn hóa từ vựng nghiệp vụ, logic hiển thị trạng thái và cấu trúc điều hướng chéo giữa các điểm chạm để giảm học lại cho người dùng.',
      highlights: [
        { label: 'Điểm chạm', value: 'Multi', note: 'Web · App · Support' },
        { label: 'Trọng tâm', value: 'Unified', note: 'Thuật ngữ đồng bộ' },
        { label: 'Đầu ra', value: 'Guide', note: 'Journey Mapping' },
      ],
      deliverables: ['Journey Maps', 'Terminology Glossary', 'Cross-platform Patterns'],
    },
    {
      id: 'fintech-ux-writing-guide',
      title: 'UX Writing for Financial Trust',
      client: 'Writing Notes',
      category: 'UX Writing',
      role: 'Product Designer',
      year: 2023,
      periodLabel: '2023',
      focusLabel: 'Microcopy · Error Clarity',
      status: 'RESEARCH',
      image: null,
      summary:
        'Bộ nguyên tắc viết nội dung giao diện (microcopy) cho sản phẩm tài chính: thông báo lỗi rõ nguyên nhân – cách khắc phục, xác nhận giao dịch minh bạch và giọng văn đáng tin cậy.',
      problem:
        'Các thông báo kỹ thuật mơ hồ (ví dụ “Lỗi hệ thống”) gây hoang mang cho người dùng khi liên quan trực tiếp đến giao dịch tiền tệ.',
      solution:
        'Xây dựng công thức thông báo 3 phần (Chuyện gì xảy ra → Tiền/trạng thái có an toàn không → Bước tiếp theo cần làm gì) áp dụng cho form và dialog xác nhận.',
      highlights: [
        { label: 'Áp dụng', value: 'Forms', note: 'Alerts & Empty States' },
        { label: 'Giọng văn', value: 'Calm', note: 'Rõ ràng & Trấn an' },
        { label: 'Tác động', value: 'Clarity', note: 'Giảm hiểu nhầm' },
      ],
      deliverables: ['Tone & Voice Matrix', 'Error Message Templates', 'Confirmation Copy Patterns'],
    },
  ];

  const CATEGORIES = ['Tất cả', 'Trade Finance', 'Digital Banking', 'Design System', 'Personal Finance', 'Internal Systems', 'Omnichannel', 'UX Writing'];

  /* ------------------------------------------------------------------------
     2. STATE & ELEMENT REFERENCES
     ------------------------------------------------------------------------ */
  const state = {
    activeCategory: 'Tất cả',
    searchQuery: '',
    sortDir: 'desc',
    selectedIds: new Set(),
    activeProjectId: null,
    paletteIndex: 0,
    lastFocusedElement: null,
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     3. TOAST NOTIFICATIONS (aria-live="polite")
     ------------------------------------------------------------------------ */
  function showToast(message, type = 'info') {
    const container = $('#toast-container');
    if (!container) return;

    const palette = {
      success: 'bg-[#0F1F1B]/95 border-emerald-500/40 text-emerald-200',
      error: 'bg-[#251018]/95 border-rose-500/40 text-rose-200',
      info: 'bg-[#131C2F]/95 border-indigo-500/40 text-indigo-100',
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-xs font-medium flex items-center gap-2.5 transition-all duration-200 translate-y-1 opacity-0 ${palette[type] || palette.info}`;
    toast.innerHTML = `
      <span class="h-1.5 w-1.5 rounded-full ${type === 'success' ? 'bg-emerald-400' : type === 'error' ? 'bg-rose-400' : 'bg-indigo-400'} shrink-0"></span>
      <span>${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-1', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', '-translate-y-1');
      setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  /* ------------------------------------------------------------------------
     4. LIVE VIETNAM CLOCK (Hà Nội UTC+7)
     ------------------------------------------------------------------------ */
  function updateClock() {
    const el = $('#local-clock');
    if (!el) return;
    try {
      const now = new Date();
      el.textContent = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
    } catch {
      const d = new Date();
      el.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ------------------------------------------------------------------------
     5. SIDEBAR COLLAPSE & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const sidebar = $('#sidebar');
  const mobileBackdrop = $('#mobile-sidebar-backdrop');
  const collapseBtn = $('#sidebar-collapse-btn');
  const collapseIcon = $('#sidebar-collapse-icon');

  function setSidebarCollapsed(collapsed) {
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    if (collapseIcon) {
      collapseIcon.style.transform = collapsed ? 'rotate(180deg)' : '';
    }
    if (collapseBtn) {
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
    }
    try {
      localStorage.setItem('khiem_sidebar_collapsed', collapsed ? '1' : '0');
    } catch { /* ignore storage errors */ }
  }

  try {
    if (localStorage.getItem('khiem_sidebar_collapsed') === '1' && window.innerWidth >= 1024) {
      setSidebarCollapsed(true);
    }
  } catch { /* ignore */ }

  collapseBtn?.addEventListener('click', () => {
    setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed'));
  });

  function openMobileSidebar() {
    sidebar?.classList.remove('-translate-x-full');
    mobileBackdrop?.classList.remove('hidden');
  }
  function closeMobileSidebar() {
    sidebar?.classList.add('-translate-x-full');
    mobileBackdrop?.classList.add('hidden');
  }

  $('#mobile-sidebar-open')?.addEventListener('click', openMobileSidebar);
  $('#mobile-sidebar-close')?.addEventListener('click', closeMobileSidebar);
  mobileBackdrop?.addEventListener('click', closeMobileSidebar);

  $$('[data-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) closeMobileSidebar();
    });
  });

  /* ------------------------------------------------------------------------
     6. ACTIVE SECTION TRACKING (Breadcrumb + Sidebar highlight)
     ------------------------------------------------------------------------ */
  const sectionMeta = {
    overview: 'Tổng quan',
    featured: 'Dự án tiêu biểu',
    archive: 'Danh mục dự án',
    process: 'Quy trình & Trọng tâm',
    about: 'Về tôi & Liên hệ',
  };

  function setActiveNav(id) {
    const breadcrumb = $('#current-breadcrumb');
    if (breadcrumb && sectionMeta[id]) {
      breadcrumb.textContent = sectionMeta[id];
    }
    $$('[data-nav]').forEach((el) => {
      const isMatch = el.getAttribute('data-nav') === id;
      el.classList.toggle('active', isMatch);
      if (isMatch) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
  }

  const sections = Object.keys(sectionMeta).map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveNav(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    $$('.reveal').forEach((el) => revealObserver.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     7. HERO INTERACTIVE MOCKUP SWITCHER
     ------------------------------------------------------------------------ */
  $$('[data-mockup-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-mockup-tab');
      $$('[data-mockup-tab]').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });
      $$('[data-mockup-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-mockup-panel') !== target);
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. COPY EMAIL ACTION
     ------------------------------------------------------------------------ */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast(`Đã sao chép ${CONTACT_EMAIL}`, 'success');
    } catch {
      showToast(`Email liên hệ: ${CONTACT_EMAIL}`, 'info');
    }
  }
  $$('[data-copy-email]').forEach((btn) => btn.addEventListener('click', copyEmail));

  /* ------------------------------------------------------------------------
     9. PROJECT INDEX TABLE: FILTER, SEARCH, SORT, MULTI-SELECT & BATCH BAR
     ------------------------------------------------------------------------ */
  function renderFilterChips() {
    const container = $('#filter-chips');
    if (!container) return;
    container.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === 'Tất cả' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
      const active = state.activeCategory === cat;
      return `
        <button type="button" data-filter-cat="${escapeHtml(cat)}" aria-pressed="${active}"
          class="filter-chip px-3 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] text-xs font-medium text-slate-300 hover:text-white transition-all inline-flex items-center gap-1.5">
          <span>${escapeHtml(cat)}</span>
          <span class="font-mono-tech text-[10px] ${active ? 'text-indigo-200' : 'text-slate-400'}">${count}</span>
        </button>
      `;
    }).join('');

    $$('[data-filter-cat]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-filter-cat') || 'Tất cả';
        renderFilterChips();
        renderArchiveTable();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      const matchCat = state.activeCategory === 'Tất cả' || p.category === state.activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return [p.title, p.client, p.category, p.role, p.focusLabel, p.status, p.periodLabel]
        .some((field) => field.toLowerCase().includes(q));
    });

    filtered.sort((a, b) => (state.sortDir === 'desc' ? b.year - a.year : a.year - b.year));
    return filtered;
  }

  function getBadgeClasses(status) {
    if (status === 'PRODUCTION') return { box: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25', dot: 'bg-emerald-400' };
    if (status === 'CONCEPT') return { box: 'bg-cyan-500/10 text-cyan-200 border-cyan-500/25', dot: 'bg-cyan-400' };
    if (status === 'OVERVIEW') return { box: 'bg-indigo-500/10 text-indigo-200 border-indigo-500/25', dot: 'bg-indigo-400' };
    return { box: 'bg-slate-500/10 text-slate-300 border-white/15', dot: 'bg-slate-400' };
  }

  function renderArchiveTable() {
    const tbody = $('#archive-tbody');
    const empty = $('#archive-empty');
    const countEl = $('#archive-count');
    const selectAll = $('#select-all-projects');
    if (!tbody || !empty || !countEl) return;

    const list = getFilteredProjects();
    countEl.textContent = `${list.length} mục`;

    if (list.length === 0) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      if (selectAll) selectAll.checked = false;
      return;
    }

    empty.classList.add('hidden');
    tbody.innerHTML = list.map((p) => {
      const checked = state.selectedIds.has(p.id);
      const badge = getBadgeClasses(p.status);
      return `
        <tr class="group transition-colors hover:bg-white/[0.03] ${checked ? 'bg-indigo-500/[0.06]' : ''}">
          <td class="py-3.5 pl-5 pr-2">
            <label class="inline-flex items-center cursor-pointer">
              <span class="sr-only">Chọn mục ${escapeHtml(p.title)}</span>
              <input type="checkbox" class="custom-checkbox row-checkbox" data-id="${p.id}" ${checked ? 'checked' : ''} />
            </label>
          </td>
          <td class="py-3.5 px-3">
            <button type="button" data-open-project="${p.id}" class="text-left group/btn focus:outline-none">
              <div class="font-semibold text-white group-hover/btn:text-indigo-300 transition-colors">${escapeHtml(p.title)}</div>
              <div class="text-xs text-slate-400">${escapeHtml(p.client)}</div>
            </button>
          </td>
          <td class="py-3.5 px-3">
            <span class="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono-tech text-slate-300 whitespace-nowrap">${escapeHtml(p.category)}</span>
          </td>
          <td class="py-3.5 px-3 text-xs text-slate-300 whitespace-nowrap">${escapeHtml(p.role)}</td>
          <td class="py-3.5 px-3">
            <span class="font-mono-tech text-xs font-medium text-cyan-300 whitespace-nowrap">${escapeHtml(p.focusLabel)}</span>
          </td>
          <td class="py-3.5 px-3 font-mono-tech text-xs text-slate-400 whitespace-nowrap">${escapeHtml(p.periodLabel)}</td>
          <td class="py-3.5 pl-3 pr-5 text-right">
            <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[10px] font-mono-tech ${badge.box}">
              <span class="h-1.5 w-1.5 rounded-full ${badge.dot}"></span>
              ${p.status}
            </span>
          </td>
        </tr>
      `;
    }).join('');

    if (selectAll) {
      selectAll.checked = list.length > 0 && list.every((p) => state.selectedIds.has(p.id));
    }

    $$('.row-checkbox', tbody).forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.getAttribute('data-id');
        if (!id) return;
        if (cb.checked) state.selectedIds.add(id);
        else state.selectedIds.delete(id);
        updateBatchBar();
        renderArchiveTable();
      });
    });

    $$('[data-open-project]', tbody).forEach((btn) => {
      btn.addEventListener('click', () => openProjectDrawer(btn.getAttribute('data-open-project')));
    });
  }

  function updateBatchBar() {
    const bar = $('#batch-action-bar');
    const count = $('#batch-count');
    if (!bar || !count) return;
    const n = state.selectedIds.size;
    count.textContent = String(n);
    bar.classList.toggle('open', n >= 2);
  }

  $('#select-all-projects')?.addEventListener('change', (e) => {
    const checked = e.target.checked;
    getFilteredProjects().forEach((p) => {
      if (checked) state.selectedIds.add(p.id);
      else state.selectedIds.delete(p.id);
    });
    updateBatchBar();
    renderArchiveTable();
  });

  $('#archive-search')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderArchiveTable();
  });

  $('#archive-reset-btn')?.addEventListener('click', () => {
    state.activeCategory = 'Tất cả';
    state.searchQuery = '';
    const input = $('#archive-search');
    if (input) input.value = '';
    renderFilterChips();
    renderArchiveTable();
  });

  $$('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
      const yearInd = $('#sort-year-indicator');
      if (yearInd) yearInd.textContent = state.sortDir === 'desc' ? '↓' : '↑';
      renderArchiveTable();
    });
  });

  $('#batch-clear-btn')?.addEventListener('click', () => {
    state.selectedIds.clear();
    updateBatchBar();
    renderArchiveTable();
  });

  $('#batch-export-btn')?.addEventListener('click', () => {
    const chosen = PROJECTS.filter((p) => state.selectedIds.has(p.id));
    if (chosen.length === 0) return;
    const blob = new Blob([JSON.stringify(chosen, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `khiemnd-portfolio-selected-${chosen.length}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Đã xuất ${chosen.length} mục ra file JSON`, 'success');
  });

  $('#batch-compare-btn')?.addEventListener('click', () => openCompareModal());

  /* ------------------------------------------------------------------------
     10. OVERLAY FOCUS HELPER
     ------------------------------------------------------------------------ */
  function openOverlay(backdropEl, focusTargetSel) {
    if (!backdropEl) return;
    state.lastFocusedElement = document.activeElement;
    backdropEl.classList.add('open');
    backdropEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const target = focusTargetSel ? $(focusTargetSel, backdropEl) : $('button, input, textarea, [tabindex="0"]', backdropEl);
      target?.focus();
    }, 60);
  }

  function closeOverlay(backdropEl) {
    if (!backdropEl || !backdropEl.classList.contains('open')) return;
    backdropEl.classList.remove('open');
    backdropEl.setAttribute('aria-hidden', 'true');
    const anyOpen = $$('.overlay-backdrop.open').length > 0;
    if (!anyOpen) document.body.style.overflow = '';
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  /* ------------------------------------------------------------------------
     11. CASE STUDY SLIDE-OVER DRAWER & NATIVE DIALOG LIGHTBOX
     ------------------------------------------------------------------------ */
  const drawerBackdrop = $('#project-drawer-backdrop');
  const lightboxDialog = $('#image-lightbox');
  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  function renderLightboxSlide() {
    const item = activeLightboxItems[activeLightboxIndex];
    if (!item || !lightboxDialog) return;
    const img = $('#lightbox-img');
    const tag = $('#lightbox-tag');
    const title = $('#lightbox-title');
    const caption = $('#lightbox-caption');
    const counter = $('#lightbox-counter');
    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (tag) tag.textContent = item.tag || 'UI Screen';
    if (title) title.textContent = item.title || '';
    if (caption) caption.textContent = item.caption || '';
    if (counter) counter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxItems.length}`;
  }

  function openLightbox(items, startIndex = 0) {
    if (!lightboxDialog || !items || items.length === 0) return;
    activeLightboxItems = items;
    activeLightboxIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    renderLightboxSlide();
    if (!lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxDialog?.open || activeLightboxItems.length <= 1) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxItems.length) % activeLightboxItems.length;
    renderLightboxSlide();
  }

  $('#lightbox-prev-btn')?.addEventListener('click', () => stepLightbox(-1));
  $('#lightbox-next-btn')?.addEventListener('click', () => stepLightbox(1));
  lightboxDialog?.addEventListener('close', () => {
    lightboxDialog.returnValue = '';
  });

  // Progressive fallback for light-dismiss (closedby="any") in browsers without native support
  if (lightboxDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightboxDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, lightboxDialog);
    });
    lightboxDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, lightboxDialog)) lightboxDialog.close();
    });
  }

  function renderDrawerContent(project) {
    $('#drawer-category').textContent = project.category;
    $('#drawer-year').textContent = `${project.periodLabel} · ${project.status}`;
    const body = $('#drawer-body');
    const visualBlock = project.image
      ? `<div class="rounded-2xl overflow-hidden border border-white/[0.1] aspect-[16/9] bg-[#06090F]">
           <img src="${project.image}" alt="Hình minh họa cho ${escapeHtml(project.title)}" decoding="async" class="w-full h-full object-cover" />
         </div>`
      : `<div class="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-indigo-950/60 via-[#0B1220] to-cyan-950/40 p-6 flex items-center justify-between gap-3">
           <div>
             <div class="text-[11px] font-mono-tech uppercase tracking-wider text-cyan-300">${escapeHtml(project.client)}</div>
             <div class="font-display font-bold text-lg text-white mt-1">${escapeHtml(project.focusLabel)}</div>
           </div>
           <span class="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/10 font-mono-tech text-xs text-slate-300 shrink-0">${escapeHtml(project.status)}</span>
         </div>`;

    const modulesBlock = project.modules?.length
      ? `<div class="space-y-3">
           <h3 class="text-xs font-mono-tech uppercase tracking-wider text-cyan-300">Kiến trúc hành trình &amp; Phân hệ</h3>
           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
             ${project.modules.map((mod) => `
               <div class="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-1.5">
                 <span class="inline-block px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-mono-tech text-cyan-300">${escapeHtml(mod.phase)}</span>
                 <div class="font-display font-bold text-sm text-white">${escapeHtml(mod.name)}</div>
                 <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(mod.desc)}</p>
               </div>
             `).join('')}
           </div>
         </div>`
      : '';

    const galleryBlock = project.gallery?.length
      ? `<div class="space-y-3" data-drawer-gallery>
           <div class="flex items-center justify-between gap-2">
             <h3 class="text-xs font-mono-tech uppercase tracking-wider text-indigo-300">Màn hình thiết kế thực tế (${project.gallery.length} màn hình)</h3>
             <button type="button" data-gallery-zoom class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-indigo-600/30 border border-white/[0.1] text-[11px] font-medium text-slate-200 hover:text-white transition-colors">
               <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
               <span>Xem toàn màn hình</span>
             </button>
           </div>

           <div class="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#06090F]">
             <button type="button" data-gallery-stage aria-label="Phóng to màn hình thiết kế" class="block w-full text-left group relative focus:outline-none">
               <div class="aspect-[16/10] w-full overflow-hidden bg-[#06090F]">
                 <img data-gallery-main-img src="${project.gallery[0].src}" alt="${escapeHtml(project.gallery[0].title)}" decoding="async" class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]" />
               </div>
               <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#06090F]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono-tech text-slate-200 group-hover:border-indigo-400/50">
                 Nhấn để phóng to ↗
               </span>
             </button>
             <div class="p-4 border-t border-white/[0.07] bg-[#0A101C] space-y-1">
               <div class="flex items-center justify-between gap-2">
                 <div data-gallery-main-title class="font-display font-bold text-sm text-white">${escapeHtml(project.gallery[0].title)}</div>
                 <span data-gallery-main-tag class="px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/25 text-[10px] font-mono-tech text-indigo-200 shrink-0">${escapeHtml(project.gallery[0].tag)}</span>
               </div>
               <p data-gallery-main-caption class="text-xs text-slate-400 leading-relaxed">${escapeHtml(project.gallery[0].caption)}</p>
             </div>
           </div>

           <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Chọn màn hình giao diện">
             ${project.gallery.map((item, idx) => `
               <button type="button" role="tab" aria-selected="${idx === 0}" data-gallery-thumb="${idx}"
                 class="gallery-thumb rounded-xl overflow-hidden border text-left transition-all bg-[#06090F] ${idx === 0 ? 'border-indigo-400 ring-1 ring-indigo-400/40' : 'border-white/[0.09] hover:border-white/25 opacity-75 hover:opacity-100'}">
                 <div class="aspect-[16/10] w-full overflow-hidden bg-[#0A101C]">
                   <img src="${item.src}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
                 </div>
                 <div class="px-2 py-1.5 text-[10px] font-medium text-slate-200 truncate">${escapeHtml(item.title)}</div>
               </button>
             `).join('')}
           </div>
         </div>`
      : '';

    body.innerHTML = `
      <div class="space-y-2">
        <div class="text-xs font-mono-tech text-slate-400">${escapeHtml(project.client)} · ${escapeHtml(project.role)}</div>
        <h2 id="drawer-title" class="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">${escapeHtml(project.title)}</h2>
        <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(project.summary)}</p>
      </div>

      ${visualBlock}

      <div class="grid grid-cols-3 gap-3">
        ${project.highlights.map((m) => `
          <div class="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5">
            <div class="text-[11px] text-slate-400">${escapeHtml(m.label)}</div>
            <div class="font-display font-extrabold text-lg sm:text-xl text-white font-mono-tech mt-1">${escapeHtml(m.value)}</div>
            <div class="text-[10px] text-emerald-300 mt-0.5">${escapeHtml(m.note)}</div>
          </div>
        `).join('')}
      </div>

      ${modulesBlock}

      ${galleryBlock}

      <div class="space-y-4">
        <div class="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
          <h3 class="text-xs font-mono-tech uppercase tracking-wider text-rose-300 mb-2">Bối cảnh &amp; Thách thức</h3>
          <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(project.problem)}</p>
        </div>
        <div class="rounded-2xl bg-indigo-500/[0.06] border border-indigo-500/20 p-5">
          <h3 class="text-xs font-mono-tech uppercase tracking-wider text-indigo-300 mb-2">Hướng tiếp cận thiết kế</h3>
          <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <div>
        <h3 class="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mb-2.5">Phạm vi thực hiện</h3>
        <div class="flex flex-wrap gap-2">
          ${project.deliverables.map((d) => `<span class="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono-tech text-slate-200">${escapeHtml(d)}</span>`).join('')}
        </div>
      </div>
    `;

    // Wire interactive gallery switcher & native lightbox
    if (project.gallery?.length) {
      let currentIdx = 0;
      const galleryRoot = $('[data-drawer-gallery]', body);
      const mainImg = $('[data-gallery-main-img]', galleryRoot);
      const mainTitle = $('[data-gallery-main-title]', galleryRoot);
      const mainTag = $('[data-gallery-main-tag]', galleryRoot);
      const mainCaption = $('[data-gallery-main-caption]', galleryRoot);
      const thumbs = $$('[data-gallery-thumb]', galleryRoot);

      const selectSlide = (idx) => {
        const slide = project.gallery[idx];
        if (!slide) return;
        currentIdx = idx;
        if (mainImg) {
          mainImg.src = slide.src;
          mainImg.alt = slide.title;
        }
        if (mainTitle) mainTitle.textContent = slide.title;
        if (mainTag) mainTag.textContent = slide.tag;
        if (mainCaption) mainCaption.textContent = slide.caption;
        thumbs.forEach((btn, i) => {
          const isActive = i === idx;
          btn.setAttribute('aria-selected', String(isActive));
          btn.classList.toggle('border-indigo-400', isActive);
          btn.classList.toggle('ring-1', isActive);
          btn.classList.toggle('ring-indigo-400/40', isActive);
          btn.classList.toggle('border-white/[0.09]', !isActive);
          btn.classList.toggle('opacity-75', !isActive);
        });
      };

      thumbs.forEach((btn) => {
        btn.addEventListener('click', () => selectSlide(Number(btn.getAttribute('data-gallery-thumb'))));
      });

      const triggerLightbox = () => openLightbox(project.gallery, currentIdx);
      $('[data-gallery-stage]', galleryRoot)?.addEventListener('click', triggerLightbox);
      $('[data-gallery-zoom]', galleryRoot)?.addEventListener('click', triggerLightbox);
    }

    body.scrollTop = 0;
  }

  function openProjectDrawer(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = project.id;
    renderDrawerContent(project);
    history.replaceState(null, '', `#project=${project.id}`);
    openOverlay(drawerBackdrop, '#drawer-close-btn');
  }

  function closeProjectDrawer() {
    state.activeProjectId = null;
    if (window.location.hash.startsWith('#project=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    closeOverlay(drawerBackdrop);
  }

  function stepProject(delta) {
    if (!state.activeProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === state.activeProjectId);
    if (idx === -1) return;
    const next = PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length];
    state.activeProjectId = next.id;
    renderDrawerContent(next);
    history.replaceState(null, '', `#project=${next.id}`);
  }

  $('#drawer-close-btn')?.addEventListener('click', closeProjectDrawer);
  $('#drawer-prev-btn')?.addEventListener('click', () => stepProject(-1));
  $('#drawer-next-btn')?.addEventListener('click', () => stepProject(1));
  drawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) closeProjectDrawer();
  });

  // Bind hero & featured project cards/triggers (click + Enter/Space)
  $$('#overview [data-open-project], #featured [data-open-project]').forEach((card) => {
    const id = card.getAttribute('data-open-project');
    card.addEventListener('click', () => openProjectDrawer(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectDrawer(id);
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. SIDE-BY-SIDE COMPARE MODAL
     ------------------------------------------------------------------------ */
  const compareBackdrop = $('#compare-modal-backdrop');

  function openCompareModal() {
    const chosen = PROJECTS.filter((p) => state.selectedIds.has(p.id)).slice(0, 4);
    if (chosen.length < 2) return;
    const cols = chosen.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : chosen.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    $('#compare-modal-body').innerHTML = `
      <div class="grid ${cols} gap-4">
        ${chosen.map((p) => `
          <div class="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 flex flex-col gap-3">
            <div>
              <span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 font-mono-tech text-[10px]">${escapeHtml(p.category)} · ${escapeHtml(p.periodLabel)}</span>
              <h3 class="font-display font-bold text-base text-white mt-2">${escapeHtml(p.title)}</h3>
              <p class="text-xs text-slate-400">${escapeHtml(p.client)}</p>
            </div>
            <div class="py-2.5 border-y border-white/[0.07] space-y-1.5 text-xs">
              <div class="flex justify-between gap-2"><span class="text-slate-400">Vai trò</span><span class="text-slate-200 text-right">${escapeHtml(p.role)}</span></div>
              <div class="flex justify-between gap-2"><span class="text-slate-400">Trọng tâm</span><span class="font-mono-tech text-cyan-300 text-right">${escapeHtml(p.focusLabel)}</span></div>
              <div class="flex justify-between gap-2"><span class="text-slate-400">Loại</span><span class="font-mono-tech text-slate-200">${escapeHtml(p.status)}</span></div>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed flex-1">${escapeHtml(p.summary)}</p>
            <button type="button" data-compare-open="${p.id}" class="w-full py-2 rounded-xl bg-white/[0.06] hover:bg-indigo-600 text-xs font-semibold text-white transition-colors">
              Mở chi tiết
            </button>
          </div>
        `).join('')}
      </div>
    `;
    $$('[data-compare-open]').forEach((b) => {
      b.addEventListener('click', () => {
        closeOverlay(compareBackdrop);
        openProjectDrawer(b.getAttribute('data-compare-open'));
      });
    });
    openOverlay(compareBackdrop, '#compare-close-btn');
  }

  $('#compare-close-btn')?.addEventListener('click', () => closeOverlay(compareBackdrop));
  compareBackdrop?.addEventListener('click', (e) => {
    if (e.target === compareBackdrop) closeOverlay(compareBackdrop);
  });

  /* ------------------------------------------------------------------------
     13. CONTACT MODAL (Opens mailto: with pre-filled subject & body)
     ------------------------------------------------------------------------ */
  const contactBackdrop = $('#contact-modal-backdrop');
  const contactForm = $('#contact-form');
  const errorSummary = $('#form-error-summary');

  function resetContactValidation() {
    errorSummary?.classList.add('hidden');
    Object.keys(validators).forEach((name) => {
      const input = $(`#contact-${name}`);
      const errEl = $(`#contact-${name}-error`);
      if (input) {
        input.removeAttribute('aria-invalid');
        input.classList.remove('border-rose-500/70');
      }
      if (errEl) {
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
    });
  }

  $$('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeOverlay(drawerBackdrop);
      resetContactValidation();
      openOverlay(contactBackdrop, '#contact-name');
    });
  });

  $('#contact-close-btn')?.addEventListener('click', () => closeOverlay(contactBackdrop));
  $('#contact-cancel-btn')?.addEventListener('click', () => closeOverlay(contactBackdrop));
  contactBackdrop?.addEventListener('click', (e) => {
    if (e.target === contactBackdrop) closeOverlay(contactBackdrop);
  });

  const validators = {
    name: (val) => val.trim().length >= 2 ? '' : 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).',
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Vui lòng nhập địa chỉ email hợp lệ.',
    message: (val) => val.trim().length >= 10 ? '' : 'Vui lòng nhập nội dung tin nhắn (ít nhất 10 ký tự).',
  };

  function validateField(name) {
    const input = $(`#contact-${name}`);
    const errEl = $(`#contact-${name}-error`);
    if (!input || !errEl || !validators[name]) return '';
    const msg = validators[name](input.value);
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('border-rose-500/70');
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      input.classList.remove('border-rose-500/70');
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
    return msg;
  }

  Object.keys(validators).forEach((name) => {
    const input = $(`#contact-${name}`);
    input?.addEventListener('blur', () => {
      if (input.value.trim().length > 0) validateField(name);
    });
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = Object.keys(validators)
      .map((name) => ({ name, msg: validateField(name) }))
      .filter((item) => item.msg);

    if (errors.length > 0) {
      errorSummary.innerHTML = `<div class="font-semibold text-rose-100">Vui lòng kiểm tra lại ${errors.length} thông tin sau:</div>` +
        errors.map((err) => `<div>• <a href="#contact-${err.name}" class="underline hover:text-white">${escapeHtml(err.msg)}</a></div>`).join('');
      errorSummary.classList.remove('hidden');
      errorSummary.focus();
      return;
    }

    errorSummary.classList.add('hidden');
    const name = $('#contact-name').value.trim();
    const email = $('#contact-email').value.trim();
    const scope = $('#contact-scope').value;
    const message = $('#contact-message').value.trim();

    const subject = `[Portfolio khiemnd-uiux.cv] ${scope} — ${name}`;
    const body = `Xin chào Khiêm,\n\nMình là: ${name} (${email})\nChủ đề: ${scope}\n\n${message}\n`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    contactForm.reset();
    resetContactValidation();
    closeOverlay(contactBackdrop);
    showToast(`Đã chuẩn bị email gửi tới ${CONTACT_EMAIL}`, 'success');
  });

  /* ------------------------------------------------------------------------
     14. COMMAND PALETTE (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const paletteBackdrop = $('#palette-backdrop');
  const paletteInput = $('#palette-input');
  const paletteResults = $('#palette-results');

  function getPaletteCommands() {
    const navItems = [
      { group: 'Điều hướng', title: 'Tổng quan (Hero & Lĩnh vực)', hint: '1', action: () => { location.hash = '#overview'; } },
      { group: 'Điều hướng', title: 'Dự án tiêu biểu (Hành trình LC & eFAST)', hint: '2', action: () => { location.hash = '#featured'; } },
      { group: 'Điều hướng', title: 'Danh mục dự án & nghiên cứu', hint: '3', action: () => { location.hash = '#archive'; } },
      { group: 'Điều hướng', title: 'Quy trình & Trọng tâm', hint: '4', action: () => { location.hash = '#process'; } },
      { group: 'Điều hướng', title: 'Về tôi & Liên hệ', hint: '5', action: () => { location.hash = '#about'; } },
    ];
    const quickActions = [
      { group: 'Thao tác nhanh', title: 'Soạn email liên hệ tới Khiêm', hint: '↵', action: () => openOverlay(contactBackdrop, '#contact-name') },
      { group: 'Thao tác nhanh', title: `Sao chép email (${CONTACT_EMAIL})`, hint: 'C', action: copyEmail },
      { group: 'Thao tác nhanh', title: 'Mở hồ sơ LinkedIn', hint: '↗', action: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer') },
      { group: 'Thao tác nhanh', title: 'Thu gọn / Mở rộng thanh sidebar', hint: '[', action: () => setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed')) },
    ];
    const projectItems = PROJECTS.map((p) => ({
      group: 'Dự án & Nghiên cứu',
      title: `${p.title} — ${p.client}`,
      hint: p.category,
      action: () => openProjectDrawer(p.id),
    }));
    return [...quickActions, ...navItems, ...projectItems];
  }

  let currentPaletteItems = [];

  function renderPalette() {
    const q = (paletteInput?.value || '').trim().toLowerCase();
    const all = getPaletteCommands();
    currentPaletteItems = q
      ? all.filter((item) => item.title.toLowerCase().includes(q) || item.group.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q))
      : all;

    if (state.paletteIndex >= currentPaletteItems.length) state.paletteIndex = 0;

    if (currentPaletteItems.length === 0) {
      paletteResults.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Không tìm thấy lệnh hoặc dự án phù hợp.</div>`;
      return;
    }

    let lastGroup = '';
    paletteResults.innerHTML = currentPaletteItems.map((item, idx) => {
      const header = item.group !== lastGroup
        ? `<div class="px-2.5 pt-2.5 pb-1 text-[10px] font-mono-tech uppercase tracking-wider text-slate-500">${escapeHtml(item.group)}</div>`
        : '';
      lastGroup = item.group;
      const active = idx === state.paletteIndex;
      return `${header}
        <button type="button" role="option" aria-selected="${active}" data-palette-idx="${idx}"
          class="w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left text-[13px] transition-colors ${active ? 'bg-indigo-600/25 text-white border border-indigo-500/40' : 'text-slate-300 border border-transparent hover:bg-white/[0.05]'}">
          <span class="truncate">${escapeHtml(item.title)}</span>
          <span class="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-300 shrink-0">${escapeHtml(item.hint)}</span>
        </button>`;
    }).join('');

    $$('[data-palette-idx]', paletteResults).forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-palette-idx'));
        runPaletteItem(idx);
      });
    });
  }

  function runPaletteItem(idx) {
    const item = currentPaletteItems[idx];
    if (!item) return;
    closeOverlay(paletteBackdrop);
    item.action();
  }

  function openPalette() {
    state.paletteIndex = 0;
    if (paletteInput) paletteInput.value = '';
    renderPalette();
    openOverlay(paletteBackdrop, '#palette-input');
  }

  $$('[data-open-palette]').forEach((btn) => btn.addEventListener('click', openPalette));
  paletteBackdrop?.addEventListener('click', (e) => {
    if (e.target === paletteBackdrop) closeOverlay(paletteBackdrop);
  });

  paletteInput?.addEventListener('input', () => {
    state.paletteIndex = 0;
    renderPalette();
  });

  paletteInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.paletteIndex = (state.paletteIndex + 1) % Math.max(currentPaletteItems.length, 1);
      renderPalette();
      $(`[data-palette-idx="${state.paletteIndex}"]`, paletteResults)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.paletteIndex = (state.paletteIndex - 1 + Math.max(currentPaletteItems.length, 1)) % Math.max(currentPaletteItems.length, 1);
      renderPalette();
      $(`[data-palette-idx="${state.paletteIndex}"]`, paletteResults)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      runPaletteItem(state.paletteIndex);
    }
  });

  /* ------------------------------------------------------------------------
     15. GLOBAL KEYBOARD SHORTCUTS
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    // Let the native <dialog> lightbox own keyboard navigation while open
    if (lightboxDialog?.open) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      }
      return;
    }

    const tag = (e.target?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

    // Trap Tab focus inside the topmost open dialog/drawer
    if (e.key === 'Tab') {
      const openOverlays = $$('.overlay-backdrop.open');
      if (openOverlays.length > 0) {
        const topOverlay = openOverlays[openOverlays.length - 1];
        const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', topOverlay)
          .filter((el) => el.offsetParent !== null);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
    }

    // ⌘K / Ctrl+K toggles command palette from anywhere
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteBackdrop.classList.contains('open')) closeOverlay(paletteBackdrop);
      else openPalette();
      return;
    }

    // Escape closes top-most overlay
    if (e.key === 'Escape') {
      if (paletteBackdrop.classList.contains('open')) return closeOverlay(paletteBackdrop);
      if (contactBackdrop.classList.contains('open')) return closeOverlay(contactBackdrop);
      if (compareBackdrop.classList.contains('open')) return closeOverlay(compareBackdrop);
      if (drawerBackdrop.classList.contains('open')) return closeProjectDrawer();
      closeMobileSidebar();
      return;
    }

    // Prev / Next item when drawer open
    if (drawerBackdrop.classList.contains('open') && !isTyping) {
      if (e.key === 'ArrowLeft') return stepProject(-1);
      if (e.key === 'ArrowRight') return stepProject(1);
    }

    if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === '/') {
      e.preventDefault();
      const input = $('#archive-search');
      if (input) {
        input.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        setTimeout(() => input.focus(), 180);
      }
      return;
    }

    if (e.key === '[' && window.innerWidth >= 1024) {
      setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed'));
      return;
    }

    if (e.key.toLowerCase() === 'c') {
      copyEmail();
      return;
    }

    const navKeys = { '1': '#overview', '2': '#featured', '3': '#archive', '4': '#process', '5': '#about' };
    if (navKeys[e.key]) {
      window.location.hash = navKeys[e.key];
    }
  });

  /* ------------------------------------------------------------------------
     16. INITIALIZE & DEEP LINK CHECK
     ------------------------------------------------------------------------ */
  renderFilterChips();
  renderArchiveTable();

  if (window.location.hash.startsWith('#project=')) {
    const id = window.location.hash.replace('#project=', '').trim();
    if (PROJECTS.some((p) => p.id === id)) {
      setTimeout(() => openProjectDrawer(id), 120);
    }
  }
})();
