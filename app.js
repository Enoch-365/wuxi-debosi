(function () {
  'use strict';

  // ==================== BILINGUAL DICTIONARY (EN default / ZH review) ====================
  const ZH = {
    strip_loc: '源头精密制造工厂 · 中国江苏无锡',
    strip_export: '中国海关备案自营进出口 · 支持按客户图纸定制加工',
    strip_est: '2016 年成立 · 江苏省科技型中小企业',
    brand_sub: '无锡精密机电制造',
    nav_products: '真实产品',
    nav_facility: '无锡工厂实拍',
    nav_cap: '加工范围',
    nav_qa: '出口与质检',
    nav_ind: '下游应用',
    nav_rfq: '传图纸询价 (RFQ)',
    hero_badge: '2016 年成立 · 江苏省科技型中小企业 · 海关备案自营出口',
    hero_title: '无锡源头工厂：精密活塞杆、轴类与非标机械零部件定制制造',
    hero_lead: '无锡市德博斯科技有限公司专注电镀活塞杆、不锈钢石油钻井管、精密法兰盖板、重载轴承座、长套加工及各类按图定制 CNC 机械零部件，自有无锡生产车间与自营进出口资质。',
    hero_cta1: '提交工程图纸获取报价',
    hero_cta2: '浏览六大实拍产品线',
    kpi_1: '江苏无锡实体工厂',
    kpi_2_v: '自营出口',
    kpi_2: '海关信用平台备案',
    kpi_3_v: '厂内全流程',
    kpi_3: '车削 · 深孔 · 磨削',
    kpi_4_v: '来图定制',
    kpi_4: '支持 2D / 3D 图纸',
    hc_1: '核心工艺',
    hc_1_v: 'CNC · 深孔 · 精磨',
    hc_2: '加工材质',
    hc_2_v: '不锈钢 · 合金钢 · 碳钢',
    hc_3: '精准报价',
    hc_3_v: '按工程图纸核算',
    tr_1_t: '源头实体工厂直连',
    tr_1_d: '直接对接无锡生产工厂，减少中间环节，技术沟通更直接。',
    tr_2_t: '严格按图评估加工',
    tr_2_d: '具体公差、表面处理与材质要求均依据客户图纸核实确认。',
    tr_3_t: '厂内自有核心设备',
    tr_3_d: '配备 CNC 数控车床、深孔钻/珩磨、长轴卧式车床与精密磨削工段。',
    tr_4_t: '正规自营进出口资质',
    tr_4_d: '已在中国海关企业信用信息平台备案，具备外贸出口基础。',
    prod_kicker: '无锡德博斯 100% 真实产品实拍 · 共 12 款核心件',
    prod_title: '核心实拍产品线（点击右下角缩略图可切换同类真图）',
    f_all: '全部产品 (6)',
    f_act: '活塞杆与活塞套',
    f_fluid: '油气管与法兰',
    f_bear: '轴承座与滑块',
    f_cnc: 'CNC 轴类与长套',
    p1_tag: '核心件 · 活塞杆与活塞套',
    p1_title: '电镀活塞杆、阶梯活塞杆与精密活塞套',
    p1_desc: '加工硬铬电镀活塞杆、阶梯执行杆及带槽/带螺纹精密活塞套，适用于电动缸及液压缸核心配套部件。',
    p1_b1: '• 硬铬电镀与精密磨削活塞杆表面',
    p1_b2: '• 配套加工阶梯杆、活塞套等缸体组件',
    p1_b3: '• 尺寸与公差严格依据客户工程图纸确认',
    p4_tag: '油气机械 · 不锈钢钻井管',
    p4_title: '不锈钢石油钻井管',
    p4_desc: '高精度外锥车削、深孔内孔加工及端部螺纹加工的不锈钢石油钻井管及石油机械管类零件。',
    p4_b1: '• 不锈钢及合金钢管类精密机械加工',
    p4_b2: '• 支持外锥车削、深孔加工及精密螺纹',
    p4_b3: '• 具体钢号与随货材质文件按订单确认',
    p3_tag: '多孔法兰盖板与固定座',
    p3_title: '精密法兰盖板精加工件与固定座环',
    p3_desc: '多孔位 CNC 钻攻法兰盖板、泵头端盖类机械件与精密车削固定座环，用于工业泵组及重型机械装配。',
    p3_b1: '• 多孔位 CNC 钻孔、攻丝与阶梯孔精镗',
    p3_b2: '• 端面平整度与同轴度按图纸要求控制',
    p3_b3: '• 适用于泵头端盖、法兰连接与定位环件',
    p2_tag: '重载轴承座与轴承滑块',
    p2_title: '重载轴承座与精密轴承块',
    p2_desc: '按图定制焊接精镗型重载轴承座与带安装槽的精密铣削轴承块，稳固支撑各类工业设备传动轴。',
    p2_b1: '• 重载焊接拱形轴承座及精密内孔镗削',
    p2_b2: '• 带长圆安装槽与沟槽的精密铣削轴承块',
    p2_b3: '• 不锈钢或结构钢材质按客户图纸定制',
    p5_tag: '自动车床轴类与锁紧块',
    p5_title: '自动车床精密轴类件与多孔锁紧块',
    p5_desc: '按 2D/3D 图纸精密加工阶梯轴、带扁位/键槽轴类件及多排孔铣削锁紧块，满足自动化与通用机械配套。',
    p5_b1: '• 阶梯轴、主轴及自动车床精密轴类零件',
    p5_b2: '• 精密铣削锁紧块、多孔支架与结构块件',
    p5_b3: '• 支持 .STEP / .STP / .IGES / .DXF / .PDF 图纸',
    p6_tag: '长套加工 · 化纤卷绕头配件',
    p6_title: '纺织机器配长套件与化纤卷绕头配件',
    p6_desc: '依托厂内长床身车削与深孔加工设备，生产纺织机械超长精密套筒及化纤卷绕头锥形精密配件。',
    p6_b1: '• 纺织机械用超长精密管套零部件',
    p6_b2: '• 化纤卷绕头精密锥套与装配部件',
    p6_b3: '• 厂内完成长轴车削、深孔加工与精磨',
    btn_quote: '按图咨询报价',
    btn_details: '独立详情页 →',
    btn_upload_small: '上传图纸询价',
    fac_kicker: '100% 无锡德博斯真实车间环境实拍',
    fac_title: '走进我们的无锡精密制造车间',
    fac_cta: '联系工厂团队',
    fac1_t: 'CNC 数控车床与批量加工产线',
    fac1_d: '成排数控车床与加工中心集群，原料管材与棒材分区整齐备料。',
    fac2_t: '深孔钻削与珩磨工段',
    fac2_d: '长床身深孔加工及珩磨设备，用于缸筒、纺织长套与石油钻井管加工。',
    fac3_t: '重型卧式车床与长轴加工区',
    fac3_d: '重型卧式长床身车床专区，加工长活塞杆、卷绕头主轴及厚壁管件。',
    fac4_t: '精密磨削与成品托盘待发区',
    fac4_d: '磨削完工的杆件与长轴整齐码放托盘，等待检验与发货安排。',
    cap_kicker: '厂内加工工艺范围',
    cap_title: '核心加工工艺与工程范围',
    cap_proc_t: '主要机加工工艺',
    ct_proc: '加工工艺',
    ct_use: '典型成品零部件',
    ct_tol: '精度与规格',
    cp1_n: 'CNC 数控车削与自动车床',
    cp1_p: '阶梯轴、活塞杆、螺纹套筒、固定座环',
    cp2_n: 'CNC 铣削与多孔钻攻',
    cp2_p: '多孔法兰盖板、锁紧块、带槽轴承块',
    cp3_n: '深孔钻镗与珩磨',
    cp3_p: '缸筒管件、纺织机长套、不锈钢石油钻井管',
    cp4_n: '精密磨削与表面电镀配套',
    cp4_p: '电镀活塞杆、精密配合轴颈与耐磨表面',
    cp_print: '按客户图纸评估确认',
    cap_note: '* 具体可达公差、最大加工长度/直径、热处理/表面处理工艺与交货期，均以收到工程图纸后的实际技术评估为准。',
    cap_mat_t: '常见加工材质与图纸格式',
    mg_1: '常见金属材质类别（具体牌号按询盘核实）',
    m_ss: '不锈钢系列',
    m_as: '合金钢系列',
    m_cs: '碳钢 / 结构钢',
    m_cu: '有色金属（按需确认）',
    mg_2: '常见配套后处理（按图纸协商）',
    f_hc: '硬铬电镀',
    f_gr: '外圆 / 内圆磨削',
    f_ht: '热处理工艺',
    f_th: '精密螺纹加工',
    mg_3: '支持接收的工程图纸格式',
    qa_kicker: '务实透明的工厂合作流程',
    qa_title: '实事求是的制造与出口配合',
    qa1_t: '正规海关备案自营出口',
    qa1_d: '2016 年成立于江苏无锡，入选江苏省科技型中小企业，并在中国海关企业信用信息平台完成自营进出口备案。',
    qa2_t: '先看图纸、后给准确承诺',
    qa2_d: '每一份询价均由工厂技术人员先审图，核实具体材质牌号、公差可行性与真实交期后再正式报价，不虚标参数。',
    qa3_t: '核心工序厂内可控',
    qa3_d: 'CNC 车削、深孔加工、长轴车床与磨削均在自有车间完成，方便打样沟通与出货前尺寸核对。',
    qa4_t: '务实出口包装与贸易条款',
    qa4_d: '支持出口防锈保护包装，具体贸易方式（如 EXW 无锡 / FOB 上海等）及所需质检单据均按订单提前明确约定。',
    ind_kicker: '下游应用领域',
    ind_title: '产品服务的主要工业场景',
    ind1_t: '石油天然气与石化设备',
    ind1_d: '不锈钢石油钻井管、多孔法兰盖板及石化泵阀精密机械零部件。',
    ind2_t: '自动化与缸体执行设备',
    ind2_d: '电镀活塞杆、阶梯执行杆、活塞套与各类 CNC 精密传动轴。',
    ind3_t: '纺织、化纤与输送机械',
    ind3_d: '纺织机长套件、化纤卷绕头配件、重载轴承座与精密轴承块。',
    ind4_t: '工程机械与环保水处理',
    ind4_d: '泵头端盖零件、固定座环、锁紧块及各类非标机械定制备件。',
    rfq_kicker: '源头工厂在线询价 (RFQ)',
    rfq_title: '提交工程图纸，获取务实的工厂技术评估与报价',
    rfq_desc: '请附上您的 2D 或 3D 工程图纸，并说明所需材质牌号、预计数量与检验要求。无锡团队将直接审核工艺可行性并反馈清晰的分项报价。',
    rs1_t: '提交图纸与具体技术要求',
    rs1_d: '注明具体材质牌号、关键公差、采购数量及希望配合的检验文件。',
    rs2_t: '工艺可行性审核与工厂报价',
    rs2_d: '由工厂直接确认能否加工、单价、起订量及真实合理的交货周期。',
    rs3_t: '样品核对与批量交付',
    rs3_d: '先确认样品尺寸与质量标准，双方认可后再安排大货生产与出口发货。',
    cb_loc: '中国江苏省无锡市 · 成立于 2016 年',
    cb_exp: '中国海关备案自营出口企业 · 江苏省科技型中小企业',
    fl_name: '您的姓名 *',
    fl_comp: '公司名称 *',
    fl_email: '工作邮箱 *',
    fl_region: '意向贸易方式',
    fl_prod: '询价产品类别',
    fl_qty: '预计采购规模',
    fl_file: '上传工程图纸（可选：.STEP / .STP / .IGES / .DXF / .PDF）',
    dz_click: '点击选择图纸文件，或直接拖拽到此处',
    fl_docs: '希望沟通确认的随货文件（可选）',
    doc_mtc: '原材料材质证明',
    doc_qc: '出厂尺寸检验单',
    doc_nda: '看图前签署保密协议 (NDA)',
    fl_notes: '具体材质牌号、关键公差与交货港口备注',
    btn_submit_rfq: '生成并提交工程询价摘要',
    ft_desc: '无锡市德博斯科技有限公司 · 2016 年成立 · 海关备案自营出口 · 精密活塞杆、石油钻井管、法兰盖板、轴承座与 CNC 定制加工。',
    ft_proto: '页面所有具体公差、材质牌号及贸易条款均以客户图纸审核确认结果为准。'
  };

  // Save original English strings
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    EN[el.getAttribute('data-i18n')] = el.textContent;
  });

  const LANG_KEY = 'debosi_lang';
  const PAGE_TITLES = {
    en: 'Wuxi Debosi Technology | Precision Mechanical Components & Custom CNC Manufacturing',
    zh: '无锡德博斯科技 | 精密活塞杆、石油钻井管与 CNC 定制制造源头工厂'
  };

  function getSavedLanguage() {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'zh' || param === 'en') {
        localStorage.setItem(LANG_KEY, param);
        return param;
      }
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === 'zh' || stored === 'en') return stored;
    } catch (_) {}
    return 'en';
  }

  let currentLang = 'en';
  const langBtn = document.getElementById('lang-toggle');

  function applyLanguage(lang, persist) {
    currentLang = (lang === 'zh') ? 'zh' : 'en';
    if (persist) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
    }
    const dict = currentLang === 'zh' ? ZH : EN;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.title = PAGE_TITLES[currentLang];
    langBtn.textContent = currentLang === 'zh' ? '🌐 Switch to English' : '🌐 中文对照';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  }

  langBtn.onclick = () => applyLanguage(currentLang === 'en' ? 'zh' : 'en', true);

  // Apply persisted language immediately on load & on browser back/forward (bfcache)
  applyLanguage(getSavedLanguage(), false);
  window.addEventListener('pageshow', () => applyLanguage(getSavedLanguage(), false));

  // ==================== MOBILE HAMBURGER MENU ====================
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.onclick = () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.textContent = open ? '✕' : '☰';
      mobileBtn.setAttribute('aria-expanded', String(open));
    };
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.onclick = () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.textContent = '☰';
        mobileBtn.setAttribute('aria-expanded', 'false');
      };
    });
  }

  // ==================== PRODUCT THUMBNAIL SWITCHER ====================
  document.querySelectorAll('.product-card').forEach(card => {
    const mainImg = card.querySelector('.main-prod-img');
    const thumbs = card.querySelectorAll('.thumb-btn');
    thumbs.forEach(tb => {
      tb.onclick = () => {
        const nextSrc = tb.getAttribute('data-src');
        if (mainImg && nextSrc) mainImg.src = nextSrc;
        thumbs.forEach(x => x.classList.toggle('active', x === tb));
      };
    });
  });

  // ==================== PRODUCT FILTERING ====================
  const filterBtns = document.querySelectorAll('.pill[data-filter]');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  filterBtns.forEach(btn => {
    btn.onclick = () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      productCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
      });
    };
  });

  // ==================== QUICK QUOTE LINKS ====================
  const productSelect = document.getElementById('rfq-product');
  document.querySelectorAll('[data-rfq-product]').forEach(btn => {
    btn.onclick = () => {
      const prod = btn.getAttribute('data-rfq-product');
      if (productSelect) productSelect.value = prod;
      document.getElementById('rfq').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('rfq-name').focus(), 450);
    };
  });

  // ==================== FILE DROPZONE & RFQ FORM ====================
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('rfq-file');
  const fileLabel = document.getElementById('dz-file-label');
  let attachedFileName = 'None attached';

  function handleFile(file) {
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    attachedFileName = `${file.name} (${kb} KB)`;
    fileLabel.textContent = `✓ Attached: ${attachedFileName}`;
    fileLabel.style.color = '#15803d';
  }

  dropZone.onclick = () => fileInput.click();
  fileInput.onchange = () => handleFile(fileInput.files[0]);

  dropZone.ondragover = (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  };
  dropZone.ondragleave = () => dropZone.classList.remove('dragover');
  dropZone.ondrop = (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const rfqForm = document.getElementById('rfq-form');
  const rfqResult = document.getElementById('rfq-result');

  rfqForm.onsubmit = (e) => {
    e.preventDefault();
    const refId = 'DB-RFQ-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    const name = document.getElementById('rfq-name').value.trim();
    const company = document.getElementById('rfq-company').value.trim();
    const email = document.getElementById('rfq-email').value.trim();
    const region = document.getElementById('rfq-region').value;
    const product = document.getElementById('rfq-product').value;
    const qty = document.getElementById('rfq-qty').value;
    const notes = document.getElementById('rfq-notes').value.trim() || '—';
    const docs = Array.from(document.querySelectorAll('input[name="req_doc"]:checked')).map(c => c.value);

    const summary = [
      `Reference ID : ${refId}`,
      `Contact      : ${name} (${company})`,
      `Work Email   : ${email}`,
      `Product Line : ${product}`,
      `Quantity     : ${qty}`,
      `Trade Terms  : ${region}`,
      `CAD File     : ${attachedFileName}`,
      `Docs Requested: ${docs.length ? docs.join(', ') : 'Standard'}`,
      `Notes        : ${notes}`
    ].join('\n');

    rfqForm.classList.add('hidden');
    rfqResult.classList.remove('hidden');
    rfqResult.innerHTML = `
      <h3>✓ ${currentLang === 'zh' ? '询价摘要已生成（编号 ' + refId + '）' : 'RFQ Summary Generated — ' + refId}</h3>
      <p>${currentLang === 'zh'
        ? '接入厂里真实外贸邮箱后，客户提交的询价单将直接发送到指定邮箱。'
        : 'Thank you. Copy this inquiry summary or send it directly with your drawing once live email routing is connected.'}</p>
      <pre class="rfq-summary-pre mono">${summary}</pre>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn btn-dark btn-sm" id="btn-copy-rfq">${currentLang === 'zh' ? '复制询价摘要' : 'Copy RFQ Summary'}</button>
        <button type="button" class="btn btn-ghost-dark btn-sm" id="btn-reset-rfq">${currentLang === 'zh' ? '返回继续填写' : 'Submit Another RFQ'}</button>
      </div>
    `;

    document.getElementById('btn-copy-rfq').onclick = () => {
      navigator.clipboard.writeText(summary).catch(() => {});
      document.getElementById('btn-copy-rfq').textContent = currentLang === 'zh' ? '✓ 已复制' : '✓ Copied';
    };
    document.getElementById('btn-reset-rfq').onclick = () => {
      rfqForm.reset();
      attachedFileName = 'None attached';
      fileLabel.textContent = 'Supported: .STEP · .STP · .IGES · .DXF · .PDF';
      fileLabel.style.color = '';
      rfqResult.classList.add('hidden');
      rfqForm.classList.remove('hidden');
    };
  };
})();
