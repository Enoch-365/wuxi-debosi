(function () {
  'use strict';

  // ==================== BILINGUAL DICTIONARY (EN default / ZH factory review) ====================
  const ZH = {
    strip_loc: '源头精密制造工厂 · 中国江苏无锡',
    strip_export: '海关备案自营进出口 · 支持 EXW / FOB / CIF / 英国及欧盟 DDP 门到门',
    brand_sub: '无锡精密机电制造',
    nav_products: '真实产品',
    nav_facility: '无锡工厂实拍',
    nav_specs: '电动缸参数',
    nav_cap: '加工能力',
    nav_qa: '质检与出口',
    nav_rfq: '传图纸询价 (RFQ)',
    hero_badge: '成立于 2016 · 江苏省科技型中小企业 · 自营进出口资质',
    hero_title: '面向英国及欧洲工业的精密电动缸与 CNC 定制零部件源头工厂',
    hero_lead: '专注伺服电动缸、316L 耐腐蚀不锈钢轴承座、高压泵头大型机械件、高精度石油管件与微米级 CNC 定制加工——江苏无锡源头直供，附全套英文质检与材质报告，直达英国及欧洲客户厂区。',
    hero_cta1: '上传 CAD 图纸 · 24 小时精准报价',
    hero_cta2: '浏览六大实拍产品线',
    kpi_tol: '精密加工公差',
    kpi_mtc: '材质溯源报告',
    kpi_lead: '快速打样交期',
    kpi_moq: '灵活起订批量',
    hc_1: '表面粗糙度',
    hc_2: '常备材质',
    hc_3: '英欧交付',
    tr_1_t: '源头工厂直供价',
    tr_1_d: '跳过中间贸易商加价，直接对接工程技术团队。',
    tr_2_t: '每批随货附完整质检单',
    tr_2_d: '随货提供英文尺寸检验报告及钢厂原始材质证明。',
    tr_3_t: '支持 1~5 件小批量打样',
    tr_3_d: '先出首件样品验证精度，满意后再进入批量生产。',
    tr_4_t: '出口级防锈包装与清关',
    tr_4_d: 'VCI 气相防锈真空包装、免熏蒸木箱，支持 DDP/CIF。',
    prod_kicker: '无锡德博斯 100% 真实产品实拍 · 共 12 款核心件',
    prod_title: '核心实拍产品线（点击右下角缩略图可切换同类真图）',
    f_all: '全部产品 (6)',
    f_act: '活塞杆与缸体',
    f_fluid: '油气管与法兰',
    f_bear: '轴承座与滑块',
    f_cnc: 'CNC 轴类与长套',
    p1_tag: '拳头核心 · 活塞杆与活塞套',
    p1_title: '电镀活塞杆、阶梯活塞杆与精密活塞套',
    p1_desc: '厂内自主加工硬铬电镀活塞杆、高精度阶梯执行杆与深孔活塞套，专为伺服电动缸与重型液压缸提供核心高精度运动副。',
    p2_tag: '重型焊接 / CNC 精镗',
    p2_title: '重载轴承座与精密轴承滑块',
    p2_desc: '按图定制重型不锈钢/结构钢轴承座与多槽精密轴承块，广泛应用于海工、水处理、重型传送带与工程机械设备。',
    p3_tag: '多孔法兰盖板与固定座',
    p3_title: '精密法兰盖板精加工件与固定座环',
    p3_desc: '多孔位高精度 CNC 钻攻法兰盖板、泵头端盖与精密车削固定座环，密封端面光洁平整，满足高压工业泵组严苛要求。',
    p4_tag: '油气级不锈钢钻井管',
    p4_title: '不锈钢石油钻井管（深孔精磨）',
    p4_desc: '高精度锥度车削、深孔珩磨与特种螺纹加工的不锈钢石油钻井管，支持炉批号溯源并附 EN 10204 3.1 材质证明。',
    p5_tag: '自动车床轴类与锁紧块',
    p5_title: '自动车床精密轴类件与多孔锁紧块',
    p5_desc: '大/小批量数控车削阶梯轴、带键槽传动轴与多排孔精密铣削锁紧块，直接按客户 2D/3D 图纸精准交付。',
    p6_tag: '长套加工 · 化纤高速主轴',
    p6_title: '纺织机器配长套件与化纤卷绕头配件',
    p6_desc: '超长深孔精磨套筒与高转速化纤卷绕头精密主轴件，严控跳动与动平衡，服务高端纺机与化纤自动化设备厂。',
    btn_tour: '看工厂实拍',
    fac_kicker: '100% 无锡德博斯真实车间环境实拍',
    fac_title: '走进我们的无锡精密制造车间',
    fac_cta: '预约视频云看厂',
    fac1_t: 'CNC 数控车床与批量加工产线',
    fac1_d: '成排数控车床与加工中心集群，原料管材与棒材分区整齐备料，交付稳定可控。',
    fac2_t: '专业深孔钻削与珩磨工段',
    fac2_d: '重型长床身深孔加工及珩磨设备，专攻电动缸筒、纺织长套与高精度石油钻井管。',
    fac3_t: '重型卧式车床与长轴加工区',
    fac3_d: '重型长床身车床专区，胜任超长活塞杆、卷绕头主轴及厚壁管件的高精度加工。',
    fac4_t: '精密磨削与成品规范托盘待发区',
    fac4_d: '精磨完工的活塞杆与长轴整齐码放托盘，等待全检与出口防锈木箱打包发货。',
    ec_core_t: '自主精磨活塞杆与深孔缸筒核心能力',
    ec_core_d: '厂内掌握硬铬电镀活塞杆精磨与深孔缸套加工能力，为伺服电动缸与自动化压装设备提供零泄漏、长寿命核心保障。',
    ft_proto: '英文官网 v2.0 · 已全面换上德博斯官方烫金 Logo、5 张无锡车间实拍与 12 款真实产品照片（上线前替换真实外贸邮箱即可对外发布）。',
    btn_quote: '获取英文报价',
    btn_cad: '3D 图纸 (.STEP)',
    btn_cap: '查看公差能力',
    btn_docs: '查看质检文件',
    btn_upload_small: '上传图纸获取 CNC 报价',
    ec_kicker: '工程选型参数表 · DB-EC 系列',
    ec_title: '伺服电动缸技术规格总览',
    ec_dl: '下载英文选型册与 3D 模型',
    th_series: '系列型号',
    th_thrust: '最大推力',
    th_stroke: '行程范围',
    th_speed: '最高速度',
    th_rep: '重复定位精度',
    th_screw: '传动结构',
    th_ip: '防护等级',
    ec_note: '* 支持按客户要求定制耳轴/法兰安装接口、316L 海工防腐蚀推杆，以及西门子 / SEW / 博世 / 安川 / 松下等品牌伺服电机转接板。',
    ec_core_t: '核心精密磨制滚珠丝杠传动',
    ec_core_d: '厂内精密磨削活塞杆、高强度缸筒深孔加工配合低摩擦循环滚珠丝杠，为自动化压装、夹紧与测试台提供零漏油精准驱动。',
    cap_kicker: '厂内精密制造实力',
    cap_title: '加工工艺、公差能力与工程材质库',
    cap_proc_t: '精密加工能力矩阵',
    ct_proc: '加工工艺',
    ct_tol: '可达公差',
    ct_finish: '表面粗糙度',
    ct_use: '典型成品件',
    cap_mat_t: '常用认证工程材质',
    mg_ss: '不锈钢与耐腐蚀合金',
    mg_alloy: '合金钢与结构钢',
    mg_nonf: '有色金属与特种合金',
    mg_surf: '热处理与表面处理',
    qa_kicker: '让欧洲买家放心的质量体系',
    qa_title: '对标英国与欧盟工业供应商审核标准',
    qa1_t: 'EN 10204 3.1 材质全程溯源',
    qa1_d: '原材料采购自正规钢厂并附化学成分与力学性能报告，加工全程保留炉批号追踪，可按要求激光打标至成品。',
    qa2_t: '关键尺寸 100% 检测与英文报告',
    qa2_d: '每批出货检测同轴度、螺纹规、孔径公差与粗糙度，随货附英文版首件检验/出厂实测报告。',
    qa3_t: '出口海运级防锈真空包装',
    qa3_d: '精密表面防锈油防护 + VCI 气相防锈真空密封 + ISPM-15 出口免熏蒸木箱，远洋发往英国/欧洲不锈不损。',
    qa4_t: '自营海关出口与灵活贸易条款',
    qa4_d: '中国海关正式备案自营出口商，灵活支持 EXW 无锡、FOB 上海、CIF 英国/欧洲港口及 DDP 送货上门。',
    ind_kicker: '成熟下游应用场景',
    ind_title: '重点服务的英国与欧洲下游行业',
    ind1_t: '石油天然气与北海海上风电',
    ind1_d: '高精度油气管件、高压泵头、阀套与耐海水腐蚀 316L 轴承座，精准匹配苏格兰阿伯丁等油气与海工运维需求。',
    ind2_t: '工业自动化与机器人产线',
    ind2_d: '伺服电动缸、精密压装模组、线性执行部件与非标 CNC 机械臂配套零件。',
    ind3_t: '食品饮料与威士忌酒厂灌装线',
    ind3_d: '耐高压水洗 304/316L 不锈钢轴承座、洁净输送轴与无油环保电动推杆。',
    ind4_t: '重型工程机械与环保水处理',
    ind4_d: '大型精密加工泵壳、重载执行缸筒及污水处理厂耐腐蚀传动备件。',
    rfq_kicker: '在线工程询价系统 (RFQ)',
    rfq_title: '上传工程图纸，24 小时内获取英文明细报价',
    rfq_desc: '直接上传 3D 模型（.STEP / .IGES）或 2D 图纸（.PDF / .DXF）。无锡工程团队将在 24 小时内反馈加工可行性（DFM）、材质报告与发往英国/欧盟的门到门报价。',
    rs1_t: '上传图纸与技术要求',
    rs1_d: '看图前可先签署保密协议（NDA），保障客户知识产权。',
    rs2_t: '24 小时出具 DFM 与明细报价',
    rs2_d: '支持英镑 (£)、欧元 (€) 或美元 ($) 分项清晰报价。',
    rs3_t: '快速打样并附全套质检单',
    rs3_d: '先寄出首件样品与英文检测数据表，客户确认无误后再做大货。',
    fl_name: '您的姓名 *',
    fl_comp: '公司名称 *',
    fl_email: '工作邮箱 *',
    fl_region: '交货目的地 / 贸易条款',
    fl_prod: '询价产品类别',
    fl_qty: '预计采购数量',
    fl_file: '上传工程图纸（可选：.STEP / .STP / .IGES / .DXF / .PDF）',
    dz_click: '点击选择图纸文件，或直接拖拽到此处',
    fl_docs: '所需随货质检文件',
    fl_notes: '材质、公差与交期备注',
    btn_submit_rfq: '提交询价（24 小时内回复英文报价）',
    ft_desc: '无锡市德博斯科技有限公司 · 精密电动缸、316L 不锈钢轴承座、石油泵头及 CNC 精密加工源头工厂（2016 年成立，海关备案自营出口）。',
    ft_proto: '英文官网原型 v1.0 · 正式上线前替换厂里真实邮箱、车间实拍图与真实 3D STEP 模型文件即可使用。',
    cad_desc: '欧洲机械工程师选型时非常看重“直接下载 3D STEP 模型”——正式上线后把工厂真实图纸放上去，工程师输入工作邮箱即可下载，自动沉淀为高意向海外采购线索！',
    cad_cta: '咨询此型号 / 提交定制图纸报价'
  };

  // Save original English strings
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    EN[el.getAttribute('data-i18n')] = el.textContent;
  });

  let currentLang = 'en';
  const langBtn = document.getElementById('lang-toggle');

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = lang === 'zh' ? ZH : EN;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    langBtn.textContent = lang === 'zh' ? '🌐 Switch to English' : '🌐 中文对照';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  langBtn.onclick = () => applyLanguage(currentLang === 'en' ? 'zh' : 'en');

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

  // ==================== CAD MODAL ====================
  const cadModal = document.getElementById('cad-modal');
  const cadTitle = document.getElementById('cad-modal-title');
  const cadCode = document.getElementById('cad-modal-code');
  let activeCadModel = '';

  document.querySelectorAll('[data-cad-modal]').forEach(btn => {
    btn.onclick = () => {
      activeCadModel = btn.getAttribute('data-cad-modal');
      cadTitle.textContent = `3D CAD (.STEP) — ${activeCadModel}`;
      cadCode.textContent = `Package: ${activeCadModel}_2D_PDF + 3D_STEP_Rev2026.zip (Demo Prototype Placeholder)`;
      cadModal.classList.remove('hidden');
    };
  });

  document.getElementById('cad-modal-close').onclick = () => cadModal.classList.add('hidden');
  cadModal.onclick = (e) => { if (e.target === cadModal) cadModal.classList.add('hidden'); };
  document.getElementById('cad-to-rfq').onclick = () => {
    cadModal.classList.add('hidden');
    const notes = document.getElementById('rfq-notes');
    if (notes && !notes.value.includes(activeCadModel)) {
      notes.value = `Interested in 3D CAD & spec sheet for ${activeCadModel}. ` + notes.value;
    }
    document.getElementById('rfq').scrollIntoView({ behavior: 'smooth' });
  };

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
      `Delivery     : ${region}`,
      `CAD File     : ${attachedFileName}`,
      `Required QA  : ${docs.length ? docs.join(', ') : 'Standard QC'}`,
      `Notes        : ${notes}`
    ].join('\n');

    rfqForm.classList.add('hidden');
    rfqResult.classList.remove('hidden');
    rfqResult.innerHTML = `
      <h3>✓ ${currentLang === 'zh' ? '询价单已生成（演示模式）' : 'RFQ Received — Reference ' + refId}</h3>
      <p>${currentLang === 'zh'
        ? '正式上线接入邮箱或后端后，此英文询价单与图纸将自动发送到工厂外贸邮箱。'
        : 'Thank you. Our Wuxi engineering desk will review your requirements and respond within 24 business hours.'}</p>
      <pre class="rfq-summary-pre mono">${summary}</pre>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn btn-dark btn-sm" id="btn-copy-rfq">${currentLang === 'zh' ? '复制询价摘要' : 'Copy RFQ Summary'}</button>
        <button type="button" class="btn btn-ghost-dark btn-sm" id="btn-reset-rfq">${currentLang === 'zh' ? '返回继续演示' : 'Submit Another RFQ'}</button>
      </div>
    `;

    document.getElementById('btn-copy-rfq').onclick = () => {
      navigator.clipboard.writeText(summary).catch(() => {});
      document.getElementById('btn-copy-rfq').textContent = currentLang === 'zh' ? '✓ 已复制' : '✓ Copied';
    };
    document.getElementById('btn-reset-rfq').onclick = () => {
      rfqForm.reset();
      attachedFileName = 'None attached';
      fileLabel.textContent = 'Max 50 MB · Strictly Confidential (NDA Ready)';
      fileLabel.style.color = '';
      rfqResult.classList.add('hidden');
      rfqForm.classList.remove('hidden');
    };
  };
})();
