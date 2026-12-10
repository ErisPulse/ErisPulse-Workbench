// ═══ i18n ═══
const LOCALES = ['zh-CN', 'zh-TW', 'en', 'ja', 'ru'];
const LANG_NAMES = { 'zh-CN': '简体中文', 'zh-TW': '繁體中文', en: 'English', ja: '日本語', ru: 'Русский' };
// 商店条目类型：与 worker 端 TYPES 及 packages.json 顶层容器一致
const TYPES = ['module', 'adapter', 'driver', 'cli'];
// 与服务端 images.js 的 IMAGE_KINDS 对齐：超出上限的上传会被拒绝
const IMG_LOGO_MAX_BYTES = 256 * 1024;
const IMG_LOGO_MAX_SIDE = 256;

function makeT() {
    const D = {
    'zh-CN': {
        tagline: 'ErisPulse 统一身份中心与创作者工作台',
        login: '登录', register: '注册', logout: '退出', email: '邮箱', username: '用户名', password: '密码', code: '验证码',
        loginDocs: '使用文档', backSite: '返回官网',
        tabCode: '验证码登录', tabPass: '密码登录', identifier: '用户名或邮箱',
        pwHintNew: '至少 8 位', sendCode: '发送验证码', registerLogin: '注册并登录',
        welcomeMsg: (n) => `欢迎，${n}`, orEmail: '或使用邮箱', fillFirst: (f) => `请填写${f}`,
        codeSent: '验证码已发送', resend: (n) => `${n}s`,
        themeToggle: '切换主题', retry: '重试', loadFailed: '加载失败', close: '关闭', oauthStateMismatch: 'OAuth 状态校验失败，请重新登录',
        navGroupMain: '总览', navGroupSys: '系统',
        nav: { dash: '数据总览', modules: '模块列表', submit: '提交新模块', users: '用户与角色', clients: '接入应用', audit: '操作日志', profile: '账号设置', activity: '生态动态', claims: '认领审核', tokens: '访问令牌', docs: '使用文档', domains: '托管域名' },
        navGroupOpen: '开放接口',
        navTokens: '访问令牌', navActivity: '生态动态', navClaims: '认领审核',
        tkName: '令牌名称', tkSkip2fa: '此令牌免动态码（跳过 2FA）', tkSkip2faHint: '生成需当场验证一次动态码；之后 CLI/CI 调用敏感接口不再要求 totp_code', badgeNo2fa: '免2FA', tkCreate: '生成令牌', tkOnce: '令牌仅显示一次，请立即保存', tkNone: '还没有令牌', tkLast: '最后使用', tkCreated: '创建时间', tkRevoke: '撤销', tkRevokeOk: '已撤销', tkUsage: '开放 API / CLI（epsdk push）/ 外部工具链：请求头 Authorization: Bearer epat_… 即等同你的登录态', tkCopied: '已复制',
        tkModalTitle: '令牌已生成', tkWarn: '完整令牌仅此一次显示，请立即复制保存：',
        ecReleases: '最新发布', ecIssues: '近期 Issue', ecEmpty: '暂无数据', ecChangelog: '最近改动',
        clClaim: '认领此模块', clReason: '申请理由（说明你是该模块的开发者）', clSubmit: '提交认领', clPending: '认领审核中', clSubmitted: '认领申请已提交，等待审核', clApprove: '通过', clReject: '驳回', clMy: '我的认领申请', clNone: '暂无申请',
        modulesDesc: '生态商店条目：检索、筛选与验证管理。',
        claimsDesc: '审核他人的认领申请，并跟踪自己提交的申请。',
        navGroupStore: '商店运营', navGroupSite: '站点与域名',
        clReview: '待审核申请', clStatus: '申请状态', stApproved: '已通过', stRejected: '已驳回',
        auditSearch: '筛选操作 / 对象 / 详情…',
        pagerPrev: '上一页', pagerNext: '下一页', pagerInfo: (a, b, n) => `${a}–${b} / ${n}`,
        dashOps: '进行中的操作', dashOpsNone: '暂无进行中操作', dashDomains: '域名待验证',
        cmdTitle: '命令面板', cmdPlaceholder: '搜索模块或跳转…', cmdHint: '↑↓ 选择 · Enter 打开 · Esc 关闭', cmdNavGroup: '跳转', cmdModulesGroup: '模块', cmdEmpty: '无匹配结果',
        dashCustomize: '自定义首页', dashDone: '完成', dashHide: '隐藏', dashShow: '显示', dashUp: '上移', dashDown: '下移', dashHidden: '已隐藏卡片', dashStats: '生态统计', dashEntries: '快捷入口',
        stat: { total: '生态模块', verified: '已验证', unverified: '待验证', users: '注册用户', release: '最新发布' },
        loading: '加载中',
        search: '搜索模块 / 作者 / 包名…', filterAll: '全部', filterUnverified: '待验证', filterMine: '我的应用', filterTypeAll: '全部类型',
        newModule: '提交新模块', name: '模块', status: '状态', submitter: '提交者', official: '官方', mine: '我的',
        verified: '已验证', unverified: '待验证', verify: '转正', revoke: '撤销验证', del: '删除', edit: '编辑',
        noResults: '没有匹配的模块', emptyList: '还没有模块',
        selectMode: '选择', batchVerify: '批量转正', batchUnverify: '批量取消验证', batchDelete: '批量删除', selectAll: '全选',
        batchSelected: (n) => `已选 ${n} 项`, batchDone: (n) => `已提交 ${n} 项`, opPending: '处理中', opStale: '待确认', opLabel: { verify: '转正', unverify: '取消验证', delete: '删除', edit: '编辑', submit: '提交' },
        confirmDelete: '确认删除该模块？此操作不可撤销',
        basic: '基本信息', catTags: '分类与标签', logoSection: '图标', danger: '危险操作',
        fName: '模块名', fPackage: 'PyPI 包名', fType: '类型', fDesc: '描述（多语言用 | 分隔）', fAuthor: '作者',
        fRepo: '仓库地址', fCategory: '分类', fTags: '标签（逗号分隔）', fI18n: '界面语言', fMinSdk: '最低 SDK 版本',
        fLogo: 'Logo', fLogoHint: '粘贴 https URL，或选择本地图片（自动压缩 ≤256KB，上架脚本会进一步处理）',
        uploadLogo: '选择图片', logoUploading: '上传中…', logoNeedName: '请先填写模块名', logoPreview: '当前图标',
        submitModule: '提交模块', saveChanges: '保存修改', cancel: '取消',
        submitOk: '已提交，审核后上架', editOk: '修改已提交', dispatched: '已下发，稍后生效',
        cat: { 1: '工具', 2: '娱乐', 3: '管理', 4: '通知', 5: 'AI', 6: '平台对接', 7: '数据分析' },
        typeLabel: { module: '模块', adapter: '适配器', driver: '驱动', cli: 'CLI 扩展' },
        usersDesc: '角色由工作台统一分发：admin / mod / user，所有 OAuth 接入方看到一致的角色。',
        role: '角色', ban: '封禁', unban: '解封', banned: '已封禁', normal: '正常', roleUpdated: '角色已更新',
        clientsDesc: '登记 OAuth 接入方：生态服务用 client 凭证走标准 OAuth 流程接入统一登录。',
        newClient: '登记应用', appName: '应用名称', callback: '回调地址（每行一个 https://…）',
        generate: '生成凭证', registered: '已登记应用', noClients: '还没有接入应用',
        secretOnce: 'client_secret 仅显示一次，请立即保存', created: '已生成', clSecretTitle: '密钥已生成', clReset: '重置密钥', clResetConfirm: '重置后旧 client_secret 立即失效，确定？',
        auditDesc: '最近 100 条操作记录。', time: '时间', action: '操作', target: '对象', detail: '详情', noRecords: '暂无记录',
        profileDesc: '账号信息与登录方式。', myProfile: '资料', noEmail: '未绑定邮箱',
oauthNotConf: '该登录方式尚未配置，需管理员在 Worker 中设置对应 OAuth 应用密钥', sec2fa: '两步验证', sec2faHint: '请从认证器应用输入 6 位动态码', sec2faVerify: '验证', sec2faBack: '返回登录',
sec2faOn: '已开启', sec2faOff: '未开启', sec2faEnable: '开启两步验证', sec2faDisable: '关闭两步验证',
sec2faSetupHint: '用认证器应用（Google Authenticator / 1Password / Microsoft Authenticator 等）手动录入密钥，再输入一次动态码确认。密钥丢失将无法登录，请妥善保存。',
sec2faKey: '密钥', sec2faCode: '动态码', sec2faConfirm: '确认开启', copy: '复制', sec2faScan: '用认证器应用扫描二维码，或手动录入下方密钥', sec2faEnabled: '两步验证已开启', sec2faDisabled: '两步验证已关闭',
fTotpHint: '该账户已开启两步验证，操作时需输入认证器动态码',
        identities: '已绑定', noIdentity: '无 OAuth 绑定', displayName: '昵称',
        changePw: '修改密码（可选）', curPw: '当前密码', newPw: '新密码（至少 8 位）',
        save: '保存', saved: '已保存', avatarUpdated: '头像已更新', change: '更换',
        loginMethods: '登录方式', github: 'GitHub', codeberg: 'Codeberg', yunhu: '云湖', emailPw: '邮箱密码',
        submitDesc: '提交新模块 / 适配器 / 驱动 / CLI 扩展到生态商店。', imgTooLarge: '图片压缩后仍超过 256KB，请换更小的图', imgReadFail: '图片读取失败，请重试',
        useOwnerLogo: (o) => `使用 @${o} 的头像作为 Logo`, logoPreviewEmpty: '未设置，将显示首字母方块', descCount: (n) => `${n} 字符（至少 10）`,
        errName: '仅字母 / 数字 / _ / -', errPackage: 'PyPI 包名仅限字母数字与 . _ -', errDesc: '描述至少 10 个字符', errRepo: '仓库需为 github.com 或 codeberg.org 地址',
        submitting: '提交中…', saving: '保存中…', unsaved: '有未提交的修改，离开将丢失。确定离开？', filled: '已自动填充', curLogo: '当前生效图标：',
        confirm: '确定', docsLoading: '加载文档…', docsMissing: '文档不存在', docsDesc: '按板块查阅：接入、令牌、模块、认领与常见问题。',
        dm: {
            desc: '为已发布的模块申请免费托管域名：plugin-<前缀>.erisdev.com',
            apply: '申请新域名', mode: '接入方式',
            modeGit: '仓库分支', hintGit: '指定 git 仓库与分支，分支内容直接作为站点展示，支持 GitHub / Codeberg / 自建 Gitea·Forgejo / GitLab',
            modeUpload: '上传静态站点', hintUpload: '上传站点 zip 包（≤5MB，解压后 ≤20MB）', chooseFile: '选择文件', publicList: '公开列出到商店目录（取消勾选则仅自己可访问地址）', notPublic: '未公开', pickZip: '选择站点 zip 包', verifyExpire: '（超过 7 天未验证将自动释放该前缀）', reupload: '重新上传', errZipSize: 'zip 需 ≤5MB',
            modeRedirect: '重定向', hintRedirect: '访问时 301 跳转到你填写的 https 地址',
            modeDns: '自有服务器', hintDns: '把域名解析到你自己的服务器（CNAME / A / AAAA）',
            module: '选择模块', mineOnly: '仅限你拥有的已收录模块',
            label: '域名前缀', labelAvail: (f) => `plugin-${f}.erisdev.com 可用`,
            platform: '仓库平台', hintSelfHost: '自建实例需公网可经 HTTPS 访问；GitHub/Codeberg 会自动识别',
            repo: '仓库地址', branch: '分支', target: '跳转目标（https://）', dnsType: '记录类型', dnsValue: '记录值',
            rLabelInvalid: '前缀仅限小写字母、数字与中缀连字符', rLabelReserved: '该前缀为保留名', rLabelTaken: '该前缀已被占用', rLimitModule: '该模块的域名数已达上限', rLimitUser: '该账户的域名数已达上限', rNotOwner: '仅模块所有者可操作', rBadRepo: '仓库地址不合法', rBadBranch: '分支名不合法', rBadTarget: '跳转目标需为 https:// URL', rBadDnsValue: '记录值不合法', rVerifyFailed: '验证未通过', rDisabled: '该域名已被停用', rZipSize: 'zip 需 ≤5MB', rZipBad: 'zip 包无法解析', rNoIndex: 'zip 根目录需含 index.html', rStorage: '平台存储预算已达上限',
            submit: '提交申请', list: '我的域名', empty: '还没有托管域名',
            stVerifying: '待验证', stActive: '生效中', stPaused: '已暂停', stDisabled: '已停用',
            verify: '验证', pause: '暂停', resume: '恢复',
            verifyTitle: '完成验证以生效',
            verifyGit: '在仓库分支根目录放置文件 erisdev-site-verify.txt，内容为：',
            verifyDns: '在你的服务器上让以下 URL 返回该内容（需支持 Host 为本域名的请求）：',
            verifyBtn: '我已放置，立即验证',
            verifyOk: '验证通过，域名已生效', verifyFail: '未读到验证内容，请确认放置位置与内容',
            applied: '申请已提交', okActive: (f) => `域名已生效：https://${f}`,
            errLabel: '仅限小写字母、数字与中缀连字符（2-63 位）', errRepo: '仓库需为所选平台的完整 https URL',
            errBranch: '分支名不合法', errTarget: '需为 https:// URL', errDnsValue: '记录值不合法',
            hintDnsServe: '目标服务器需能响应 Host 为本域名的请求；解析记录由平台自动创建并代理',
            limits: (m, u) => `每模块最多 ${m} 个，每账户最多 ${u} 个`,
            owner: '所有者', allDomains: '全部域名（管理员）',
        },
    },
    'zh-TW': {
        tagline: 'ErisPulse 統一身分中心與創作者工作台',
        login: '登入', register: '註冊', logout: '登出', email: '郵箱', username: '使用者名稱', password: '密碼', code: '驗證碼',
        loginDocs: '使用文件', backSite: '返回官網',
        tabCode: '驗證碼登入', tabPass: '密碼登入', identifier: '使用者名稱或信箱',
        pwHintNew: '至少 8 位', sendCode: '發送驗證碼', registerLogin: '註冊並登入',
        welcomeMsg: (n) => `歡迎，${n}`, orEmail: '或使用郵箱', fillFirst: (f) => `請填寫${f}`,
        codeSent: '驗證碼已發送', resend: (n) => `${n}s`,
        themeToggle: '切換主題', retry: '重試', loadFailed: '載入失敗', close: '關閉', oauthStateMismatch: 'OAuth 狀態校驗失敗，請重新登入',
        navGroupMain: '總覽', navGroupSys: '系統',
        nav: { dash: '數據總覽', modules: '模組列表', submit: '提交新模組', users: '使用者與角色', clients: '接入應用', audit: '操作日誌', profile: '帳號設定', activity: '生態動態', claims: '認領審核', tokens: '存取權杖', docs: '使用文件', domains: '託管網域' },
        navGroupOpen: '開放接口',
        navTokens: '存取權杖', navActivity: '生態動態', navClaims: '認領審核',
        tkName: '權杖名稱', tkSkip2fa: '此權杖免動態碼（跳過 2FA）', tkSkip2faHint: '生成需當場驗證一次動態碼；之後 CLI/CI 呼叫敏感介面不再要求 totp_code', badgeNo2fa: '免2FA', tkCreate: '生成權杖', tkOnce: '權杖僅顯示一次，請立即保存', tkNone: '還沒有權杖', tkLast: '最後使用', tkCreated: '建立時間', tkRevoke: '撤銷', tkRevokeOk: '已撤銷', tkUsage: '開放 API / CLI（epsdk push）/ 外部工具鏈：請求頭 Authorization: Bearer epat_… 即等同你的登入態', tkCopied: '已複製',
        tkModalTitle: '權杖已生成', tkWarn: '完整權杖僅此一次顯示，請立即複製保存：',
        ecReleases: '最新發布', ecIssues: '近期 Issue', ecEmpty: '暫無資料', ecChangelog: '最近變動',
        clClaim: '認領此模組', clReason: '申請理由（說明你是該模組的開發者）', clSubmit: '提交認領', clSubmitted: '認領申請已提交，審核結果將透過郵件通知', clPending: '認領審核中', clApprove: '通過', clReject: '駁回', clMy: '我的認領申請', clNone: '暫無申請',
        modulesDesc: '生態商店條目：檢索、篩選與驗證管理。',
        claimsDesc: '審核他人的認領申請，並追蹤自己提交的申請。',
        navGroupStore: '商店營運', navGroupSite: '站點與網域',
        clReview: '待審核申請', clStatus: '申請狀態', stApproved: '已通過', stRejected: '已駁回',
        auditSearch: '篩選操作 / 對象 / 詳情…',
        pagerPrev: '上一頁', pagerNext: '下一頁', pagerInfo: (a, b, n) => `${a}–${b} / ${n}`,
        dashOps: '進行中的操作', dashOpsNone: '暫無進行中操作', dashDomains: '網域待驗證',
        cmdTitle: '命令面板', cmdPlaceholder: '搜尋模組或跳轉…', cmdHint: '↑↓ 選擇 · Enter 開啟 · Esc 關閉', cmdNavGroup: '跳轉', cmdModulesGroup: '模組', cmdEmpty: '無匹配結果',
        dashCustomize: '自訂首頁', dashDone: '完成', dashHide: '隱藏', dashShow: '顯示', dashUp: '上移', dashDown: '下移', dashHidden: '已隱藏卡片', dashStats: '生態統計', dashEntries: '快捷入口',
        stat: { total: '生態模組', verified: '已驗證', unverified: '待驗證', users: '註冊使用者', release: '最新發布' },
        loading: '載入中',
        search: '搜尋模組 / 作者 / 包名…', filterAll: '全部', filterUnverified: '待驗證', filterMine: '我的應用', filterTypeAll: '全部類型',
        newModule: '提交新模組', name: '模組', status: '狀態', submitter: '提交者', official: '官方', mine: '我的',
        verified: '已驗證', unverified: '待驗證', verify: '轉正', revoke: '撤銷驗證', del: '刪除', edit: '編輯',
        noResults: '沒有匹配的模組', emptyList: '還沒有模組',
        selectMode: '選取', batchVerify: '批次轉正', batchUnverify: '批次取消驗證', batchDelete: '批次刪除', selectAll: '全選',
        batchSelected: (n) => `已選 ${n} 項`, batchDone: (n) => `已提交 ${n} 項`, opPending: '處理中', opStale: '待確認', opLabel: { verify: '轉正', unverify: '取消驗證', delete: '刪除', edit: '編輯', submit: '提交' },
        confirmDelete: '確認刪除該模組？此操作不可撤銷',
        basic: '基本資訊', catTags: '分類與標籤', logoSection: '圖示', danger: '危險操作',
        fName: '模組名', fPackage: 'PyPI 包名', fType: '類型', fDesc: '描述（多語言用 | 分隔）', fAuthor: '作者',
        fRepo: '倉庫地址', fCategory: '分類', fTags: '標籤（逗號分隔）', fI18n: '界面語言', fMinSdk: '最低 SDK 版本',
        fLogo: 'Logo', fLogoHint: '貼上 https URL，或選擇本地圖片（自動壓縮 ≤256KB）',
        uploadLogo: '選擇圖片', logoUploading: '上傳中…', logoNeedName: '請先填寫模組名', logoPreview: '當前圖示',
        submitModule: '提交模組', saveChanges: '保存修改', cancel: '取消',
        submitOk: '已提交，審核後上架', editOk: '修改已提交', dispatched: '已下發，稍後生效',
        cat: { 1: '工具', 2: '娛樂', 3: '管理', 4: '通知', 5: 'AI', 6: '平台對接', 7: '數據分析' },
        typeLabel: { module: '模組', adapter: '介面卡', driver: '驅動', cli: 'CLI 擴充' },
        usersDesc: '角色由工作台統一分發：admin / mod / user，所有 OAuth 接入方看到一致的角色。',
        role: '角色', ban: '封禁', unban: '解封', banned: '已封禁', normal: '正常', roleUpdated: '角色已更新',
        clientsDesc: '登記 OAuth 接入方：生態服務用 client 憑證走標準 OAuth 流程接入統一登入。',
        newClient: '登記應用', appName: '應用名稱', callback: '回呼地址（每行一個 https://…）',
        generate: '生成憑證', registered: '已登記應用', noClients: '還沒有接入應用',
        secretOnce: 'client_secret 僅顯示一次，請立即保存', created: '已生成', clSecretTitle: '密鑰已生成', clReset: '重設密鑰', clResetConfirm: '重設後舊 client_secret 立即失效，確定？',
        auditDesc: '最近 100 條操作記錄。', time: '時間', action: '操作', target: '對象', detail: '詳情', noRecords: '暫無記錄',
        profileDesc: '帳號資訊與登入方式。', myProfile: '資料', noEmail: '未綁定郵箱',
oauthNotConf: '該登入方式尚未設定，需管理員在 Worker 中設定對應 OAuth 應用密鑰', sec2fa: '兩步驗證', sec2faHint: '請從認證器應用輸入 6 位動態碼', sec2faVerify: '驗證', sec2faBack: '返回登入',
sec2faOn: '已開啟', sec2faOff: '未開啟', sec2faEnable: '開啟兩步驗證', sec2faDisable: '關閉兩步驗證',
sec2faSetupHint: '用認證器應用（Google Authenticator / 1Password / Microsoft Authenticator 等）手動錄入密鑰，再輸入一次動態碼確認。密鑰遺失將無法登入，請妥善保存。',
sec2faKey: '密鑰', sec2faCode: '動態碼', sec2faConfirm: '確認開啟', copy: '複製', sec2faScan: '用認證器應用掃描二維碼，或手動錄入下方密鑰', sec2faEnabled: '兩步驗證已開啟', sec2faDisabled: '兩步驗證已關閉',
fTotpHint: '該帳戶已開啟兩步驗證，操作時需輸入認證器動態碼',
        identities: '已綁定', noIdentity: '無 OAuth 綁定', displayName: '暱稱',
        changePw: '修改密碼（可選）', curPw: '當前密碼', newPw: '新密碼（至少 8 位）',
        save: '保存', saved: '已保存', avatarUpdated: '頭像已更新', change: '更換',
        loginMethods: '登入方式', github: 'GitHub', codeberg: 'Codeberg', yunhu: '雲湖', emailPw: '郵箱密碼',
        submitDesc: '提交新模組 / 介面卡 / 驅動 / CLI 擴充到生態商店。', imgTooLarge: '圖片壓縮後仍超過 256KB，請換更小的圖', imgReadFail: '圖片讀取失敗，請重試',
        useOwnerLogo: (o) => `使用 @${o} 的頭像作為 Logo`, logoPreviewEmpty: '未設定，將顯示首字母方塊', descCount: (n) => `${n} 字元（至少 10）`,
        errName: '僅字母 / 數字 / _ / -', errPackage: 'PyPI 套件名僅限字母數字與 . _ -', errDesc: '描述至少 10 個字元', errRepo: '倉庫需為 github.com 或 codeberg.org 地址',
        submitting: '提交中…', saving: '儲存中…', unsaved: '有未提交的修改，離開將遺失。確定離開？', filled: '已自動填充', curLogo: '目前生效圖示：',
        confirm: '確定', docsLoading: '載入文件…', docsMissing: '文件不存在', docsDesc: '依板塊查閱：接入、權杖、模組、認領與常見問題。',
        dm: {
            desc: '為已發布的模組申請免費託管網域：plugin-<前綴>.erisdev.com',
            apply: '申請新網域', mode: '接入方式',
            modeGit: '儲存庫分支', hintGit: '指定 git 儲存庫與分支，分支內容直接作為站點展示，支援 GitHub / Codeberg / 自建 Gitea·Forgejo / GitLab',
            modeUpload: '上傳靜態站點', hintUpload: '上傳站點 zip 包（≤5MB，解壓後 ≤20MB）', chooseFile: '選擇檔案', publicList: '公開列出到商店目錄（取消勾選則僅自己可訪問地址）', notPublic: '未公開', pickZip: '選擇站點 zip 包', verifyExpire: '（超過 7 天未驗證將自動釋放該前綴）', reupload: '重新上傳', errZipSize: 'zip 需 ≤5MB',
            modeRedirect: '重新導向', hintRedirect: '存取時 301 轉址到你填寫的 https 位址',
            modeDns: '自有伺服器', hintDns: '把網域解析到你自己的伺服器（CNAME / A / AAAA）',
            module: '選擇模組', mineOnly: '僅限你擁有的已收錄模組',
            label: '網域前綴', labelAvail: (f) => `plugin-${f}.erisdev.com 可用`,
            platform: '儲存庫平台', hintSelfHost: '自建實例需公網可經 HTTPS 存取；GitHub/Codeberg 會自動識別',
            repo: '儲存庫位址', branch: '分支', target: '轉址目標（https://）', dnsType: '記錄類型', dnsValue: '記錄值',
            rLabelInvalid: '前綴僅限小寫字母、數字與中綴連字號', rLabelReserved: '該前綴為保留名', rLabelTaken: '該前綴已被占用', rLimitModule: '該模組的網域數已達上限', rLimitUser: '該帳戶的網域數已達上限', rNotOwner: '僅模組所有者可操作', rBadRepo: '儲存庫位址不合法', rBadBranch: '分支名不合法', rBadTarget: '轉址目標需為 https:// URL', rBadDnsValue: '記錄值不合法', rVerifyFailed: '驗證未通過', rDisabled: '該網域已被停用', rZipSize: 'zip 需 ≤5MB', rZipBad: 'zip 包無法解析', rNoIndex: 'zip 根目錄需含 index.html', rStorage: '平台存儲預算已達上限',
            submit: '提交申請', list: '我的網域', empty: '還沒有託管網域',
            stVerifying: '待驗證', stActive: '生效中', stPaused: '已暫停', stDisabled: '已停用',
            verify: '驗證', pause: '暫停', resume: '恢復',
            verifyTitle: '完成驗證以生效',
            verifyGit: '在儲存庫分支根目錄放置檔案 erisdev-site-verify.txt，內容為：',
            verifyDns: '在你的伺服器上讓以下 URL 回傳該內容（需支援 Host 為本網域的請求）：',
            verifyBtn: '我已放置，立即驗證',
            verifyOk: '驗證通過，網域已生效', verifyFail: '未讀到驗證內容，請確認放置位置與內容',
            applied: '申請已提交', okActive: (f) => `網域已生效：https://${f}`,
            errLabel: '僅限小寫字母、數字與中綴連字號（2-63 位）', errRepo: '儲存庫需為所選平台的完整 https URL',
            errBranch: '分支名不合法', errTarget: '需為 https:// URL', errDnsValue: '記錄值不合法',
            hintDnsServe: '目標伺服器需能回應 Host 為本網域的請求；解析記錄由平台自動建立並代理',
            limits: (m, u) => `每模組最多 ${m} 個，每帳戶最多 ${u} 個`,
            owner: '所有者', allDomains: '全部網域（管理員）',
        },
    },
    en: {
        tagline: 'ErisPulse identity center & creator workbench',
        login: 'Log In', register: 'Sign Up', logout: 'Log Out', email: 'Email', username: 'Username', password: 'Password', code: 'Code',
        loginDocs: 'Documentation', backSite: 'Main site',
        tabCode: 'Code', tabPass: 'Password', identifier: 'Username or email',
        pwHintNew: 'At least 8 chars', sendCode: 'Send Code', registerLogin: 'Sign Up & Log In',
        welcomeMsg: (n) => `Welcome, ${n}`, orEmail: 'or use email', fillFirst: (f) => `Enter your ${f}`,
        codeSent: 'Code sent', resend: (n) => `${n}s`,
        themeToggle: 'Toggle theme', retry: 'Retry', loadFailed: 'Failed to load', close: 'Close', oauthStateMismatch: 'OAuth state mismatch — please sign in again',
        navGroupMain: 'Overview', navGroupSys: 'System',
        nav: { dash: 'Dashboard', modules: 'Module List', submit: 'Submit Module', users: 'Users & Roles', clients: 'OAuth Clients', audit: 'Audit Log', profile: 'Account', activity: 'Ecosystem', claims: 'Ownership Claims', tokens: 'Access Tokens', docs: 'Documentation', domains: 'Hosted Domains' },
        navGroupOpen: 'Open API',
        navTokens: 'Access Tokens', navActivity: 'Ecosystem', navClaims: 'Ownership Claims',
        tkName: 'Token name', tkSkip2fa: 'Skip 2FA for this token', tkSkip2faHint: 'Creating it requires a live code once; afterwards CLI/CI calls to sensitive endpoints need no totp_code', badgeNo2fa: 'no-2FA', tkCreate: 'Generate Token', tkOnce: 'Shown only once — save it now', tkNone: 'No tokens yet', tkLast: 'Last used', tkCreated: 'Created', tkRevoke: 'Revoke', tkRevokeOk: 'Revoked', tkUsage: 'Open API / CLI (epsdk push) / external tools: header Authorization: Bearer epat_… acts as your session', tkCopied: 'Copied',
        tkModalTitle: 'Token created', tkWarn: 'The full token is shown only once — copy it now:',
        ecReleases: 'Releases', ecIssues: 'Recent Issues', ecEmpty: 'No data', ecChangelog: 'Recent Changes',
        clClaim: 'Claim this module', clReason: 'Reason (prove you develop this module)', clSubmit: 'Submit Claim', clSubmitted: 'Claim submitted. You will be notified by email once it is reviewed.', clPending: 'Pending review', clApprove: 'Approve', clReject: 'Reject', clMy: 'My Claims', clNone: 'No claims',
        modulesDesc: 'Store entries: search, filter and verification.',
        claimsDesc: 'Review ownership claims and track your own submissions.',
        navGroupStore: 'Store', navGroupSite: 'Sites & Domains',
        clReview: 'Pending review', clStatus: 'Status', stApproved: 'Approved', stRejected: 'Rejected',
        auditSearch: 'Filter action / target / detail…',
        pagerPrev: 'Prev', pagerNext: 'Next', pagerInfo: (a, b, n) => `${a}–${b} / ${n}`,
        dashOps: 'Pending operations', dashOpsNone: 'No pending operations', dashDomains: 'Domains to verify',
        cmdTitle: 'Command palette', cmdPlaceholder: 'Search modules or jump to…', cmdHint: '↑↓ select · Enter open · Esc close', cmdNavGroup: 'Jump to', cmdModulesGroup: 'Modules', cmdEmpty: 'No matches',
        dashCustomize: 'Customize home', dashDone: 'Done', dashHide: 'Hide', dashShow: 'Show', dashUp: 'Move up', dashDown: 'Move down', dashHidden: 'Hidden cards', dashStats: 'Ecosystem stats', dashEntries: 'Quick links',
        stat: { total: 'Modules', verified: 'Verified', unverified: 'Unverified', users: 'Users', release: 'Latest Release' },
        loading: 'Loading',
        search: 'Search modules / authors / packages…', filterAll: 'All', filterUnverified: 'Unverified', filterMine: 'My Apps', filterTypeAll: 'All types',
        newModule: 'Submit Module', name: 'Module', status: 'Status', submitter: 'Submitter', official: 'Official', mine: 'Mine',
        verified: 'Verified', unverified: 'Unverified', verify: 'Verify', revoke: 'Revoke', del: 'Delete', edit: 'Edit',
        noResults: 'No matching modules', emptyList: 'No modules yet',
        selectMode: 'Select', batchVerify: 'Verify selected', batchUnverify: 'Unverify selected', batchDelete: 'Delete selected', selectAll: 'Select all',
        batchSelected: (n) => `${n} selected`, batchDone: (n) => `${n} submitted`, opPending: 'processing', opStale: 'awaiting confirm', opLabel: { verify: 'Verify', unverify: 'Unverify', delete: 'Delete', edit: 'Edit', submit: 'Submit' },
        confirmDelete: 'Delete this module? This cannot be undone.',
        basic: 'Basic Info', catTags: 'Category & Tags', logoSection: 'Icon', danger: 'Danger Zone',
        fName: 'Name', fPackage: 'PyPI package', fType: 'Type', fDesc: 'Description (languages split by |)', fAuthor: 'Author',
        fRepo: 'Repository URL', fCategory: 'Category', fTags: 'Tags (comma separated)', fI18n: 'UI languages', fMinSdk: 'Min SDK version',
        fLogo: 'Logo', fLogoHint: 'Paste an https URL or pick a local image (auto-compressed ≤256KB)',
        uploadLogo: 'Pick image', logoUploading: 'Uploading…', logoNeedName: 'Enter the module name first', logoPreview: 'Current icon',
        submitModule: 'Submit', saveChanges: 'Save Changes', cancel: 'Cancel',
        submitOk: 'Submitted — listed after review', editOk: 'Changes submitted', dispatched: 'Dispatched — effective shortly',
        cat: { 1: 'Tools', 2: 'Fun', 3: 'Admin', 4: 'Notify', 5: 'AI', 6: 'Platform', 7: 'Analytics' },
        typeLabel: { module: 'module', adapter: 'adapter', driver: 'driver', cli: 'CLI extension' },
        usersDesc: 'Roles (admin / mod / user) are distributed here; every OAuth client sees the same role.',
        role: 'Role', ban: 'Ban', unban: 'Unban', banned: 'Banned', normal: 'OK', roleUpdated: 'Role updated',
        clientsDesc: 'Register OAuth clients so ecosystem services log in via standard OAuth.',
        newClient: 'New Client', appName: 'Application name', callback: 'Redirect URIs (one https://… per line)',
        generate: 'Generate credentials', registered: 'Registered Clients', noClients: 'No clients yet',
        secretOnce: 'client_secret is shown only once — save it now', created: 'Created', clSecretTitle: 'Secret created', clReset: 'Reset secret', clResetConfirm: 'The old client_secret stops working immediately. Continue?',
        auditDesc: 'Latest 100 actions.', time: 'Time', action: 'Action', target: 'Target', detail: 'Detail', noRecords: 'No records',
        profileDesc: 'Account info and sign-in methods.', myProfile: 'Profile', noEmail: 'No email',
        identities: 'Linked', noIdentity: 'No OAuth linked', displayName: 'Display name',
        changePw: 'Change password (optional)', curPw: 'Current password', newPw: 'New password (8+ chars)',
        save: 'Save', saved: 'Saved', avatarUpdated: 'Avatar updated', change: 'Change',
loginMethods: 'Sign-in methods', github: 'GitHub', codeberg: 'Codeberg', yunhu: 'Yunhu', emailPw: 'Email & password',
oauthNotConf: 'This sign-in method is not configured yet; an admin must set the OAuth app credentials on the Worker', sec2fa: '2FA', sec2faHint: 'Enter the 6-digit code from the authenticator app', sec2faVerify: 'Verify', sec2faBack: 'Back to login',
sec2faOn: 'Enabled', sec2faOff: 'Disabled', sec2faEnable: 'Enable 2FA', sec2faDisable: 'Disable 2FA',
sec2faSetupHint: 'Add the secret to your authenticator app (Google Authenticator / 1Password / Microsoft Authenticator), then enter a code to confirm. Losing the secret means losing access — store it safely.',
sec2faKey: 'Secret', sec2faCode: 'Code', sec2faConfirm: 'Confirm', copy: 'Copy', sec2faScan: 'Scan the QR code with your authenticator app, or enter the secret below', sec2faEnabled: '2FA enabled', sec2faDisabled: '2FA disabled',
fTotpHint: 'This account has 2FA enabled; actions require an authenticator code',
        submitDesc: 'Submit a new module / adapter / driver / CLI extension to the store.', imgTooLarge: 'Image still exceeds 256KB after compression — try a smaller one', imgReadFail: 'Failed to read the image, please retry',
        useOwnerLogo: (o) => `Use @${o}'s avatar as logo`, logoPreviewEmpty: 'Not set — a first-letter tile will be shown', descCount: (n) => `${n} chars (min 10)`,
        errName: 'Letters / digits / _ / - only', errPackage: 'PyPI names allow letters, digits and . _ -', errDesc: 'Description needs at least 10 characters', errRepo: 'Repository must be on github.com or codeberg.org',
        submitting: 'Submitting…', saving: 'Saving…', unsaved: 'You have unsaved changes. Leave anyway?', filled: 'Auto-filled', curLogo: 'Current logo:',
confirm: 'OK', docsLoading: 'Loading docs…', docsMissing: 'Doc not found', docsDesc: 'Browse by topic: integration, tokens, modules, claims and FAQ.',
        dm: {
            desc: 'Request a free hosted domain for your published module: plugin-<label>.erisdev.com',
            apply: 'New Domain', mode: 'Integration Mode',
            modeGit: 'Repo branch', hintGit: 'Serve a git repo branch directly as the site — GitHub, Codeberg, self-hosted Gitea/Forgejo and GitLab supported',
            modeUpload: 'Upload static site', hintUpload: 'Upload a site zip (≤5MB, ≤20MB decompressed)', chooseFile: 'Choose file', publicList: 'List publicly in the store directory (uncheck to keep the address private)', notPublic: 'Unlisted', pickZip: 'Pick site zip', verifyExpire: '(unverified labels are released after 7 days)', reupload: 'Re-upload', errZipSize: 'zip must be ≤5MB',
            modeRedirect: 'Redirect', hintRedirect: '301-redirect visitors to an https URL you provide',
            modeDns: 'Own server', hintDns: 'Point the domain at your own server (CNAME / A / AAAA)',
            module: 'Select Module', mineOnly: 'Only your registered modules',
            label: 'Domain Label', labelAvail: (f) => `plugin-${f}.erisdev.com is available`,
            platform: 'Repository Platform', hintSelfHost: 'Self-hosted instances must be publicly reachable over HTTPS; GitHub/Codeberg URLs are auto-detected',
            repo: 'Repository URL', branch: 'Branch', target: 'Redirect Target (https://)', dnsType: 'Record Type', dnsValue: 'Record Value',
            rLabelInvalid: 'Label must be lowercase letters, digits and inner hyphens', rLabelReserved: 'This label is reserved', rLabelTaken: 'This label is already taken', rLimitModule: 'This module reached its domain limit', rLimitUser: 'This account reached its domain limit', rNotOwner: 'Only the module owner can do this', rBadRepo: 'Invalid repository URL', rBadBranch: 'Invalid branch name', rBadTarget: 'Target must be an https:// URL', rBadDnsValue: 'Invalid record value', rVerifyFailed: 'Verification failed', rDisabled: 'This domain has been disabled', rZipSize: 'zip must be ≤5MB', rZipBad: 'zip could not be parsed', rNoIndex: 'zip must contain index.html at its root', rStorage: 'platform storage budget reached',
            submit: 'Submit Request', list: 'My Domains', empty: 'No hosted domains yet',
            stVerifying: 'Verifying', stActive: 'Active', stPaused: 'Paused', stDisabled: 'Disabled',
            verify: 'Verify', pause: 'Pause', resume: 'Resume',
            verifyTitle: 'Verify to activate',
            verifyGit: 'Place a file named erisdev-site-verify.txt at the branch root with this content:',
            verifyDns: 'Serve this content at the following URL on your server (requests carry Host of this domain):',
            verifyBtn: 'Placed — verify now',
            verifyOk: 'Verified — domain is now active', verifyFail: 'Verification content not found, check placement and content',
            applied: 'Request submitted', okActive: (f) => `Domain active: https://${f}`,
            errLabel: 'Lowercase letters, digits and inner hyphens only (2-63 chars)', errRepo: 'Repository must be a full https URL for the selected platform',
            errBranch: 'Invalid branch name', errTarget: 'Must be an https:// URL', errDnsValue: 'Invalid record value',
            hintDnsServe: 'Your server must answer requests with this domain as Host; the DNS record is created and proxied by the platform',
            limits: (m, u) => `Up to ${m} per module and ${u} per account`,
            owner: 'Owner', allDomains: 'All domains (admin)',
        },
    },
    ja: {
        tagline: 'ErisPulse 統一 ID センター & クリエイターワークベンチ',
        login: 'ログイン', register: '登録', logout: 'ログアウト', email: 'メール', username: 'ユーザー名', password: 'パスワード', code: 'コード',
        loginDocs: 'ドキュメント', backSite: '公式サイト',
        tabCode: 'コード', tabPass: 'パスワード', identifier: 'ユーザー名またはメール',
        pwHintNew: '8 文字以上', sendCode: 'コード送信', registerLogin: '登録してログイン',
        welcomeMsg: (n) => `ようこそ、${n}`, orEmail: 'またはメール', fillFirst: (f) => `${f}を入力してください`,
        codeSent: 'コードを送信しました', resend: (n) => `${n}s`,
        themeToggle: 'テーマ切替', retry: '再試行', loadFailed: '読み込みに失敗しました', close: '閉じる', oauthStateMismatch: 'OAuth state の検証に失敗しました。再度ログインしてください',
        navGroupMain: '概要', navGroupSys: 'システム',
        nav: { dash: 'ダッシュボード', modules: 'モジュール一覧', submit: '新規モジュール', users: 'ユーザーとロール', clients: '接続アプリ', audit: '操作ログ', profile: 'アカウント', activity: 'エコシステム', claims: '認定審査', tokens: 'アクセストークン', docs: 'ドキュメント', domains: 'ホストドメイン' },
        navGroupOpen: 'オープン API',
        navTokens: 'アクセストークン', navActivity: 'エコシステム', navClaims: '認定審査',
        tkName: 'トークン名', tkSkip2fa: 'このトークンは 2FA 不要', tkSkip2faHint: '作成時に一度だけコードが必要。以後の CLI/CI からの重要操作は totp_code 不要', badgeNo2fa: '2FA不要', tkCreate: '生成', tkOnce: 'トークンは一度しか表示されません。今すぐ保存', tkNone: 'トークンはまだありません', tkLast: '最終使用', tkCreated: '作成日時', tkRevoke: '失効', tkRevokeOk: '失効しました', tkUsage: 'オープン API / CLI（epsdk push）/ 外部ツール：ヘッダー Authorization: Bearer epat_… でログイン状態と同等', tkCopied: 'コピーしました',
        tkModalTitle: 'トークンを生成しました', tkWarn: '完全なトークンは一度だけ表示されます。今すぐコピーしてください：',
        ecReleases: '最新リリース', ecIssues: '最近の Issue', ecEmpty: 'データなし', ecChangelog: '最近の変更',
        clClaim: 'このモジュールを認定', clReason: '申請理由（開発者であることを説明）', clSubmit: '申請', clSubmitted: '引き取り申請を送信しました。審査結果はメールでお知らせします。', clPending: '審査中', clApprove: '承認', clReject: '却下', clMy: '自分の申請', clNone: '申請なし',
        modulesDesc: 'ストア条目の検索・絞り込み・検証管理。',
        claimsDesc: '認領申請を審査し、自分の申請状況を確認します。',
        navGroupStore: 'ストア運営', navGroupSite: 'サイトとドメイン',
        clReview: '審査待ち', clStatus: '状態', stApproved: '承認済み', stRejected: '却下済み',
        auditSearch: '操作 / 対象 / 詳細で絞り込み…',
        pagerPrev: '前へ', pagerNext: '次へ', pagerInfo: (a, b, n) => `${a}–${b} / ${n}`,
        dashOps: '処理中の操作', dashOpsNone: '処理中の操作はありません', dashDomains: '検証待ちドメイン',
        cmdTitle: 'コマンドパレット', cmdPlaceholder: 'モジュール検索または移動…', cmdHint: '↑↓ 選択 · Enter 開く · Esc 閉じる', cmdNavGroup: '移動', cmdModulesGroup: 'モジュール', cmdEmpty: '一致なし',
        dashCustomize: 'ホームをカスタマイズ', dashDone: '完了', dashHide: '非表示', dashShow: '表示', dashUp: '上へ', dashDown: '下へ', dashHidden: '非表示のカード', dashStats: 'エコシステム統計', dashEntries: 'クイックリンク',
        stat: { total: 'モジュール', verified: '認証済み', unverified: '未認証', users: 'ユーザー', release: '最新リリース' },
        loading: '読み込み中',
        search: 'モジュール / 作者 / パッケージ名を検索…', filterAll: 'すべて', filterUnverified: '未認証', filterMine: '自分のアプリ', filterTypeAll: '全タイプ',
        newModule: '新規モジュール', name: 'モジュール', status: '状態', submitter: '投稿者', official: '公式', mine: '自分',
        verified: '認証済み', unverified: '未認証', verify: '承認', revoke: '承認取消', del: '削除', edit: '編集',
        noResults: '一致するモジュールなし', emptyList: 'モジュールはまだありません',
        selectMode: '選択', batchVerify: '一括承認', batchUnverify: '一括承認取消', batchDelete: '一括削除', selectAll: 'すべて選択',
        batchSelected: (n) => `${n} 件選択中`, batchDone: (n) => `${n} 件を送信しました`, opPending: '処理中', opStale: '確認待ち', opLabel: { verify: '承認', unverify: '承認取消', delete: '削除', edit: '編集', submit: '送信' },
        confirmDelete: 'このモジュールを削除しますか？取り消せません。',
        basic: '基本情報', catTags: 'カテゴリとタグ', logoSection: 'アイコン', danger: '危険な操作',
        fName: 'モジュール名', fPackage: 'PyPI パッケージ名', fType: 'タイプ', fDesc: '説明（多言語は | で区切る）', fAuthor: '作者',
        fRepo: 'リポジトリ URL', fCategory: 'カテゴリ', fTags: 'タグ（カンマ区切り）', fI18n: 'UI 言語', fMinSdk: '最小 SDK バージョン',
        fLogo: 'Logo', fLogoHint: 'https URL を貼るかローカル画像を選択（≤256KB に自動圧縮）',
        uploadLogo: '画像を選択', logoUploading: 'アップロード中…', logoNeedName: '先にモジュール名を入力してください', logoPreview: '現在のアイコン',
        submitModule: '送信', saveChanges: '変更を保存', cancel: 'キャンセル',
        submitOk: '送信しました。審査後に掲載', editOk: '変更を送信しました', dispatched: '発行しました。まもなく反映',
        cat: { 1: 'ツール', 2: 'エンタメ', 3: '管理', 4: '通知', 5: 'AI', 6: 'プラットフォーム', 7: '分析' },
        typeLabel: { module: 'モジュール', adapter: 'アダプタ', driver: 'ドライバー', cli: 'CLI 拡張' },
        usersDesc: 'ロール（admin / mod / user）はここで配布。すべての OAuth 接続先に同じロールが渡ります。',
        role: 'ロール', ban: 'BAN', unban: '解除', banned: 'BAN 済み', normal: '正常', roleUpdated: 'ロールを更新しました',
        clientsDesc: 'OAuth 接続アプリを登録すると、標準 OAuth でログインできます。',
        newClient: '新規アプリ', appName: 'アプリ名', callback: 'リダイレクト URI（1 行 1 件 https://…）',
        generate: '認証情報を生成', registered: '登録済みアプリ', noClients: '登録はまだありません',
        secretOnce: 'client_secret は一度しか表示されません。今すぐ保存してください', created: '生成しました', clSecretTitle: 'シークレットを生成しました', clReset: 'シークレット再発行', clResetConfirm: '再発行すると旧 client_secret は即時無効になります。続行しますか？',
        auditDesc: '直近 100 件の操作。', time: '時間', action: '操作', target: '対象', detail: '詳細', noRecords: '記録なし',
        profileDesc: 'アカウント情報とログイン方法。', myProfile: 'プロフィール', noEmail: 'メール未登録',
        identities: '連携済み', noIdentity: 'OAuth 未連携', displayName: '表示名',
        changePw: 'パスワード変更（任意）', curPw: '現在のパスワード', newPw: '新しいパスワード（8 文字以上）',
        save: '保存', saved: '保存しました', avatarUpdated: 'アイコンを更新しました', change: '変更',
        loginMethods: 'ログイン方法', github: 'GitHub', codeberg: 'Codeberg', yunhu: '雲湖', emailPw: 'メールとパスワード',
        oauthNotConf: 'このログイン方法は未設定です。管理者が Worker に OAuth アプリの認証情報を設定する必要があります', sec2fa: '2FA', sec2faHint: '認証アプリの 6 桁コードを入力してください', sec2faVerify: '確認', sec2faBack: 'ログインに戻る',
sec2faOn: '有効', sec2faOff: '無効', sec2faEnable: '2FA を有効化', sec2faDisable: '2FA を無効化',
sec2faSetupHint: '認証アプリ（Google Authenticator / 1Password / Microsoft Authenticator など）にシークレットを手動登録し、コードを入力して確定します。シークレットを失うとログインできません。',
sec2faKey: 'シークレット', sec2faCode: 'コード', sec2faConfirm: '確定', copy: 'コピー', sec2faScan: '認証アプリで QR コードをスキャンするか、下のシークレットを入力してください', sec2faEnabled: '2FA を有効にしました', sec2faDisabled: '2FA を無効にしました',
fTotpHint: 'このアカウントは 2FA が有効です。操作時に認証コードが必要です',
        submitDesc: '新しいモジュール / アダプタ / ドライバー / CLI 拡張をストアへ提出します。', imgTooLarge: '圧縮後も 256KB を超えています。より小さい画像をお試しください', imgReadFail: '画像の読み込みに失敗しました。再試行してください',
        useOwnerLogo: (o) => `@${o} のアバターをロゴに使う`, logoPreviewEmpty: '未設定。先頭文字タイルが表示されます', descCount: (n) => `${n} 文字（最小 10）`,
        errName: '英数字と _ - のみ', errPackage: 'PyPI 名は英数字と . _ - のみ', errDesc: '説明は 10 文字以上', errRepo: 'リポジトリは github.com / codeberg.org のみ',
        submitting: '送信中…', saving: '保存中…', unsaved: '未送信の変更があります。破棄して移動しますか？', filled: '自動入力しました', curLogo: '現在のロゴ：',
        confirm: '確定', docsLoading: 'ドキュメントを読み込み中…', docsMissing: 'ドキュメントが見つかりません', docsDesc: 'トピック別：連携・トークン・モジュール・申請・FAQ。',
        dm: {
            desc: '公開済みモジュールに無料のホストドメインを申請：plugin-<プレフィックス>.erisdev.com',
            apply: '新規ドメイン申請', mode: '接続方式',
            modeGit: 'リポジトリ分支', hintGit: 'git リポジトリのブランチ内容をそのままサイトとして表示。GitHub / Codeberg / 自前 Gitea・Forgejo / GitLab に対応',
            modeUpload: '静的サイトをアップロード', hintUpload: 'サイト zip をアップロード（≤5MB、解凍後 ≤20MB）', chooseFile: 'ファイルを選択', publicList: 'ストアのディレクトリに公開表示する（未選択で非公開）', notPublic: '非公開', pickZip: 'サイト zip を選択', verifyExpire: '（7 日間未検証のプレフィックスは自動解放されます）', reupload: '再アップロード', errZipSize: 'zip は 5MB 以下',
            modeRedirect: 'リダイレクト', hintRedirect: 'アクセス時に入力した https アドレスへ 301 転送',
            modeDns: '自前サーバー', hintDns: 'ドメインを自分のサーバーへ解決（CNAME / A / AAAA）',
            module: 'モジュールを選択', mineOnly: '自分が所有する登録済みモジュールのみ',
            label: 'ドメインプレフィックス', labelAvail: (f) => `plugin-${f}.erisdev.com は利用可能`,
            platform: 'リポジトリプラットフォーム', hintSelfHost: '自前インスタンスは HTTPS で公開到達可能である必要があります。GitHub/Codeberg は自動判別',
            repo: 'リポジトリ URL', branch: 'ブランチ', target: '転送先（https://）', dnsType: 'レコード種別', dnsValue: 'レコード値',
            rLabelInvalid: 'プレフィックスは小文字英字・数字・内部ハイフンのみ', rLabelReserved: 'このプレフィックスは予約済み', rLabelTaken: 'このプレフィックスは使用中', rLimitModule: 'このモジュールのドメイン数が上限に達しました', rLimitUser: 'このアカウントのドメイン数が上限に達しました', rNotOwner: 'モジュールの所有者のみ操作できます', rBadRepo: 'リポジトリ URL が不正です', rBadBranch: 'ブランチ名が不正です', rBadTarget: '転送先は https:// URL を指定してください', rBadDnsValue: 'レコード値が不正です', rVerifyFailed: '検証に失敗しました', rDisabled: 'このドメインは停止されています', rZipSize: 'zip は 5MB 以下', rZipBad: 'zip を解析できません', rNoIndex: 'zip のルートに index.html が必要です', rStorage: 'プラットフォームの保存上限に達しました',
            submit: '申請を送信', list: 'マイドメイン', empty: 'ホストドメインはまだありません',
            stVerifying: '検証中', stActive: '有効', stPaused: '一時停止', stDisabled: '停止中',
            verify: '検証', pause: '一時停止', resume: '再開',
            verifyTitle: '検証して有効化',
            verifyGit: 'ブランチのルートに erisdev-site-verify.txt を以下の内容で配置してください：',
            verifyDns: 'サーバー上で以下の URL がこの内容を返すようにしてください（Host がこのドメインのリクエストに対応必須）：',
            verifyBtn: '配置済み — 今すぐ検証',
            verifyOk: '検証成功、ドメインが有効になりました', verifyFail: '検証内容が読み取れません。配置場所と内容を確認してください',
            applied: '申請を送信しました', okActive: (f) => `ドメインが有効：https://${f}`,
            errLabel: '小文字英字・数字・内部ハイフンのみ（2-63 文字）', errRepo: '選択したプラットフォームの完全な https URL を指定してください',
            errBranch: 'ブランチ名が不正です', errTarget: 'https:// URL を指定してください', errDnsValue: 'レコード値が不正です',
            hintDnsServe: 'サーバーは Host がこのドメインのリクエストに応答する必要があります。DNS レコードはプラットフォームが作成・代理します',
            limits: (m, u) => `モジュールごと最大 ${m} 件、アカウントごと最大 ${u} 件`,
            owner: '所有者', allDomains: '全ドメイン（管理者）',
        },
    },
    ru: {
        tagline: 'Центр идентификации и рабочая станция ErisPulse',
        login: 'Вход', register: 'Регистрация', logout: 'Выйти', email: 'Почта', username: 'Имя пользователя', password: 'Пароль', code: 'Код',
        loginDocs: 'Документация', backSite: 'Основной сайт',
        tabCode: 'По коду', tabPass: 'По паролю', identifier: 'Имя или email',
        pwHintNew: 'Минимум 8 символов', sendCode: 'Отправить код', registerLogin: 'Зарегистрироваться и войти',
        welcomeMsg: (n) => `Добро пожаловать, ${n}`, orEmail: 'или по почте', fillFirst: (f) => `Введите: ${f}`,
        codeSent: 'Код отправлен', resend: (n) => `${n}s`,
        themeToggle: 'Сменить тему', retry: 'Повторить', loadFailed: 'Не удалось загрузить', close: 'Закрыть', oauthStateMismatch: 'Не совпал OAuth state — войдите снова',
        navGroupMain: 'Обзор', navGroupSys: 'Система',
        nav: { dash: 'Обзор', modules: 'Список модулей', submit: 'Новый модуль', users: 'Пользователи', clients: 'OAuth-клиенты', audit: 'Журнал', profile: 'Аккаунт', activity: 'Экосистема', claims: 'Заявки на владение', tokens: 'Токены доступа', docs: 'Документация', domains: 'Домены' },
        navGroupOpen: 'Открытый API',
        navTokens: 'Токены доступа', navActivity: 'Экосистема', navClaims: 'Заявки на владение',
        tkName: 'Название токена', tkSkip2fa: 'Токен без 2FA', tkSkip2faHint: 'При создании нужен один код; далее CLI/CI не требуют totp_code', badgeNo2fa: 'без 2FA', tkCreate: 'Создать токен', tkOnce: 'Показывается один раз — сохраните', tkNone: 'Токенов нет', tkLast: 'Последнее использование', tkCreated: 'Создан', tkRevoke: 'Отозвать', tkRevokeOk: 'Отозван', tkUsage: 'Открытый API / CLI (epsdk push) / внешние инструменты: заголовок Authorization: Bearer epat_… равен вашей сессии', tkCopied: 'Скопировано',
        tkModalTitle: 'Токен создан', tkWarn: 'Полный токен показывается один раз — скопируйте сейчас:',
        ecReleases: 'Релизы', ecIssues: 'Недавние issues', ecEmpty: 'Нет данных', ecChangelog: 'Последние изменения',
        clClaim: 'Заявить права', clReason: 'Причина (докажите, что вы автор)', clSubmit: 'Подать заявку', clSubmitted: 'Заявка отправлена. Результат придёт на почту после проверки.', clPending: 'На проверке', clApprove: 'Одобрить', clReject: 'Отклонить', clMy: 'Мои заявки', clNone: 'Заявок нет',
        modulesDesc: 'Записи магазина: поиск, фильтры и верификация.',
        claimsDesc: 'Проверка заявок на владение и отслеживание своих заявок.',
        navGroupStore: 'Магазин', navGroupSite: 'Сайты и домены',
        clReview: 'На проверке', clStatus: 'Статус', stApproved: 'Одобрено', stRejected: 'Отклонено',
        auditSearch: 'Фильтр по действию / объекту / деталям…',
        pagerPrev: 'Назад', pagerNext: 'Вперёд', pagerInfo: (a, b, n) => `${a}–${b} / ${n}`,
        dashOps: 'Операции в работе', dashOpsNone: 'Нет операций в работе', dashDomains: 'Домены на проверке',
        cmdTitle: 'Командная панель', cmdPlaceholder: 'Поиск модулей или переход…', cmdHint: '↑↓ выбор · Enter открыть · Esc закрыть', cmdNavGroup: 'Переход', cmdModulesGroup: 'Модули', cmdEmpty: 'Нет совпадений',
        dashCustomize: 'Настроить главную', dashDone: 'Готово', dashHide: 'Скрыть', dashShow: 'Показать', dashUp: 'Выше', dashDown: 'Ниже', dashHidden: 'Скрытые карточки', dashStats: 'Статистика', dashEntries: 'Быстрые ссылки',
        stat: { total: 'Модулей', verified: 'Проверено', unverified: 'Не проверено', users: 'Пользователей', release: 'Релиз' },
        loading: 'Загрузка',
        search: 'Поиск по модулям / авторам / пакетам…', filterAll: 'Все', filterUnverified: 'Не проверены', filterMine: 'Мои приложения', filterTypeAll: 'Все типы',
        newModule: 'Новый модуль', name: 'Модуль', status: 'Статус', submitter: 'Автор', official: 'Официальный', mine: 'Мой',
        verified: 'Проверен', unverified: 'Не проверен', verify: 'Подтвердить', revoke: 'Отозвать', del: 'Удалить', edit: 'Изменить',
        noResults: 'Ничего не найдено', emptyList: 'Модулей пока нет',
        selectMode: 'Выбрать', batchVerify: 'Подтвердить выбранные', batchUnverify: 'Снять подтверждение', batchDelete: 'Удалить выбранные', selectAll: 'Выбрать все',
        batchSelected: (n) => `Выбрано: ${n}`, batchDone: (n) => `Отправлено: ${n}`, opPending: 'обработка', opStale: 'ожидает', opLabel: { verify: 'Подтверждение', unverify: 'Снятие', delete: 'Удаление', edit: 'Правка', submit: 'Отправка' },
        confirmDelete: 'Удалить модуль? Действие необратимо.',
        basic: 'Основное', catTags: 'Категория и теги', logoSection: 'Иконка', danger: 'Опасная зона',
        fName: 'Название', fPackage: 'Пакет PyPI', fType: 'Тип', fDesc: 'Описание (языки через |)', fAuthor: 'Автор',
        fRepo: 'URL репозитория', fCategory: 'Категория', fTags: 'Теги (через запятую)', fI18n: 'Языки интерфейса', fMinSdk: 'Мин. версия SDK',
        fLogo: 'Logo', fLogoHint: 'Вставьте https URL или выберите файл (автосжатие ≤256KB)',
        uploadLogo: 'Выбрать файл', logoUploading: 'Загрузка…', logoNeedName: 'Сначала введите имя модуля', logoPreview: 'Текущая иконка',
        submitModule: 'Отправить', saveChanges: 'Сохранить', cancel: 'Отмена',
        submitOk: 'Отправлено — появится после проверки', editOk: 'Правка отправлена', dispatched: 'Отправлено, скоро применится',
        cat: { 1: 'Инструменты', 2: 'Развлечения', 3: 'Управление', 4: 'Уведомления', 5: 'AI', 6: 'Платформы', 7: 'Аналитика' },
        typeLabel: { module: 'модуль', adapter: 'адаптер', driver: 'драйвер', cli: 'CLI-расширение' },
        usersDesc: 'Роли (admin / mod / user) раздаются здесь — все OAuth-клиенты видят одну и ту же роль.',
        role: 'Роль', ban: 'Бан', unban: 'Разбан', banned: 'Бан', normal: 'ОК', roleUpdated: 'Роль обновлена',
        clientsDesc: 'Регистрируйте OAuth-клиентов — сервисы входят через стандартный OAuth.',
        newClient: 'Новый клиент', appName: 'Название', callback: 'Redirect URI (по одному https://…)',
        generate: 'Создать', registered: 'Клиенты', noClients: 'Пока нет клиентов',
        secretOnce: 'client_secret показывается один раз — сохраните', created: 'Создано', clSecretTitle: 'Секрет создан', clReset: 'Сменить секрет', clResetConfirm: 'Старый client_secret перестанет работать сразу. Продолжить?',
        auditDesc: 'Последние 100 действий.', time: 'Время', action: 'Действие', target: 'Объект', detail: 'Детали', noRecords: 'Нет записей',
        profileDesc: 'Информация об аккаунте и способы входа.', myProfile: 'Профиль', noEmail: 'Почта не указана',
        identities: 'Привязки', noIdentity: 'OAuth не привязан', displayName: 'Имя',
        changePw: 'Сменить пароль', curPw: 'Текущий пароль', newPw: 'Новый пароль (8+)',
        save: 'Сохранить', saved: 'Сохранено', avatarUpdated: 'Аватар обновлён', change: 'Сменить',
        loginMethods: 'Способы входа', github: 'GitHub', codeberg: 'Codeberg', yunhu: 'Yunhu', emailPw: 'Почта и пароль',
        oauthNotConf: 'Этот способ входа не настроен; администратор должен задать учётные данные OAuth-приложения в Worker', sec2fa: '2FA', sec2faHint: 'Введите 6-значный код из приложения-аутентификатора', sec2faVerify: 'Подтвердить', sec2faBack: 'Вернуться к входу',
sec2faOn: 'Включена', sec2faOff: 'Выключена', sec2faEnable: 'Включить 2FA', sec2faDisable: 'Отключить 2FA',
sec2faSetupHint: 'Добавьте секрет в приложение-аутентификатор (Google Authenticator / 1Password / Microsoft Authenticator) и введите код для подтверждения. Потеря секрета означает потерю доступа — сохраните его.',
sec2faKey: 'Секрет', sec2faCode: 'Код', sec2faConfirm: 'Подтвердить', copy: 'Копировать', sec2faScan: 'Отсканируйте QR-код в приложении-аутентификаторе или введите секрет ниже', sec2faEnabled: '2FA включена', sec2faDisabled: '2FA отключена',
fTotpHint: 'Для этого аккаунта включена 2FA; действия требуют код аутентификатора',
        submitDesc: 'Отправка нового модуля / адаптера / драйвера / CLI-расширения в магазин.', imgTooLarge: 'После сжатия изображение всё ещё больше 256КБ — возьмите меньше', imgReadFail: 'Не удалось прочитать изображение, попробуйте снова',
        useOwnerLogo: (o) => `Использовать аватар @${o} как логотип`, logoPreviewEmpty: 'Не задан — будет показана плитка с первой буквой', descCount: (n) => `${n} симв. (мин. 10)`,
        errName: 'Только латиница, цифры, _ и -', errPackage: 'Имена PyPI: латиница, цифры, . _ -', errDesc: 'Описание — минимум 10 символов', errRepo: 'Репозиторий только на github.com / codeberg.org',
        submitting: 'Отправка…', saving: 'Сохранение…', unsaved: 'Есть несохранённые изменения. Уйти?', filled: 'Заполнено автоматически', curLogo: 'Текущий логотип:',
        confirm: 'ОК', docsLoading: 'Загрузка документации…', docsMissing: 'Документ не найден', docsDesc: 'По разделам: интеграция, токены, модули, заявки, вопросы.',
        dm: {
            desc: 'Бесплатный домен для опубликованного модуля: plugin-<метка>.erisdev.com',
            apply: 'Новый домен', mode: 'Способ подключения',
            modeGit: 'Ветка репозитория', hintGit: 'Содержимое ветки git-репозитория публикуется как сайт — GitHub, Codeberg, свои Gitea/Forgejo и GitLab',
            modeUpload: 'Загрузить статический сайт', hintUpload: 'Загрузите zip сайта (≤5MB, ≤20MB после распаковки)', chooseFile: 'Выбрать файл', publicList: 'Публично в каталоге магазина (снимите отметку — адрес не публикуется)', notPublic: 'Не опубликовано', pickZip: 'Выберите zip сайта', verifyExpire: '(неподтверждённые метки освобождаются через 7 дней)', reupload: 'Перезагрузить', errZipSize: 'zip должен быть ≤5MB',
            modeRedirect: 'Перенаправление', hintRedirect: '301-редирект на указанный https-адрес',
            modeDns: 'Свой сервер', hintDns: 'Направить домен на свой сервер (CNAME / A / AAAA)',
            module: 'Выберите модуль', mineOnly: 'Только ваши зарегистрированные модули',
            label: 'Метка домена', labelAvail: (f) => `plugin-${f}.erisdev.com доступен`,
            platform: 'Платформа репозитория', hintSelfHost: 'Собственные инстансы должны быть доступны по HTTPS из интернета; GitHub/Codeberg распознаются автоматически',
            repo: 'URL репозитория', branch: 'Ветка', target: 'Цель перенаправления (https://)', dnsType: 'Тип записи', dnsValue: 'Значение записи',
            rLabelInvalid: 'Метка: строчные буквы, цифры и внутренние дефисы', rLabelReserved: 'Эта метка зарезервирована', rLabelTaken: 'Эта метка уже занята', rLimitModule: 'Лимит доменов для модуля исчерпан', rLimitUser: 'Лимит доменов для аккаунта исчерпан', rNotOwner: 'Доступно только владельцу модуля', rBadRepo: 'Неверный URL репозитория', rBadBranch: 'Неверное имя ветки', rBadTarget: 'Цель должна быть https:// URL', rBadDnsValue: 'Неверное значение записи', rVerifyFailed: 'Проверка не пройдена', rDisabled: 'Этот домен отключён', rZipSize: 'zip должен быть ≤5MB', rZipBad: 'не удалось разобрать zip', rNoIndex: 'в корне zip должен быть index.html', rStorage: 'бюджет хранилища платформы исчерпан',
            submit: 'Отправить заявку', list: 'Мои домены', empty: 'Доменов пока нет',
            stVerifying: 'Ожидает проверки', stActive: 'Активен', stPaused: 'Приостановлен', stDisabled: 'Отключён',
            verify: 'Проверить', pause: 'Пауза', resume: 'Возобновить',
            verifyTitle: 'Подтвердите владение',
            verifyGit: 'Разместите файл erisdev-site-verify.txt в корне ветки со следующим содержимым:',
            verifyDns: 'Ваш сервер должен отдавать это содержимое по следующему URL (запросы приходят с Host этого домена):',
            verifyBtn: 'Размещено — проверить',
            verifyOk: 'Проверка пройдена, домен активен', verifyFail: 'Проверочное содержимое не найдено, проверьте размещение и содержимое',
            applied: 'Заявка отправлена', okActive: (f) => `Домен активен: https://${f}`,
            errLabel: 'Только строчные буквы, цифры и внутренние дефисы (2-63)', errRepo: 'Репозиторий: полный https URL выбранной платформы',
            errBranch: 'Неверное имя ветки', errTarget: 'Требуется https:// URL', errDnsValue: 'Неверное значение записи',
            hintDnsServe: 'Сервер должен отвечать на запросы с Host этого домена; DNS-запись создаётся и проксируется платформой',
            limits: (m, u) => `До ${m} на модуль и ${u} на аккаунт`,
            owner: 'Владелец', allDomains: 'Все домены (админ)',
        },
    },
    };
    return D;
}

const T = makeT();
const nav = () => navigator.language || '';
let LANG = localStorage.getItem('wb-lang');
if (!LOCALES.includes(LANG)) {
    const nl = nav().toLowerCase();
    LANG = nl.startsWith('zh') ? (nl.includes('tw') || nl.includes('hk') ? 'zh-TW' : 'zh-CN') : (LOCALES.includes(nav()) ? nav() : 'en');
}
const t = (key) => {
    const path = key.split('.');
    let v = T[LANG];
    for (const p of path) v = v && v[p];
    return typeof v === 'function' ? v : (v !== undefined ? v : key);
};
// 类型展示名：查 i18n typeLabel 字典，缺失时回退类型原值
const typeLabel = ty => { const m = t('typeLabel'); return (m && typeof m === 'object' && m[ty]) || ty; };
// 列表角标：module 为默认形态不显示角标，其余类型显示 i18n 标签
const typeTag = ty => ({ module: '' })[ty] ?? typeLabel(ty);

// ═══ 状态 ═══
const S = {
    token: localStorage.getItem('wb-token') || null,
    me: null,
    identities: [],
    config: { oauth: {}, smtp: false },
    view: 'dash',
    loginTab: 'login',
    loginMode: 'code',
    twofaChallenge: null,
    twofaSetup: null,
    modFilter: 'all',
    modTypeFilter: 'all',
    modSearch: '',
    modDetail: null,   // 当前打开的模块（详情视图）
    modDetailKey: null,   // 深链目标 {type, name}，列表数据就绪后解析
};

const $ = (sel) => document.querySelector(sel);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ── 列表状态组件：空态 / 错误态（带重试）/ 骨架行 ──
const emptyHtml = (icon, msg) => `<div class="empty">${icon}<span>${esc(msg)}</span></div>`;
const errorHtml = (msg) => `<div class="empty err-state"><span>${esc(msg || t('loadFailed'))}</span><button class="btn ghost sm" data-retry>${esc(t('retry'))}</button></div>`;
const skeletonRows = (cols, rows = 5) => `<tbody class="skel-body">${Array.from({ length: rows }, () => `<tr>${'<td><span class="skel"></span></td>'.repeat(cols)}</tr>`).join('')}</tbody>`;
const bindRetry = (root, fn) => root.querySelectorAll('[data-retry]').forEach(b => { b.onclick = fn; });

// ═══ SVG 图标 ═══
const SVG = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const I = {
    dash: SVG('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),
    modules: SVG('<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>'),
    plus: SVG('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'),
    users: SVG('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
    key: SVG('<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>'),
    audit: SVG('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'),
    profile: SVG('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    package: SVG('<path d="M16.5 9.4L7.55 4.24M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>'),
    check: SVG('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'),
    clock: SVG('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    sun: SVG('<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'),
    globe: SVG('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    back: SVG('<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>'),
    search: SVG('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
    inbox: SVG('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'),
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    codeberg: SVG('<path d="M12 1.8L2.2 20.4h19.6L12 1.8zm0 4.2l6.5 12.2H5.5L12 6z"/>'),
    trash: SVG('<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
    ext: SVG('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'),
};

const staff = () => S.me && (S.me.role === 'admin' || S.me.role === 'mod');
// 用户菜单 / 语言菜单点外部收起（document 级仅绑定一次，切语言不累积监听器）
document.addEventListener('click', e => {
    const menu = document.getElementById('user-menu');
    const chip = document.getElementById('user-chip');
    if (menu && menu.classList.contains('open') && chip && !chip.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
    }
    const lm = document.getElementById('lang-menu');
    const lb = document.getElementById('lang-btn');
    if (lm && lm.classList.contains('open') && lb && !lb.contains(e.target) && !lm.contains(e.target)) {
        lm.classList.remove('open');
    }
});
const LOGO_IMG = (h) => `<img src="logo.png" alt="ErisPulse" style="height:${h}px;width:auto">`;

function toast(msg, err) {
    // aria-live 宿主：读屏器播报后续追加的 toast
    let host = document.getElementById('toast-host');
    if (!host) {
        host = document.createElement('div');
        host.id = 'toast-host';
        host.setAttribute('aria-live', 'polite');
        host.setAttribute('role', 'status');
        document.body.appendChild(host);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (err ? ' err' : '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 2300);
}

// 模态焦点陷阱：Tab/Shift+Tab 在容器内循环
function trapFocus(wrap) {
    wrap.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const els = wrap.querySelectorAll('button, input, select, textarea, a[href]').filter(el => !el.disabled && !el.closest('[hidden]'));
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
}

// 2FA 动态码弹窗：账户未开启时直接放行（resolve null）；取消则 resolve false
function askTotp() {
    if (!S.me || !S.me.totp_enabled) return Promise.resolve(null);
    return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.className = 'modal-backdrop';
        wrap.innerHTML = `<div class="modal-card">
            <h3>${esc(t('sec2fa'))}</h3>
            <p class="muted" style="font-size:12px;margin:0 0 12px">${esc(t('sec2faHint'))}</p>
            <input id="tp-code" maxlength="6" placeholder="123456" inputmode="numeric" style="text-align:center;letter-spacing:8px;font-size:20px;width:100%">
            <div style="display:flex;gap:8px;margin-top:14px">
                <button class="btn ghost" id="tp-cancel" style="flex:1">${esc(t('cancel'))}</button>
                <button class="btn" id="tp-ok" style="flex:1">${esc(t('sec2faVerify'))}</button>
            </div>
        </div>`;
        document.body.appendChild(wrap);
        trapFocus(wrap);
        const close = v => { wrap.remove(); resolve(v); };
        $('#tp-cancel').onclick = () => close(false);
        $('#tp-ok').onclick = () => {
            const code = $('#tp-code').value.trim();
            if (!/^\d{6}$/.test(code)) return toast(t('fillFirst')(t('code')), 1);
            close(code);
        };
        $('#tp-code').onkeydown = e => { if (e.key === 'Enter') $('#tp-ok').click(); };
        wrap.onkeydown = e => { if (e.key === 'Escape') close(false); };
        setTimeout(() => $('#tp-code').focus(), 50);
    });
}

/**
 * 敏感操作统一入口：先不带码调用（未开 2FA / 免码令牌 / 宽限期内直接通过），
 * 服务端返回 428 TOTP_REQUIRED 时弹码补一次。返回 {cancelled:true} 表示用户放弃。
 */
async function withTotp(call) {
    let data = await call(undefined);
    if (data && data.error === 'TOTP_REQUIRED') {
        const code = await askTotp();
        if (!code) return { cancelled: true };
        data = await call(code);
    }
    return data;
}

/**
 * 自建确认模态窗（替代原生 confirm，Promise<boolean>；Esc/点遮罩=取消，Enter=确认）
 */
function uiConfirm(message) {
    return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.className = 'modal-backdrop';
        wrap.innerHTML = `<div class="modal-card ui-confirm">
            <p class="ui-confirm-msg">${esc(message)}</p>
            <div style="display:flex;gap:8px;margin-top:18px">
                <button class="btn ghost" data-a="cancel" style="flex:1">${esc(t('cancel'))}</button>
                <button class="btn danger" data-a="ok" style="flex:1">${esc(t('confirm'))}</button>
            </div>
        </div>`;
        document.body.appendChild(wrap);
        trapFocus(wrap);
        const done = v => { wrap.remove(); resolve(v); };
        wrap.querySelector('[data-a="ok"]').onclick = () => done(true);
        wrap.querySelector('[data-a="cancel"]').onclick = () => done(false);
        wrap.addEventListener('click', e => { if (e.target === wrap) done(false); });
        wrap.onkeydown = e => {
            if (e.key === 'Escape') done(false);
            if (e.key === 'Enter') done(true);
        };
        setTimeout(() => wrap.querySelector('[data-a="ok"]').focus(), 40);
    });
}

/**
 * 一次性密钥展示模态（client_secret / 访问令牌）：复制按钮 + Esc/遮罩关闭。
 * onClose 在任意关闭路径后调用一次。
 */
function secretModal(title, warn, value, onClose) {
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal-card secret-card" role="dialog" aria-modal="true">
        <h3>${esc(title)}</h3>
        <p class="muted" style="font-size:12.5px;margin-bottom:10px">${esc(warn)}</p>
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:16px">
            <input readonly value="${esc(value)}" class="secret-val" style="flex:1;font-family:ui-monospace,Menlo,monospace;font-size:12px">
            <button class="btn sm" data-copy>${esc(t('copy'))}</button>
        </div>
        <button class="btn" style="width:100%" data-close>${esc(t('close'))}</button>
    </div>`;
    document.body.appendChild(wrap);
    trapFocus(wrap);
    let closed = false;
    const close = () => { if (closed) return; closed = true; wrap.remove(); if (onClose) onClose(); };
    wrap.querySelector('[data-copy]').onclick = () => { navigator.clipboard.writeText(value).then(() => toast(t('tkCopied'))).catch(() => {}); };
    wrap.querySelector('[data-close]').onclick = close;
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    wrap.onkeydown = e => { if (e.key === 'Escape') close(); };
    setTimeout(() => wrap.querySelector('[data-copy]').focus(), 40);
    return { close, el: wrap };
}

// ── 表单基建：按钮防重（disabled + 文案切换）──
// fn 抛出的异常在控制台留痕并以 toast 提示，避免操作失败时界面无任何反馈
async function busy(btn, fn) {
    if (!btn || btn.disabled) return;
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = (typeof t('submitting') === 'function') ? orig : (orig + '…');
    try { return await fn(); }
    catch (e) {
        console.error('[busy] 操作失败:', e);
        toast((e && e.message) || String(e), 1);
    }
    finally { btn.disabled = false; btn.textContent = orig; }
}

// ── 表单基建：字段即时校验（.field.err 红边 + 红字提示）──
function setFieldErr(input, msg) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.toggle('err', !!msg);
    let em = field.querySelector('.err-msg');
    if (msg) {
        if (!em) { em = document.createElement('div'); em.className = 'err-msg'; field.appendChild(em); }
        em.textContent = msg;
    } else if (em) em.remove();
}

// ── 表单基建：dirty 守卫（离开页面前 confirm）──
let formDirty = false;
function markDirty() { formDirty = true; }
function clearDirty() { formDirty = false; }
// 离开确认：表单有未提交修改时拦截（取消返回 false，调用方放弃切换）
async function confirmLeave() {
    if (!formDirty) return true;
    if (!(await uiConfirm(t('unsaved')))) return false;
    clearDirty();
    return true;
}

// ═══ 自建下拉组件：替换原生 <select>（统一玻璃风格 + 键盘可用）═══
// 原元素保留在 DOM（.ns-src 隐藏），控件更新其 value 并派发 change —— 业务代码无感
const NS_CHEV = SVG('<polyline points="6 9 12 15 18 9"/>');
function niceSelectify(root) {
    root.querySelectorAll('select').forEach(sel => {
        if (sel.dataset.nice) return;
        sel.dataset.nice = '1';
        sel.classList.add('ns-src');
        sel.tabIndex = -1;
        const mini = sel.classList.contains('mini-select');
        const wrap = document.createElement('span');
        wrap.className = 'nselect' + (mini ? ' mini' : '');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nselect-btn';
        btn.setAttribute('aria-haspopup', 'listbox');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = `<span class="nselect-val">${esc(sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : '')}</span><span class="nselect-chev">${NS_CHEV}</span>`;
        wrap.appendChild(btn);
        sel.after(wrap);

        sel._niceRefresh = () => { const o = sel.options[sel.selectedIndex]; if (o) btn.querySelector('.nselect-val').textContent = o.textContent; };
        let pop = null, activeIdx = -1;
        const opts = () => [...sel.options];

        const close = () => {
            if (!pop) return;
            pop.remove(); pop = null;
            wrap.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            document.removeEventListener('click', onDoc, true);
            window.removeEventListener('scroll', onScroll, true);
            window.removeEventListener('resize', close);
        };
        const onDoc = e => { if (pop && !pop.contains(e.target) && !wrap.contains(e.target)) close(); };
        const onScroll = e => { if (pop && (pop.contains(e.target) || wrap.contains(e.target))) return; close(); };

        const setActive = i => {
            activeIdx = i;
            [...pop.children].forEach((el, k) => el.classList.toggle('on', k === activeIdx));
            if (pop.children[activeIdx]) pop.children[activeIdx].scrollIntoView({ block: 'nearest' });
        };
        const pick = i => {
            const o = opts()[i];
            if (!o || o.disabled) return;
            if (sel.value !== o.value) {
                sel.value = o.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            btn.querySelector('.nselect-val').textContent = o.textContent;
            close();
            btn.focus();
        };

        const open = () => {
            if (pop) return close();
            pop = document.createElement('div');
            pop.className = 'nselect-pop';
            pop.setAttribute('role', 'listbox');
            opts().forEach((o, i) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'nselect-opt' + (o.value === sel.value ? ' on' : '') + (o.disabled ? ' dis' : '');
                b.textContent = o.textContent;
                b.onclick = () => pick(i);
                pop.appendChild(b);
            });
            document.body.appendChild(pop);
            // fixed 定位：贴触发钮下方，下方的空间不足则翻到上方
            const r = btn.getBoundingClientRect();
            pop.style.minWidth = r.width + 'px';
            const ph = Math.min(pop.scrollHeight, 264);
            const below = window.innerHeight - r.bottom;
            pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - pop.offsetWidth - 8)) + 'px';
            if (below < ph + 12 && r.top > ph + 12) {
                pop.style.top = 'auto';
                pop.style.bottom = (window.innerHeight - r.top + 6) + 'px';
            } else {
                pop.style.bottom = 'auto';
                pop.style.top = (r.bottom + 6) + 'px';
            }
            setActive(Math.max(sel.selectedIndex, 0));
            wrap.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
            document.addEventListener('click', onDoc, true);
            window.addEventListener('scroll', onScroll, true);
            window.addEventListener('resize', close);
        };

        btn.onclick = open;
        btn.onkeydown = e => {
            if (!pop) {
                if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); open(); }
                return;
            }
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(activeIdx + 1, opts().length - 1)); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(activeIdx - 1, 0)); }
            else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(activeIdx); }
            else if (e.key === 'Tab') close();
        };
    });
}

async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (opts.body instanceof FormData) delete headers['Content-Type'];
    if (S.token) headers.Authorization = 'Bearer ' + S.token;
    const resp = await fetch(path, { ...opts, headers });
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401 && S.token) logout(true);
    return data;
}

function logout(silent) {
    if (!silent && S.token) api('/api/auth/logout', { method: 'POST' });
    S.token = null; S.me = null;
    S.modDetail = null; S.modDetailKey = null;
    localStorage.removeItem('wb-token');
    render();
    if (!silent) toast(t('logout'));
}

// 背景图：会话内固定随机
// 背景图懒加载：主界面先渲染，图片解码完成后再注入，不阻塞进入
function applyBackground() {
    let bg = +sessionStorage.getItem('wb-bg') || 0;
    if (!bg) { bg = 1 + Math.floor(Math.random() * 6); sessionStorage.setItem('wb-bg', bg); }
    const url = `bg/bg${bg}.webp`;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => document.body.style.setProperty('--bg-img', `url(${url})`);
    img.src = url;
}

// ── 上游 OAuth：authorize 端点与 scope（跳转时动态请求，OAuth App 无需预配置权限）──
const OAUTH_AUTHORIZE = {
    github: { url: 'https://github.com/login/oauth/authorize', scope: 'read:user user:email' },
    codeberg: { url: 'https://codeberg.org/login/oauth/authorize', scope: 'read:user read:email' },
    yunhu: { url: 'https://oauth2.jwzhd.com/oauth/authorize', scope: 'profile' },
};
const randomHex = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))].map(b => b.toString(16).padStart(2, '0')).join('');

function oauthStart(provider) {
    const clientId = S.config.oauthClientIds && S.config.oauthClientIds[provider];
    if (!clientId) return toast(t('oauthNotConf'), 1);
    const auth = OAUTH_AUTHORIZE[provider];
    const u = new URL(auth.url);
    u.searchParams.set('client_id', clientId);
    u.searchParams.set('redirect_uri', location.origin + '/');
    if (auth.scope) u.searchParams.set('scope', auth.scope);
    u.searchParams.set('response_type', 'code');
    // state 同时用于 CSRF 校验与回跳：云湖要求 32-128 字符，统一取 32 位
    const state = randomHex(16);
    sessionStorage.setItem('wb-oauth-state', state);
    sessionStorage.setItem('wb-oauth-provider', provider);
    u.searchParams.set('state', state);
    location.href = u.toString();
}

async function handleOAuthCallback() {
    const u = new URL(location.href);
    const code = u.searchParams.get('code');
    const state = u.searchParams.get('state');
    const provider = sessionStorage.getItem('wb-oauth-provider');
    if (!code || !state || !provider) return false;
    const expected = sessionStorage.getItem('wb-oauth-state');
    sessionStorage.removeItem('wb-oauth-state');
    sessionStorage.removeItem('wb-oauth-provider');
    if (state !== expected) { toast(t('oauthStateMismatch'), 1); return true; }
    try {
        const d = await api('/api/auth/oauth/' + provider + '/login', { method: 'POST', body: JSON.stringify({ code: code }) });
        if (d.error) return toast(d.message || d.error, 1);
        S.token = d.token;
        S.me = d.user;
        localStorage.setItem('wb-token', S.token);
        toast(t('welcomeMsg')(d.user.display_name || d.user.username));
        history.replaceState({}, '', location.origin + '/');
        render();
    } catch (e) {
        toast(String(e.message || e), 1);
    }
    return true;
}

// ═══ 渲染 ═══
function render() {
    const app = $('#app');
    // 语言切换等整壳重建：保留详情深链，重建后由列表重新打开抽屉
    if (S.modDetail) S.modDetailKey = { type: S.modDetail.type, name: S.modDetail.name };
    closeModuleDrawer();
    S.me ? renderShell(app) : renderLogin(app);
}

function langRowHtml(cls) {
    return `<div class="${cls}">${LOCALES.map(l => `<button data-lang="${l}" class="${l === LANG ? 'active' : ''}">${l === 'zh-CN' ? '简' : l === 'zh-TW' ? '繁' : l === 'en' ? 'EN' : l === 'ja' ? '日' : 'Ру'}</button>`).join('')}</div>`;
}

function renderLogin(app) {
    const cfg = S.config;
    const icons = {
        github: I.github,
        codeberg: '<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 512 512"><linearGradient id="cbgl" x1="42506.715" x2="42624.223" y1="7642.54" y2="7408.031" gradientTransform="matrix(1.4006 0 0 -1.4006 -59281.402 10836.918)" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:#fff;stop-opacity:0"/><stop offset=".495" style="stop-color:#71c2ff"/><stop offset="1" style="stop-color:#39aaff"/></linearGradient><path d="M260.8 129.9c-1.2 0-2.2.8-2.2 1.7v.3l98.6 369.7c47.7-20.5 88-55.1 115.6-99.1l-210-271.8c-.4-.5-1.2-.8-2-.8" style="opacity:.5;fill:url(#cbgl)"/><path d="M255 10.4C114 11 0 125.4 0 266.4c0 48.1 13.5 95.2 39.1 136l213.4-275.9c1.1-1.4 3.5-1.9 5.5-1.1.6.3 1.1.6 1.5 1.1l213.5 276c25.5-40.8 39.1-87.9 39.1-136 0-141.4-114.6-256-256-256-.4-.1-.7-.1-1.1-.1" style="fill:#2185d0"/></svg>',
        yunhu: '<img src="yunhu.png" alt="" style="width:20px;height:20px;border-radius:5px;object-fit:cover">',
    };
    const names = { github: t('github'), codeberg: t('codeberg'), yunhu: t('yunhu') };
    const oauthBtns = ['github', 'codeberg', 'yunhu'].map(p => `<button class="oauth-btn ${cfg.oauth[p] ? '' : 'unconf'}" data-oauth="${p}" title="${esc(names[p])}${cfg.oauth[p] ? '' : ' · ' + esc(t('oauthNotConf'))}">${icons[p]}</button>`).join('');
    const isRegister = S.loginTab === 'register';
    const isPass = S.loginMode === 'pass';

    // ── 2FA 挑战视图 ──
    if (S.twofaChallenge) {
        app.innerHTML = `
        <div class="login-wrap"><div class="login-panel">
            ${langRowHtml('login-lang')}
            <div class="login-logo">${LOGO_IMG(34)}</div>
            <div class="field"><label>${esc(t('sec2fa'))}</label>
                <input id="tf-code" maxlength="6" placeholder="123456" inputmode="numeric" autocomplete="one-time-code" style="text-align:center;letter-spacing:8px;font-size:20px">
            </div>
            <p class="login-hint">${esc(t('sec2faHint'))}</p>
            <button class="btn" id="tf-submit" style="width:100%;margin-top:4px">${esc(t('sec2faVerify'))}</button>
            <button class="btn ghost sm" id="tf-back" style="width:100%;margin-top:8px">${esc(t('sec2faBack'))}</button>
        </div></div>`;
        app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; localStorage.setItem('wb-lang', LANG); render(); });
        $('#tf-back').onclick = () => { S.twofaChallenge = null; render(); };
        const submit = async () => {
            const code = $('#tf-code').value.trim();
            if (!/^\d{6}$/.test(code)) return toast(t('fillFirst')(t('code')), 1);
            const data = await api('/api/auth/email/2fa', { method: 'POST', body: JSON.stringify({ challenge: S.twofaChallenge, code }) });
            if (data.error) return toast(data.message || data.error, 1);
            S.twofaChallenge = null;
            acceptSession(data);
        };
        $('#tf-submit').onclick = submit;
        $('#tf-code').onkeydown = e => { if (e.key === 'Enter') submit(); };
        setTimeout(() => $('#tf-code').focus(), 50);
        return;
    }

    app.innerHTML = `
    <div class="login-wrap"><div class="login-panel">
        ${langRowHtml('login-lang')}
        <div class="login-logo">${LOGO_IMG(34)}</div>
        <p class="login-tagline">${esc(t('tagline'))}</p>
        <div class="login-tabs">
            <button class="login-tab ${!isRegister ? 'active' : ''}" data-tab="login">${esc(t('login'))}</button>
            <button class="login-tab ${isRegister ? 'active' : ''}" data-tab="register">${esc(t('register'))}</button>
        </div>
        ${isRegister ? `
        <div class="field"><label>${esc(t('username'))}</label><input id="li-username" placeholder="a-z 0-9 _ -"></div>
        <div class="field"><label>${esc(t('email'))}</label><input id="li-email" type="email" placeholder="you@example.com"></div>
        <div class="field"><label>${esc(t('password'))}</label><input id="li-password" type="password" placeholder="${esc(t('pwHintNew'))}"></div>
        <div class="field"><label>${esc(t('code'))}</label>
            <div style="display:flex;gap:8px"><input id="li-code" maxlength="6" placeholder="123456" style="flex:1">
            <button class="btn ghost sm" id="li-send">${esc(t('sendCode'))}</button></div>
        </div>
        ` : `
        <div class="mode-switch">
            <button class="mode-btn ${!isPass ? 'active' : ''}" data-mode="code">${esc(t('tabCode'))}</button>
            <button class="mode-btn ${isPass ? 'active' : ''}" data-mode="pass">${esc(t('tabPass'))}</button>
        </div>
        ${isPass
            ? `<div class="field"><label>${esc(t('identifier'))}</label><input id="li-ident" placeholder="${esc(t('identifier'))}"></div>
              <div class="field"><label>${esc(t('password'))}</label><input id="li-password" type="password"></div>`
            : `<div class="field"><label>${esc(t('identifier'))}</label><input id="li-ident" placeholder="${esc(t('identifier'))}"></div>
              ${cfg.smtp ? `<div class="field" id="li-code-area"><label>${esc(t('code'))}</label>
                <div style="display:flex;gap:8px"><input id="li-code" maxlength="6" placeholder="123456" style="flex:1">
                <button class="btn ghost sm" id="li-send">${esc(t('sendCode'))}</button></div>
              </div>` : ''}`}`}
        <button class="btn" id="li-submit" style="width:100%;margin-top:4px">${esc(isRegister ? t('registerLogin') : t('login'))}</button>
        ${oauthBtns ? `<div class="sep" style="margin:16px 0 10px">${esc(t('loginMethods'))}</div>
        <div class="oauth-row" style="justify-content:center">
            ${oauthBtns}
        </div>` : ''}
        <div class="login-foot">
            <a href="https://www.erisdev.com/#docs/ecosystem/workbench.md" target="_blank" rel="noopener noreferrer">${esc(t('loginDocs'))}</a>
            <span class="foot-sep"></span>
            <a href="https://www.erisdev.com" target="_blank" rel="noopener noreferrer">${esc(t('backSite'))}</a>
        </div>
    </div></div>`;

    app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; localStorage.setItem('wb-lang', LANG); render(); });
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
        S.loginTab = b.dataset.tab === 'register' ? 'register' : 'login';
        render();
    });
    app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { S.loginMode = b.dataset.mode; render(); });
    app.querySelectorAll('[data-oauth]').forEach(b => b.onclick = () => {
        if (!S.config.oauth[b.dataset.oauth]) return toast(t('oauthNotConf'), 1);
        oauthStart(b.dataset.oauth);
    });
    // 登录/注册表单内回车直接提交
    app.querySelectorAll('#li-ident, #li-password, #li-username, #li-email, #li-code').forEach(el => {
        el.onkeydown = e => { if (e.key === 'Enter') $('#li-submit').click(); };
    });

    $('#li-submit').onclick = async () => {
        let data;
        if (isRegister) {
            const username = ($('#li-username') || {}).value || '';
            const email = $('#li-email').value.trim();
            const password = $('#li-password').value;
            const code = $('#li-code').value.trim();
            if (!username) return toast(t('fillFirst')(t('username')), 1);
            if (!email) return toast(t('fillFirst')(t('email')), 1);
            if (!password) return toast(t('fillFirst')(t('password')), 1);
            if (!code) return toast(t('fillFirst')(t('code')), 1);
            data = await api('/api/auth/email/register', { method: 'POST', body: JSON.stringify({ username, email, password, code }) });
        } else {
            const ident = $('#li-ident').value.trim();
            if (!ident) return toast(t('fillFirst')(t('identifier')), 1);
            if (isPass) {
                const password = $('#li-password').value;
                if (!password) return toast(t('fillFirst')(t('password')), 1);
                data = await api('/api/auth/email/login', { method: 'POST', body: JSON.stringify({ identifier: ident, password }) });
            } else {
                const code = $('#li-code') ? $('#li-code').value.trim() : '';
                if (code) {
                    data = await api('/api/auth/email/verify', { method: 'POST', body: JSON.stringify({ identifier: ident, code }) });
                } else if (S.config.smtp) {
                    data = await api('/api/auth/email/login', { method: 'POST', body: JSON.stringify({ identifier: ident }) });
                    if (!data.error) { toast(t('codeSent')); return; }
                } else return toast(t('fillFirst')(t('code')), 1);
            }
        }
        if (data.error) return toast(data.message || data.error, 1);
        if (data.twofa_required) { S.twofaChallenge = data.challenge; render(); return; }
        acceptSession(data);
    };
    const send = $('#li-send');
    if (send) send.onclick = async () => {
        let data;
        if (isRegister) {
            const email = $('#li-email').value.trim();
            if (!email) return toast(t('fillFirst')(t('email')), 1);
            data = await api('/api/auth/email/register/code', { method: 'POST', body: JSON.stringify({ email }) });
        } else {
            const ident = $('#li-ident').value.trim();
            if (!ident) return toast(t('fillFirst')(t('identifier')), 1);
            data = await api('/api/auth/email/login', { method: 'POST', body: JSON.stringify({ identifier: ident }) });
        }
        if (data.error) return toast(data.message || data.error, 1);
        toast(t('codeSent'));
        let left = 30; send.disabled = true;
        const orig = send.textContent;
        const timer = setInterval(() => { if (--left <= 0) { clearInterval(timer); send.disabled = false; send.textContent = orig; } else send.textContent = t('resend')(left); }, 1000);
    };
}

function acceptSession(data) {
    S.token = data.token;
    S.me = data.user;
    localStorage.setItem('wb-token', S.token);
    toast(t('welcomeMsg')(data.user.display_name || data.user.username));
    boot();
}

function avatarHtml(u, size) {
    if (u && u.has_avatar_blob) return `<img src="/api/avatar/${esc(u.uid)}" style="width:${size}px;height:${size}px" alt="">`;
    const fbHtml = (disp) => `<span class="avatar-fallback" style="width:${size}px;height:${size}px;font-size:${Math.round(size / 2.6)}px;${disp}">${esc(((u && u.display_name) || '?').charAt(0).toUpperCase())}</span>`;
    if (u && u.avatar_url) return `<img src="${esc(u.avatar_url)}" style="width:${size}px;height:${size}px" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` + fbHtml('display:none');
    return fbHtml('');
}

function modLogoHtml(m, size) {
    if (m && m.logo) return `<img src="${esc(m.logo)}" style="width:${size}px;height:${size}px;border-radius:10px;object-fit:cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" alt=""><span class="mod-logo-fallback" style="display:none;width:${size}px;height:${size}px">${esc((m.name || '?').charAt(0))}</span>`;
    return `<span class="mod-logo-fallback" style="width:${size}px;height:${size}px">${esc(((m && m.name) || '?').charAt(0))}</span>`;
}

function renderShell(app) {
    // 侧栏五组：总览 / 商店运营 / 站点与域名 / 开放接口 / 系统
    const groups = [
        ['navGroupMain', [
            ['dash', 'nav.dash', I.dash, true],
            ['activity', 'nav.activity', I.audit, true],
            ['docs', 'nav.docs', I.audit, true],
        ]],
        ['navGroupStore', [
            ['modules', 'nav.modules', I.modules, true],
            ['submit', 'nav.submit', I.plus, true],
            ['claims', 'nav.claims', I.check, true],
        ]],
        ['navGroupSite', [
            ['domains', 'nav.domains', I.globe, true],
        ]],
        ['navGroupOpen', [
            ['clients', 'nav.clients', I.key, true],
            ['tokens', 'nav.tokens', I.key, true],
        ]],
        ['navGroupSys', [
            ['users', 'nav.users', I.users, () => staff()],
            ['audit', 'nav.audit', I.audit, () => staff()],
            ['profile', 'nav.profile', I.profile, true],
        ]],
    ].map(([g, items]) => [g, items.filter(v => typeof v[3] === 'function' ? v[3]() : v[3])]).filter(([, items]) => items.length);

    app.innerHTML = `
    <div class="shell">
        <div class="topbar">
            <div class="brand">${LOGO_IMG(24)}</div>
            <div class="sp"></div>
            <button class="theme-btn" id="cmd-btn" title="${esc(t('cmdTitle'))} (Ctrl+K)">${I.search}</button>
            <button class="theme-btn" id="theme-btn" title="${esc(t('themeToggle'))}">${I.sun}</button>
            <div class="lang-wrap">
                <button class="lang-btn" id="lang-btn">${I.globe}</button>
                <div class="lang-menu" id="lang-menu">${LOCALES.map(l => `<button data-lang="${l}" class="${l === LANG ? 'active' : ''}">${LANG_NAMES[l]}</button>`).join('')}</div>
            </div>
            <div class="user-wrap">
                <div class="user-chip" id="user-chip">${avatarHtml(S.me, 30)}<span class="name">${esc(S.me.display_name || S.me.username)}</span><span class="role-chip">${S.me.role}</span></div>
                <div class="user-menu" id="user-menu">
                    <div class="um-head">
                        ${avatarHtml(S.me, 40)}
                        <div><b>${esc(S.me.display_name || S.me.username)}</b><br><span class="muted">@${esc(S.me.username)}</span></div>
                    </div>
                    <button data-um="profile">${I.profile} ${esc(t('nav.profile'))}</button>
                    <button data-um="logout" class="danger">${I.trash} ${esc(t('logout'))}</button>
                </div>
            </div>
        </div>
        <div class="main">
            <div class="sidebar">
                ${groups.map(([g, items]) => `
                    <div class="nav-group-title">${esc(t(g))}</div>
                    ${items.map(([id, label, icon]) => `<button class="nav-item ${S.view === id ? 'active' : ''}" data-view="${id}"><span class="nav-ico">${icon}</span><span class="lbl">${esc(t(label))}</span></button>`).join('')}`).join('')}
                <div class="foot">ErisPulse Workbench<br><a href="https://github.com/ErisPulse/ErisPulse-Workbench" target="_blank" rel="noopener">GitHub</a></div>
            </div>
            <div class="content" id="view"></div>
        </div>
    </div>`;

    // renderShell 末尾已调 loadView，这里不再重复调用（避免双重表格竞态）
    app.querySelectorAll('.nav-item').forEach(b => b.onclick = async () => { if (!(await confirmLeave())) return; navTo(b.dataset.view); });
    $('#user-chip').onclick = (e) => { e.stopPropagation(); $('#user-menu').classList.toggle('open'); };
    $('#user-menu').querySelector('[data-um="profile"]').onclick = () => navTo('profile');
    $('#user-menu').querySelector('[data-um="logout"]').onclick = () => logout();
    $('#theme-btn').onclick = () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
        localStorage.setItem('wb-theme', dark ? 'light' : 'dark');
    };
    $('#cmd-btn').onclick = () => openPalette();
    const langBtn = $('#lang-btn'), langMenu = $('#lang-menu');
    langBtn.onclick = (e) => { e.stopPropagation(); langMenu.classList.toggle('open'); };
    langMenu.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; localStorage.setItem('wb-lang', LANG); render(); });
    loadView();
}

// ═══ Hash 路由 ═══
// 路由形状：'#/<view>' 与 '#/modules/<type>/<name>'；'#login?next=' 由 boot 兼容处理
const VIEWS = ['dash', 'modules', 'submit', 'users', 'clients', 'audit', 'profile', 'tokens', 'activity', 'claims', 'docs', 'domains'];
function parseHash(h) {
    if (!h || h === '#' || h === '#/') return { view: 'dash', detail: null };
    if (!h.startsWith('#/')) return null;
    const parts = h.slice(2).split('/').map(x => decodeURIComponent(x));
    const view = VIEWS.includes(parts[0]) ? parts[0] : 'dash';
    if (view === 'modules' && parts.length >= 3 && TYPES.includes(parts[1]) && parts[2]) {
        return { view, detail: { type: parts[1], name: parts[2] } };
    }
    return { view, detail: null };
}
const routeHash = (view, detail) => detail ? `#/modules/${detail.type}/${encodeURIComponent(detail.name)}` : '#/' + view;

/** 站内导航：写 hash，由 hashchange 统一应用（侧栏/顶栏不重建） */
function navTo(view) { location.hash = routeHash(view, null); }

let _routeLock = false;
async function onHashChange() {
    if (_routeLock || !S.me) return;
    const r = parseHash(location.hash);
    if (!r) return;
    if (!(await confirmLeave())) {
        _routeLock = true;
        location.hash = routeHash(S.view, S.modDetail ? { type: S.modDetail.type, name: S.modDetail.name } : null);
        _routeLock = false;
        return;
    }
    applyRoute(r);
}

function applyRoute(r) {
    const sameView = S.view === r.view;
    S.view = r.view;
    S.modDetailKey = r.detail;
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === r.view));
    if (r.detail) {
        // 列表数据已就绪时直接开详情；否则 viewModules 在数据就绪后解析深链
        const m = (S.modules || []).find(x => x.type === r.detail.type && x.name === r.detail.name);
        if (sameView && m) { S.modDetail = m; S.modDetailKey = null; viewModuleDetail($('#view')); return; }
        S.modDetail = null;
        loadView();
        return;
    }
    closeModuleDrawer();
    S.modDetail = null;
    loadView();
}

let _lastView = null;
function loadView() {
    const v = $('#view');
    // 重绘后恢复焦点与滚动：搜索输入不丢焦点，列表位置不跳
    const ae = document.activeElement;
    const keepId = ae && ae.id && v.contains(ae) ? ae.id : null;
    const selStart = keepId && typeof ae.selectionStart === 'number' ? ae.selectionStart : null;
    const scrollTop = v.scrollTop;
    const viewChanged = _lastView !== S.view;
    _lastView = S.view;
    if (viewChanged) { v.classList.remove('view-in'); void v.offsetWidth; v.classList.add('view-in'); }
    ({ dash: viewDash, modules: viewModules, submit: viewSubmit, users: viewUsers, clients: viewClients, audit: viewAudit, profile: viewProfile, tokens: viewTokens, activity: viewActivity, claims: viewClaims, docs: viewDocs, domains: viewDomains }[S.view] || viewDash)(v);
    if (keepId) {
        const el = document.getElementById(keepId);
        if (el) {
            el.focus();
            if (selStart != null && el.setSelectionRange) { try { el.setSelectionRange(selStart, selStart); } catch (e) {} }
        }
    } else if (!viewChanged) v.scrollTop = scrollTop;
}

// ═══ 命令面板（Ctrl+K / ⌘K）：导航 + 模块搜索 + 快捷提交 ═══
const CMD_VIEWS = [
    ['dash', 'nav.dash'], ['modules', 'nav.modules'], ['submit', 'nav.submit'], ['claims', 'nav.claims'],
    ['domains', 'nav.domains'], ['clients', 'nav.clients'], ['tokens', 'nav.tokens'],
    ['users', 'nav.users'], ['audit', 'nav.audit'], ['activity', 'nav.activity'], ['docs', 'nav.docs'], ['profile', 'nav.profile'],
];
function openPalette() {
    if (document.getElementById('cmd-palette') || !S.me) return;
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop cmd-backdrop';
    wrap.id = 'cmd-palette';
    wrap.innerHTML = `<div class="cmd-card" role="dialog" aria-modal="true" aria-label="${esc(t('cmdTitle'))}">
        <div class="cmd-input-row">${I.search}<input id="cmd-q" placeholder="${esc(t('cmdPlaceholder'))}" autocomplete="off" spellcheck="false"></div>
        <div class="cmd-list" id="cmd-list" role="listbox"></div>
        <div class="cmd-hint">${esc(t('cmdHint'))}</div>
    </div>`;
    document.body.appendChild(wrap);
    trapFocus(wrap);
    const input = wrap.querySelector('#cmd-q');
    const list = wrap.querySelector('#cmd-list');
    let items = [], active = 0;
    if (!S.modules) api('/api/modules').then(d => { if (!d.error) { S.modules = d.modules || []; renderList(); } }).catch(() => {});
    const close = () => wrap.remove();
    const exec = it => {
        if (!it) return;
        close();
        if (it.kind === 'nav') navTo(it.view);
        else location.hash = routeHash('modules', { type: it.m.type, name: it.m.name });
    };
    const renderList = () => {
        const q = input.value.trim().toLowerCase();
        const navs = CMD_VIEWS
            .filter(([view]) => (view !== 'users' && view !== 'audit') || staff())
            .filter(([, label]) => !q || String(t(label)).toLowerCase().includes(q))
            .map(([view, label]) => ({ kind: 'nav', view, label: t(label) }));
        const mods = (S.modules || [])
            .filter(m => q && (m.name + ' ' + (m.package || '') + ' ' + (m.submitted_by || '')).toLowerCase().includes(q))
            .slice(0, 8)
            .map(m => ({ kind: 'module', m }));
        items = [...navs, ...mods];
        active = Math.min(active, Math.max(0, items.length - 1));
        let html = '';
        if (navs.length) html += `<div class="cmd-group">${esc(t('cmdNavGroup'))}</div>`;
        html += navs.map((it, i) => `<button class="cmd-item ${i === active ? 'on' : ''}" data-cmd="${i}">${esc(it.label)}<span class="cmd-kind">#/${esc(it.view)}</span></button>`).join('');
        if (mods.length) html += `<div class="cmd-group">${esc(t('cmdModulesGroup'))}</div>`;
        html += mods.map((it, k) => {
            const i = navs.length + k;
            return `<button class="cmd-item ${i === active ? 'on' : ''}" data-cmd="${i}">${modLogoHtml(it.m, 20)}<b>${esc(it.m.name)}</b><span class="muted" style="font-size:11px">${esc(typeTag(it.m.type))}</span><span class="cmd-kind">${esc(it.m.package || '')}</span></button>`;
        }).join('');
        if (!items.length) html = `<div class="cmd-empty">${esc(t('cmdEmpty'))}</div>`;
        list.innerHTML = html;
        list.querySelectorAll('[data-cmd]').forEach(b => b.onclick = () => exec(items[+b.dataset.cmd]));
    };
    input.addEventListener('input', () => { active = 0; renderList(); });
    input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, items.length - 1); renderList(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); renderList(); }
        else if (e.key === 'Enter') { e.preventDefault(); exec(items[active]); }
        else if (e.key === 'Escape') close();
    });
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    renderList();
    setTimeout(() => input.focus(), 40);
}
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
});

// ═══ 总览（状态首页：统计瓦片 + 待办卡片 + 快捷入口）═══
// 卡片键与渲染器一一对应；顺序与显隐由 wb-dash-layout 持久化
const DASH_CARD_KEYS = ['stats', 'ops', 'domains', 'claims', 'release', 'entries'];
function dashLayout() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('wb-dash-layout') || 'null'); } catch (e) {}
    const order = saved && Array.isArray(saved.order) ? saved.order.filter(k => DASH_CARD_KEYS.includes(k)) : [];
    for (const k of DASH_CARD_KEYS) if (!order.includes(k)) order.push(k);
    const hidden = saved && Array.isArray(saved.hidden) ? saved.hidden.filter(k => DASH_CARD_KEYS.includes(k)) : [];
    return { order, hidden };
}
function saveDashLayout(layout) { localStorage.setItem('wb-dash-layout', JSON.stringify(layout)); }

async function viewDash(v) {
    v.innerHTML = `
        <div class="dash-hero">
            <div class="dash-hero-text">
                <h2>${esc(t('welcomeMsg')(S.me.display_name || S.me.username))}</h2>
            </div>
            <span style="flex:1"></span>
            <button class="btn ghost sm" id="dash-customize">${esc(t('dashCustomize'))}</button>
        </div>
        <div id="dash-cards"></div>`;
    const wrap = v.querySelector('#dash-cards');
    const layout = dashLayout();
    wrap.innerHTML = layout.order.map(key => `<div class="dash-slot" data-card="${key}" ${layout.hidden.includes(key) ? 'hidden' : ''}><div class="empty">${esc(t('loading'))}</div></div>`).join('');
    const slot = key => wrap.querySelector(`[data-card="${key}"]`);

    // ── 编排：卡片显隐 / 排序，wb-dash-layout 持久化 ──
    let editing = false;
    const CARD_LABEL = { stats: t('dashStats'), ops: t('dashOps'), domains: t('dashDomains'), claims: t('clMy'), release: t('stat.release'), entries: t('dashEntries') };
    const custBtn = v.querySelector('#dash-customize');
    const renderCtls = () => {
        const ly = dashLayout();
        wrap.querySelectorAll('.dash-slot').forEach(el => {
            const key = el.dataset.card;
            el.hidden = ly.hidden.includes(key);
            let bar = el.querySelector('.dash-ctl');
            if (!editing) { if (bar) bar.remove(); return; }
            if (!bar) { bar = document.createElement('div'); bar.className = 'dash-ctl'; el.prepend(bar); }
            const idx = ly.order.indexOf(key);
            bar.innerHTML = `
                <span class="dash-ctl-label">${esc(CARD_LABEL[key] || key)}</span>
                <button class="btn ghost sm" data-ctl="up" ${idx <= 0 ? 'disabled' : ''}>${esc(t('dashUp'))}</button>
                <button class="btn ghost sm" data-ctl="down" ${idx >= ly.order.length - 1 ? 'disabled' : ''}>${esc(t('dashDown'))}</button>
                <button class="btn ghost sm" data-ctl="hide">${esc(t('dashHide'))}</button>`;
            const move = dir => {
                const l = dashLayout();
                const i = l.order.indexOf(key);
                const j = i + dir;
                if (i < 0 || j < 0 || j >= l.order.length) return;
                [l.order[i], l.order[j]] = [l.order[j], l.order[i]];
                saveDashLayout(l);
                applyOrder();
            };
            bar.querySelector('[data-ctl="up"]').onclick = () => move(-1);
            bar.querySelector('[data-ctl="down"]').onclick = () => move(1);
            bar.querySelector('[data-ctl="hide"]').onclick = () => {
                const l = dashLayout();
                if (!l.hidden.includes(key)) l.hidden.push(key);
                saveDashLayout(l);
                renderCtls();
            };
        });
        let chips = wrap.querySelector('.dash-hidden-chips');
        const hiddenKeys = ly.hidden;
        if (!editing || !hiddenKeys.length) { if (chips) chips.remove(); return; }
        if (!chips) { chips = document.createElement('div'); chips.className = 'dash-hidden-chips'; wrap.appendChild(chips); }
        chips.innerHTML = `<span class="muted" style="font-size:12px">${esc(t('dashHidden'))}:</span>` + hiddenKeys.map(k => `<button class="btn ghost sm" data-show="${k}">${esc(CARD_LABEL[k] || k)} · ${esc(t('dashShow'))}</button>`).join('');
        chips.querySelectorAll('[data-show]').forEach(b => b.onclick = () => {
            const l = dashLayout();
            l.hidden = l.hidden.filter(x => x !== b.dataset.show);
            saveDashLayout(l);
            renderCtls();
        });
    };
    const applyOrder = () => {
        const ly = dashLayout();
        for (const k of ly.order) { const el = wrap.querySelector(`[data-card="${k}"]`); if (el) wrap.appendChild(el); }
        renderCtls();
    };
    custBtn.onclick = () => {
        editing = !editing;
        custBtn.textContent = editing ? t('dashDone') : t('dashCustomize');
        wrap.classList.toggle('editing', editing);
        renderCtls();
    };
    renderCtls();

    const [stats, rel, ops, doms, claims, users] = await Promise.all([
        api('/api/modules/stats').catch(() => ({})),
        api('/api/release').catch(() => ({})),
        api('/api/modules/ops').catch(() => ({})),
        api('/api/domains').catch(() => ({})),
        api('/api/modules/claims').catch(() => ({})),
        staff() ? api('/api/admin/users').catch(() => ({})) : Promise.resolve(null),
    ]);

    // 统计瓦片
    const statsEl = slot('stats');
    if (statsEl) {
        if (stats.error) { statsEl.innerHTML = `<div class="card">${errorHtml(stats.message || stats.error)}</div>`; bindRetry(statsEl, () => loadView()); }
        else {
            const tiles = [
                ['modules', I.modules, stats.total ?? '—', t('stat.total'), ''],
                ['modules', I.check, stats.verified ?? '—', t('stat.verified'), ''],
                ['unverified', I.clock, stats.unverified ?? '—', t('stat.unverified'), 'unverified'],
                ...(users && !users.error ? [['users', I.users, (users.users || []).length, t('stat.users'), '']] : []),
            ];
            statsEl.innerHTML = `<div class="stats-row">${tiles.map(([view, icon, num, label, filter]) => `
                <button class="stat" data-stat-go="${view}" data-stat-filter="${filter}">
                    <span class="ico">${icon}</span>
                    <span><b>${esc(num)}</b><span>${esc(label)}</span></span>
                </button>`).join('')}</div>`;
            statsEl.querySelectorAll('[data-stat-go]').forEach(b => b.onclick = () => {
                if (b.dataset.statFilter) S.modFilter = b.dataset.statFilter;
                navTo(b.dataset.statGo);
            });
        }
    }

    // 进行中的操作（pending 投影）
    const opsEl = slot('ops');
    if (opsEl) {
        const pending = (ops.ops || []).filter(o => o.status === 'pending');
        opsEl.innerHTML = `<div class="card"><h3>${I.clock} ${esc(t('dashOps'))}</h3>${pending.length ? pending.map(o => `
            <button class="dash-row" data-op-type="${esc(o.type)}" data-op-name="${esc(o.name)}">
                <b>${esc(o.name)}</b>
                <span class="muted" style="font-size:11px">${esc(typeLabel(o.type))}</span>
                <span class="badge role">${esc((t('opLabel') || {})[o.action] || o.action)}</span>
                <span class="muted dash-row-date">${esc(String(o.created_at || '').slice(0, 10))}</span>
            </button>`).join('') : emptyHtml(I.check, t('dashOpsNone'))}</div>`;
        opsEl.querySelectorAll('[data-op-name]').forEach(b => b.onclick = () => {
            location.hash = routeHash('modules', { type: b.dataset.opType, name: b.dataset.opName });
        });
    }

    // 域名待验证
    const domEl = slot('domains');
    if (domEl) {
        const verifying = (doms.domains || []).filter(d => d.status === 'verifying');
        domEl.innerHTML = `<div class="card"><h3>${I.globe} ${esc(t('dashDomains'))}</h3>${verifying.length ? verifying.map(d => `
            <button class="dash-row" data-dom-go="1">
                <span class="mono">${esc(d.fqdn)}</span>
                <span class="badge unverified">${esc(t('dm.stVerifying'))}</span>
                <span class="muted dash-row-date">${esc(d.module_name || '')}</span>
            </button>`).join('') : emptyHtml(I.globe, t('dm.empty'))}</div>`;
        domEl.querySelectorAll('[data-dom-go]').forEach(b => b.onclick = () => navTo('domains'));
    }

    // 我的认领
    const clEl = slot('claims');
    if (clEl) {
        const mine = claims.claims || [];
        const stBadge = st => st === 'approved' ? `<span class="badge verified">${esc(t('stApproved'))}</span>`
            : st === 'rejected' ? `<span class="badge banned">${esc(t('stRejected'))}</span>`
            : `<span class="badge unverified">${esc(t('clPending'))}</span>`;
        clEl.innerHTML = `<div class="card"><h3>${I.check} ${esc(t('clMy'))}</h3>${mine.length ? mine.map(c => `
            <button class="dash-row" data-claim-type="${esc(c.module_type)}" data-claim-name="${esc(c.module_name)}">
                <b>${esc(c.module_name)}</b>
                <span class="muted" style="font-size:11px">${esc(typeLabel(c.module_type))}</span>
                ${stBadge(c.status)}
                <span class="muted dash-row-date">${esc(String(c.created_at || '').slice(0, 10))}</span>
            </button>`).join('') : emptyHtml(I.inbox, t('clNone'))}</div>`;
        clEl.querySelectorAll('[data-claim-name]').forEach(b => b.onclick = () => {
            location.hash = routeHash('modules', { type: b.dataset.claimType, name: b.dataset.claimName });
        });
    }

    // 最新发布
    const relEl = slot('release');
    if (relEl) {
        const r = rel.release;
        relEl.innerHTML = `<div class="card"><h3>${I.package} ${esc(t('stat.release'))}</h3>${r ? `
            <div class="dash-release">
                <a href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.tag)}</b> ${esc(r.name || '')}</a>
                <span class="muted" style="font-size:11px">${esc(r.date || '')}</span>
            </div>` : emptyHtml(I.package, t('ecEmpty'))}</div>`;
    }

    // 快捷入口
    const entEl = slot('entries');
    if (entEl) {
        const entries = [
            ['modules', 'nav.modules', I.modules],
            ['submit', 'nav.submit', I.plus],
            ['domains', 'nav.domains', I.globe],
            ['activity', 'nav.activity', I.audit],
            ['tokens', 'nav.tokens', I.key],
            ['claims', 'nav.claims', I.check],
            ...staff() ? [
                ['users', 'nav.users', I.users],
                ['clients', 'nav.clients', I.key],
                ['audit', 'nav.audit', I.audit],
            ] : [],
        ];
        entEl.innerHTML = `<div class="entry-grid">${entries.map(([view, label, icon], i) => `
            <button class="entry-card" data-entry="${view}" style="--i:${i}">
                <span class="entry-ico">${icon}</span>
                <span class="entry-title">${esc(t(label))}</span>
                <span class="entry-arrow">${I.ext}</span>
            </button>`).join('')}</div>`;
        entEl.querySelectorAll('[data-entry]').forEach(b => b.onclick = () => navTo(b.dataset.entry));
    }
}

// ═══ 模块列表（搜索走服务端 ?q=，状态/类型筛选与分页在客户端）═══
const MOD_PAGE_SIZE = 25;
async function viewModules(v) {
    const filter = S.modFilter;
    S.modSel = new Set();
    S.modSelectMode = false;
    S.modPage = S.modPage || 0;
    v.innerHTML = `<div class="page-title">${esc(t('nav.modules'))}</div><div class="page-desc">${esc(t('modulesDesc'))}</div>
        <div class="list-toolbar">
            <div class="search-box">${I.search}<input id="mod-q" value="${esc(S.modSearch || '')}" placeholder="${esc(t('search'))}"></div>
            <div class="filter-pills">
                ${['all', 'unverified', 'mine'].map(f => `<button class="pill ${filter === f ? 'active' : ''}" data-filter="${f}">${esc(t('filter' + f.charAt(0).toUpperCase() + f.slice(1)))}</button>`).join('')}
            </div>
            <div class="filter-pills">
                ${['all', ...TYPES].map(ty => `<button class="pill ${(S.modTypeFilter || 'all') === ty ? 'active' : ''}" data-typefilter="${ty}">${esc(ty === 'all' ? t('filterTypeAll') : typeLabel(ty))}</button>`).join('')}
            </div>
            <span style="flex:1"></span>
            <span class="toolbar-actions">
                <button class="btn sm ghost" id="sel-mode">${I.check.replace('<svg', '<svg style="width:13px;height:13px"')} ${esc(t('selectMode'))}</button>
                <button class="btn sm" id="go-submit">${I.plus.replace('<svg', '<svg style="width:13px;height:13px"')} ${esc(t('newModule'))}</button>
            </span>
        </div>
        <div class="batch-bar" id="batch-bar" hidden>
            <span class="batch-count" id="batch-count"></span>
            <button class="btn sm ok" id="batch-verify">${esc(t('batchVerify'))}</button>
            <button class="btn sm ghost" id="batch-unverify">${esc(t('batchUnverify'))}</button>
            <button class="btn sm danger" id="batch-del">${esc(t('batchDelete'))}</button>
            <button class="btn sm ghost" id="batch-clear">${esc(t('cancel'))}</button>
        </div>
        <div class="card" style="padding:0;overflow:hidden"><table id="mod-table">${skeletonRows(4)}</table></div>
        <div class="pager" id="mod-pager" hidden></div>`;

    v.querySelector('#go-submit').onclick = () => navTo('submit');
    // 筛选只重绘行，不重建工具栏（搜索框保持焦点）
    v.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => {
        S.modFilter = b.dataset.filter; S.modPage = 0;
        v.querySelectorAll('[data-filter]').forEach(x => x.classList.toggle('active', x === b));
        renderModRows(v);
    });
    v.querySelectorAll('[data-typefilter]').forEach(b => b.onclick = () => {
        S.modTypeFilter = b.dataset.typefilter; S.modPage = 0;
        v.querySelectorAll('[data-typefilter]').forEach(x => x.classList.toggle('active', x === b));
        renderModRows(v);
    });
    const qInput = v.querySelector('#mod-q');
    let qTimer = null;
    const serverSearch = async () => {
        const q = (S.modSearch || '').trim();
        const d = await api('/api/modules' + (q ? '?q=' + encodeURIComponent(q) : '')).catch(() => ({}));
        if (d.error) return toast(d.message || d.error, 1);
        S.modules = d.modules || [];
        S.modPage = 0;
        renderModRows(v);
    };
    qInput.oninput = () => {
        S.modSearch = qInput.value;
        renderModRows(v);   // 客户端即时过滤，服务端结果到达后刷新
        clearTimeout(qTimer);
        qTimer = setTimeout(serverSearch, 300);
    };
    qInput.onkeydown = (e) => { if (e.key === 'Enter') { clearTimeout(qTimer); serverSearch(); } };
    $('#sel-mode').onclick = () => { S.modSelectMode = !S.modSelectMode; S.modSel.clear(); renderModRows(v); };

    $('#batch-verify').onclick = () => runBatch('verify');
    $('#batch-unverify').onclick = () => runBatch('unverify');
    $('#batch-del').onclick = () => runBatch('delete');
    $('#batch-clear').onclick = () => { S.modSel.clear(); S.modSelectMode = false; renderModRows(v); };

    const data = await api('/api/modules' + ((S.modSearch || '').trim() ? '?q=' + encodeURIComponent(S.modSearch.trim()) : ''));
    if (data.error) {
        v.querySelector('#mod-table').innerHTML = `<tbody><tr><td colspan="4">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
        bindRetry(v, () => loadView());
        return;
    }
    S.modules = data.modules || [];
    renderModRows(v);
    if (S.modDetailKey) {
        const k = S.modDetailKey;
        S.modDetailKey = null;
        const m = S.modules.find(x => x.type === k.type && x.name === k.name);
        if (m) { S.modDetail = m; viewModuleDetail(v); return; }
        toast(t('noResults'), 1);
        location.hash = '#/modules';
    }
}

// 批量操作：一次 2FA + 一次 dispatch；完成后重新拉取（服务端按 pending 投影目标状态）
async function runBatch(action) {
    const items = [...(S.modSel || [])].map(k => {
        const i = k.indexOf('|');
        return { name: k.slice(0, i), type: k.slice(i + 1) };
    });
    if (!items.length) return;
    if (action === 'delete' && !(await uiConfirm(t('confirmDelete')))) return;
    const d = await withTotp(code => api('/api/modules/batch', { method: 'POST', body: JSON.stringify({ action, items, totp_code: code || undefined }) }));
    if (d.cancelled) return;
    if (d.error) return toast(d.message || d.error, 1);
    toast(t('batchDone')(d.count));
    S.modSel.clear();
    loadView();
}

function renderModRows(v) {
    const q = (S.modSearch || '').toLowerCase();
    let ms = S.modules || [];
    if (S.modFilter === 'unverified') ms = ms.filter(m => !m.verified);
    if (S.modFilter === 'mine') ms = ms.filter(m => m.mine);
    if (S.modTypeFilter && S.modTypeFilter !== 'all') ms = ms.filter(m => m.type === S.modTypeFilter);
    if (q) ms = ms.filter(m => (m.name + ' ' + m.submitted_by + ' ' + m.package).toLowerCase().includes(q));
    const total = ms.length;
    const pages = Math.max(1, Math.ceil(total / MOD_PAGE_SIZE));
    S.modPage = Math.min(Math.max(0, S.modPage || 0), pages - 1);
    const start = S.modPage * MOD_PAGE_SIZE;
    const pageMs = ms.slice(start, start + MOD_PAGE_SIZE);
    if (!S.modSel) S.modSel = new Set();
    const selMode = !!S.modSelectMode;
    const cols = selMode ? 5 : 4;

    v.querySelector('#mod-table').innerHTML = `<thead><tr>
        ${selMode ? `<th style="width:34px;padding-left:14px"><input type="checkbox" id="mod-all" title="${esc(t('selectAll'))}"></th>` : ''}
        <th ${selMode ? '' : 'style="padding-left:20px"'}>${esc(t('name'))}</th><th>${esc(t('status'))}</th><th>${esc(t('submitter'))}</th><th style="padding-right:20px"></th>
    </tr></thead><tbody>${(pageMs.length ? pageMs.map(m => {
        const key = m.name + '|' + m.type;
        const sel = S.modSel.has(key), busy = !!m.pending;
        return `<tr class="mod-row ${sel ? 'selected' : ''} ${selMode ? 'with-sel' : ''}" data-open="${esc(m.name)}" data-otype="${esc(m.type)}" tabindex="0">
        ${selMode ? `<td class="c-sel"><input type="checkbox" class="mod-sel" data-key="${esc(key)}" ${sel ? 'checked' : ''}></td>` : ''}
        <td class="c-name" ${selMode ? '' : 'style="padding-left:20px"'}><div style="display:flex;align-items:center;gap:12px">
            ${modLogoHtml(m, 38)}
            <div><b>${esc(m.name)}</b> <span class="muted" style="font-size:11px">${esc(typeTag(m.type))}${m.official ? ' · ' + esc(t('official')) : ''}</span>
            <br><span class="muted" style="font-size:11px">${esc((m.description || '').split('|')[0].trim().slice(0, 46))}</span></div>
        </div></td>
        <td class="c-status">${m.verified ? `<span class="badge verified">${esc(t('verified'))}</span>` : `<span class="badge unverified">${esc(t('unverified'))}</span>`}${m.mine ? ` <span class="badge role">${esc(t('mine'))}</span>` : ''}${busy ? ` <span class="badge ${m.pending.status === 'stale' ? 'unverified' : 'role'}">${esc(((t('opLabel') || {})[m.pending.action] || m.pending.action) + ' ' + (m.pending.status === 'stale' ? t('opStale') : t('opPending')))}</span>` : ''}</td>
        <td class="c-sub muted">${esc(m.submitted_by || '—')}</td>
        <td class="c-act" style="padding-right:20px;text-align:right;white-space:nowrap">
            ${staff() && !m.verified && !busy ? `<button class="btn sm ok" data-verify="${esc(m.name)}" data-vtype="${esc(m.type)}">${esc(t('verify'))}</button>` : ''}
            ${I.ext.replace('<svg', '<svg style="width:14px;height:14px;opacity:.5;vertical-align:middle"')}
        </td>
    </tr>`;
    }).join('') : `<tr><td colspan="${cols}">${emptyHtml(I.inbox, q || S.modFilter !== 'all' ? t('noResults') : t('emptyList'))}</td></tr>`)}</tbody>`;

    renderPager(v.querySelector('#mod-pager'), total, start, pageMs.length, S.modPage, pages, p => { S.modPage = p; renderModRows(v); });
    const all = v.querySelector('#mod-all');
    const visibleKeys = pageMs.map(m => m.name + '|' + m.type);
    if (all) {
        all.checked = visibleKeys.length > 0 && visibleKeys.every(k => S.modSel.has(k));
        all.onchange = () => {
            if (all.checked) visibleKeys.forEach(k => S.modSel.add(k));
            else S.modSel.clear();
            renderModRows(v);
        };
    }
    const bar = v.querySelector('#batch-bar');
    if (bar) {
        bar.hidden = !selMode;
        if (selMode) {
            v.querySelector('#batch-count').textContent = t('batchSelected')(S.modSel.size);
            v.querySelector('#batch-verify').hidden = !staff();
            v.querySelector('#batch-unverify').hidden = !staff();
        }
    }

    // 详情按 type+name 定位：同名条目在不同类型下互不串扰；行键盘可达（Tab 聚焦 + Enter 打开）
    const find = (n, ty) => S.modules.find(m => m.name === n && m.type === ty);
    v.querySelectorAll('.mod-row').forEach(r => {
        const open = () => { location.hash = routeHash('modules', { type: r.dataset.otype, name: r.dataset.open }); };
        r.onclick = (e) => {
            if (e.target.closest('button') || e.target.closest('input')) return;
            open();
        };
        r.onkeydown = (e) => {
            if (e.target !== r) return;
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        };
    });
    v.querySelectorAll('.mod-sel').forEach(cb => cb.onclick = (e) => {
        e.stopPropagation();
        if (cb.checked) S.modSel.add(cb.dataset.key); else S.modSel.delete(cb.dataset.key);
        renderModRows(v);
    });
    v.querySelectorAll('[data-verify]').forEach(b => b.onclick = async (e) => {
        e.stopPropagation();
        const m = find(b.dataset.verify, b.dataset.vtype);
        const d = await withTotp(code => api('/api/modules/manage', { method: 'POST', body: JSON.stringify({ action: 'verify', name: m.name, type: m.type, verified: true, totp_code: code || undefined }) }));
        if (d.cancelled) return;
        if (d.error) return toast(d.message || d.error, 1);
        toast(t('dispatched'));
        loadView();   // 重新拉取：pending 投影让目标状态在刷新后依然可见
    });
}

// ═══ 托管域名（plugin-<label>.erisdev.com：git 分支 / 重定向 / 自有服务器）═══
// API 返回机读 reason（蛇形键）→ 前端查 i18n 字典，缺失时回退英文 message。
// 模块/域名/令牌/应用等全部写操作的错误提示共用，须位于模块顶层。
const DM_REASON_MAP = { label_invalid: 'rLabelInvalid', label_reserved: 'rLabelReserved', label_taken: 'rLabelTaken', limit_module: 'rLimitModule', limit_user: 'rLimitUser', not_owner: 'rNotOwner', bad_repo: 'rBadRepo', bad_branch: 'rBadBranch', bad_target: 'rBadTarget', bad_dns_value: 'rBadDnsValue', verify_failed: 'rVerifyFailed', disabled_domain: 'rDisabled', zip_size: 'rZipSize', zip_bad: 'rZipBad', no_index: 'rNoIndex', storage_limit: 'rStorage' };
const dmErr = (d, fb) => { const v = d && d.reason && DM_REASON_MAP[d.reason] && t('dm.' + DM_REASON_MAP[d.reason]); return (v && v !== 'dm.' + DM_REASON_MAP[d.reason]) ? v : (d.message || d.error || fb); };

async function viewDomains(v) {
    const dm = k => t('dm.' + k);
    v.innerHTML = `<div class="page-title">${esc(t('nav.domains'))}</div><div class="page-desc">${esc(dm('desc'))}</div>
        <div class="card" style="max-width:860px">
            <h3>${esc(dm('apply'))}</h3>
            <div class="grid-2">
                <div class="field"><label>${esc(dm('module'))} *</label><select id="dm-module"></select><div class="hint">${esc(dm('mineOnly'))}</div></div>
                <div class="field"><label>${esc(dm('mode'))}</label><select id="dm-mode">
                    <option value="git">${esc(dm('modeGit'))}</option>
                    ${staff() ? `<option value="upload">${esc(dm('modeUpload'))}</option>` : ''}
                    <option value="redirect">${esc(dm('modeRedirect'))}</option>
                    <option value="dns">${esc(dm('modeDns'))}</option>
                </select><div class="hint" id="dm-mode-hint"></div></div>
            </div>
            <div class="field"><label>${esc(dm('label'))} *</label>
                <div style="display:flex;gap:6px;align-items:baseline">
                    <span class="mono muted" style="font-size:13px;flex:none">plugin-</span>
                    <input id="dm-label" placeholder="mybot" style="max-width:220px" autocomplete="off" spellcheck="false">
                    <span class="muted" style="font-size:12px">.erisdev.com</span>
                </div>
                <div class="hint" id="dm-label-hint"></div>
                <label style="display:flex;gap:6px;align-items:center;font-size:12.5px;color:var(--tx-s);cursor:pointer;user-select:none;margin-top:4px">
                    <input type="checkbox" id="dm-public" checked> ${esc(dm('publicList'))}
                </label>
            </div>
            <div id="dm-git-fields">
                <div class="grid-2">
                    <div class="field"><label>${esc(dm('platform'))} *</label><select id="dm-platform">
                        <option value="github">GitHub</option>
                        <option value="codeberg">Codeberg</option>
                        <option value="gitea">Gitea / Forgejo</option>
                        <option value="gitlab">GitLab</option>
                    </select><div class="hint" id="dm-platform-hint"></div></div>
                    <div class="field"><label>${esc(dm('branch'))} *</label><input id="dm-branch" placeholder="ep-site" autocomplete="off" spellcheck="false"></div>
                </div>
                <div class="field"><label>${esc(dm('repo'))} *</label><input id="dm-repo" placeholder="https://github.com/owner/repo" autocomplete="off" spellcheck="false"></div>
            </div>
            <div id="dm-redirect-fields" hidden>
                <div class="field"><label>${esc(dm('target'))} *</label><input id="dm-target" placeholder="https://example.com/docs" autocomplete="off" spellcheck="false"></div>
            </div>
            <div id="dm-dns-fields" hidden>
                <div class="grid-2">
                    <div class="field"><label>${esc(dm('dnsType'))} *</label><select id="dm-dns-type"><option>CNAME</option><option>A</option><option>AAAA</option></select></div>
                    <div class="field"><label>${esc(dm('dnsValue'))} *</label><input id="dm-dns-value" placeholder="origin.example.com / 203.0.113.10" autocomplete="off" spellcheck="false"></div>
                </div>
                <div class="hint">${esc(dm('hintDnsServe'))}</div>
            </div>
            <div id="dm-upload-fields" hidden>
                <div class="field"><label>${esc(dm('pickZip'))} *</label>
                    <div style="display:flex;gap:8px;align-items:center">
                        <label class="btn ghost sm" style="cursor:pointer">${esc(dm('chooseFile'))}<input type="file" id="dm-zip" accept=".zip" hidden></label>
                        <span class="muted" id="dm-zip-name" style="font-size:12px"></span>
                    </div>
                    <div class="hint">${esc(dm('hintUpload'))}</div>
                </div>
            </div>
            <div style="display:flex;justify-content:flex-end">
                <button class="btn" id="dm-submit" style="min-width:140px">${esc(dm('submit'))}</button>
            </div>
        </div>
        <div class="card" style="max-width:860px">
            <h3 style="display:flex;justify-content:space-between;align-items:center">${esc(dm('list'))}
                <span style="display:flex;gap:10px;align-items:center;font-weight:400">
                    <span class="muted" id="dm-limits" style="font-size:12px"></span>
                    ${staff() ? `<button class="btn ghost sm" id="dm-all">${esc(dm('allDomains'))}</button>` : ''}
                </span>
            </h3>
            <div id="dm-list"></div>
        </div>`;

    // ── 数据加载：我的域名 + 我的模块（表单下拉用）──
    const [domData, modData] = await Promise.all([
        api('/api/domains' + (staff() && S.domAll ? '?all=1' : '')).catch(() => ({})),
        api('/api/modules').catch(() => ({})),
    ]);
    const domains = domData.domains || [];
    const limEl = $('#dm-limits');
    if (domData.limits && limEl) limEl.textContent = dm('limits')(domData.limits.per_module, domData.limits.per_user);
    const myMods = (modData.modules || []).filter(x => x.mine);
    const sel = $('#dm-module');
    sel.innerHTML = myMods.length
        ? myMods.map(m => `<option value="${esc(m.type + ':' + esc(m.name))}">${esc(m.name)} (${esc(typeLabel(m.type))})</option>`).join('')
        : `<option value="">—</option>`;

    // ── 模块详情「申请域名」入口的预填 ──
    if (S.domApply) {
        const pre = S.domApply;
        S.domApply = null;
        const opt = [...sel.options].find(o => o.value === pre.type + ':' + pre.name);
        if (opt) sel.value = opt.value;
        if (pre.repo) $('#dm-repo').value = pre.repo;
    }

    // ── 选择模块后自动填充仓库（平台/地址取模块登记 repository，分支默认 ep-site）──
    const fillRepoFromModule = () => {
        const [type, name] = sel.value.split(':');
        const m = myMods.find(x => x.type === type && x.name === name);
        const parsed = m && m.repository ? parseRepo(m.repository) : null;
        if (!parsed) return;
        $('#dm-platform').value = parsed.host === 'github.com' ? 'github' : 'codeberg';
        $('#dm-repo').value = 'https://' + parsed.host + '/' + parsed.owner + '/' + parsed.repo;
        if (!$('#dm-branch').value.trim()) $('#dm-branch').value = 'ep-site';
        $('#dm-platform')._niceRefresh && $('#dm-platform')._niceRefresh();
        syncPlatform();
    };
    // ── 模式切换：字段显隐 + 提示 ──
    const syncMode = () => {
        const mode = $('#dm-mode').value;
        $('#dm-git-fields').hidden = mode !== 'git';
        $('#dm-redirect-fields').hidden = mode !== 'redirect';
        $('#dm-dns-fields').hidden = mode !== 'dns';
        $('#dm-upload-fields').hidden = mode !== 'upload';
        $('#dm-mode-hint').textContent = mode === 'git' ? dm('hintGit') : mode === 'upload' ? dm('hintUpload') : mode === 'redirect' ? dm('hintRedirect') : dm('hintDns');
    };
    $('#dm-mode').onchange = syncMode;
    syncMode();

    // ── 仓库平台：占位符与自建实例提示联动 ──
    const REPO_PH = { github: 'https://github.com/owner/repo', codeberg: 'https://codeberg.org/owner/repo', gitea: 'https://git.example.com/owner/repo', gitlab: 'https://gitlab.example.com/owner/repo' };
    const syncPlatform = () => {
        const p = $('#dm-platform').value;
        $('#dm-repo').placeholder = REPO_PH[p];
        $('#dm-platform-hint').textContent = (p === 'gitea' || p === 'gitlab') ? dm('hintSelfHost') : '';
    };
    $('#dm-platform').onchange = syncPlatform;
    syncPlatform();
    niceSelectify(v);
    sel.addEventListener('change', fillRepoFromModule);
    fillRepoFromModule();
    $('#dm-zip').onchange = () => { const f = $('#dm-zip').files[0]; $('#dm-zip-name').textContent = f ? f.name : ''; };

    // ── 前缀即时可用性（防抖查询服务端）──
    let checkTimer = null;
    const setHint = (text, ok) => { const h = $('#dm-label-hint'); h.textContent = text; h.style.color = ok ? 'var(--accent)' : 'var(--er-c)'; };
    $('#dm-label').addEventListener('input', () => {
        clearTimeout(checkTimer);
        const val = $('#dm-label').value.trim().toLowerCase();
        if (!val) return setHint('', true);
        if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(val)) return setHint(dm('errLabel'), false);
        checkTimer = setTimeout(async () => {
            const d = await api('/api/domains/check?label=' + encodeURIComponent(val)).catch(() => ({}));
            if (d.available) setHint(dm('labelAvail')(val), true);
            else setHint(dmErr(d, dm('errLabel')), false);
        }, 350);
    });

    // ── 提交 ──
    $('#dm-submit').onclick = () => busy($('#dm-submit'), async () => {
        const [type, name] = sel.value.split(':');
        if (!name) return toast(dm('mineOnly'), 1);
        const mode = $('#dm-mode').value;
        const label = $('#dm-label').value.trim().toLowerCase();
        if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) return toast(dm('errLabel'), 1);
        const body = { module_name: name, module_type: type, mode, label };
        if (mode === 'git') {
            const repo = $('#dm-repo').value.trim();
            const branch = $('#dm-branch').value.trim();
            if (!/^https:\/\/[\w.-]+(:\d{1,5})?(\/[\w.-]+){2}\/?$/.test(repo)) return toast(dm('errRepo'), 1);
            if (!branch || /[^\w.\-/]/.test(branch)) return toast(dm('errBranch'), 1);
            body.platform = $('#dm-platform').value;
            body.repo = repo;
            body.branch = branch;
        } else if (mode === 'redirect') {
            const target = $('#dm-target').value.trim();
            if (!/^https:\/\/[^\s]+$/.test(target)) return toast(dm('errTarget'), 1);
            body.target_url = target;
        } else if (mode === 'upload') {
            const f = $('#dm-zip').files[0];
            if (!f) return toast(dm('pickZip'), 1);
            if (f.size > 5 * 1024 * 1024) return toast(dm('errZipSize'), 1);
        } else {
            body.dns_type = $('#dm-dns-type').value;
            const val = $('#dm-dns-value').value.trim();
            if (!val) return toast(dm('errDnsValue'), 1);
            body.dns_value = val;
        }
        const d = await withTotp(code => {
            const isPublic = $('#dm-public').checked;
            if (mode === 'upload') {
                const fd = new FormData();
                fd.append('module_name', body.module_name);
                fd.append('module_type', body.module_type);
                fd.append('label', body.label);
                if (!isPublic) fd.append('public', '0');
                if (code) fd.append('totp_code', code);
                fd.append('file', $('#dm-zip').files[0]);
                return api('/api/domains', { method: 'POST', body: fd });
            }
            const payload = { ...body, public: isPublic };
            if (code) payload.totp_code = code;
            return api('/api/domains', { method: 'POST', body: JSON.stringify(payload) });
        });
        if (d.cancelled) return;
        if (d.error) return toast(dmErr(d), 1);
        toast(d.status === 'active' ? dm('okActive')(d.fqdn) : dm('applied'));
        loadView();
    });

    // ── 列表渲染（验证面板内嵌在对应域名卡片里）──
    const statusBadge = st => {
        const map = { active: ['', 'stActive'], verifying: ['unverified', 'stVerifying'], paused: ['role', 'stPaused'], disabled: ['banned', 'stDisabled'] };
        const [cls, key] = map[st] || ['', st];
        return `<span class="badge ${cls}">${esc(dm(key))}</span>`;
    };
    const modeLabel = m => m === 'git' ? dm('modeGit') : m === 'redirect' ? dm('modeRedirect') : m === 'upload' ? dm('modeUpload') : dm('modeDns');
    // 卡片目标源：redirect=目标 URL；dns=记录；git=仓库@分支；upload=体积
    const rowTargetText = r => r.mode === 'redirect' ? (r.target_url || '') 
        : r.mode === 'dns' ? [r.dns_type, r.dns_value].filter(Boolean).join(' ')
        : r.mode === 'git' ? [r.git_repo, r.git_branch].filter(Boolean).join('@')
        : r.mode === 'upload' && r.r2_bytes ? Math.round(r.r2_bytes / 1024) + 'KB' : '';
    const listEl = $('#dm-list');
    const allBtn = $('#dm-all');
    if (allBtn) allBtn.onclick = () => { S.domAll = !S.domAll; loadView(); };
    if (!domains.length) {
        listEl.innerHTML = emptyHtml(I.inbox, dm('empty'));
        return;
    }
    listEl.innerHTML = domains.map(row => {
        const verifying = row.status === 'verifying' && row.mode !== 'redirect';
        return `<div class="dm-item" style="border:1px solid var(--bd);border-radius:12px;padding:14px 16px;margin-bottom:10px">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <a href="https://${esc(row.fqdn)}" target="_blank" rel="noopener" class="mono" style="font-weight:600;font-size:14px;color:inherit">${esc(row.fqdn)}</a>
                ${statusBadge(row.status)}
                ${row.public === 0 ? `<span class="badge">${esc(dm('notPublic'))}</span>` : ''}
                <span class="muted" style="font-size:12px">${esc(modeLabel(row.mode))} · ${esc(row.module_name)} (${esc(typeLabel(row.module_type))})${staff() && domData.all && row.owner_username ? ' · @' + esc(row.owner_username) : ''}</span>
                ${rowTargetText(row) ? `<span class="mono muted" style="font-size:11px;max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(rowTargetText(row))}</span>` : ''}
                <span style="flex:1"></span>
                ${row.mode === 'upload' && row.status !== 'disabled' ? `<button class="btn ghost sm" data-dm-reup="${esc(row.label)}">${esc(dm('reupload'))}</button><input type="file" accept=".zip" hidden data-dm-file="${esc(row.label)}">` : ''}
                ${row.status === 'active' || row.status === 'paused' ? `<button class="btn ghost sm" data-dm-act="pause" data-fqdn="${esc(row.label)}">${esc(row.status === 'active' ? dm('pause') : dm('resume'))}</button>` : ''}
                ${row.status !== 'disabled' ? `<button class="btn ghost sm danger" data-dm-act="delete" data-fqdn="${esc(row.label)}">${esc(t('del'))}</button>` : ''}
            </div>
            ${verifying ? `<div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--bd)">
                <b style="font-size:13px">${esc(dm('verifyTitle'))}</b>
                <div class="muted" style="font-size:12px;margin:6px 0">${esc(row.mode === 'git' ? dm('verifyGit') : dm('verifyDns'))} ${esc(dm('verifyExpire'))}</div>
                ${row.mode === 'dns' ? `<div class="mono muted" style="font-size:12px;margin-bottom:6px">https://${esc(row.fqdn)}/.well-known/erisdev-verify.txt</div>` : ''}
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <code class="mono" style="background:var(--accent-soft);padding:4px 10px;border-radius:8px;user-select:all">${esc(row.verify_code)}</code>
                    <button class="btn ghost sm" data-dm-copy="${esc(row.verify_code)}">${esc(t('copy'))}</button>
                    <button class="btn sm" data-dm-act="verify" data-fqdn="${esc(row.label)}">${esc(dm('verifyBtn'))}</button>
                </div>
            </div>` : ''}
        </div>`;
    }).join('');

    const reload = () => loadView();
    listEl.querySelectorAll('[data-dm-reup]').forEach(b => b.onclick = () => {
        const fp = listEl.querySelector('[data-dm-file="' + b.dataset.reup + '"]');
        if (fp) fp.click();
    });
    listEl.querySelectorAll('[data-dm-file]').forEach(inp => inp.onchange = () => busy(inp, async () => {
        const f = inp.files[0];
        if (!f) return;
        if (f.size > 5 * 1024 * 1024) return toast(dm('errZipSize'), 1);
        const fd = new FormData();
        fd.append('file', f);
        const d = await withTotp(code => {
            if (code) fd.append('totp_code', code);
            return api('/api/domains/' + inp.dataset.dmFile + '/reupload', { method: 'POST', body: fd });
        });
        if (d.cancelled) return;
        if (d.error) return toast(dmErr(d), 1);
        toast(t('saved'));
        reload();
    }));
    listEl.querySelectorAll('[data-dm-copy]').forEach(b => b.onclick = () => {
        navigator.clipboard.writeText(b.dataset.dmCopy).then(() => toast(t('tkCopied'))).catch(() => {});
    });
    listEl.querySelectorAll('[data-dm-act="verify"]').forEach(b => b.onclick = () => busy(b, async () => {
        const d = await api('/api/domains/' + b.dataset.fqdn + '/verify', { method: 'POST', body: '{}' });
        if (d.error) return toast(dmErr(d), 1);
        toast(d.status === 'reviewing' ? t('clSubmitted') : dm('verifyOk'));
        reload();
    }));
    listEl.querySelectorAll('[data-dm-act="pause"]').forEach(b => b.onclick = async () => {
        const row = domains.find(r => r.label === b.dataset.fqdn);
        const action = row && row.status === 'active' ? 'pause' : 'resume';
        const d = await withTotp(code => api('/api/domains/' + b.dataset.fqdn + '/manage', { method: 'POST', body: JSON.stringify({ action, totp_code: code || undefined }) }));
        if (d.cancelled) return;
        d.error ? toast(dmErr(d), 1) : reload();
    });
    listEl.querySelectorAll('[data-dm-act="delete"]').forEach(b => b.onclick = async () => {
        if (!(await uiConfirm(t('confirmDelete')))) return;
        const d = await withTotp(code => api('/api/domains/' + b.dataset.fqdn + '/manage', { method: 'POST', body: JSON.stringify({ action: 'delete', totp_code: code || undefined }) }));
        if (d.cancelled) return;
        d.error ? toast(dmErr(d), 1) : reload();
    });
}

// ═══ 模块详情（右侧抽屉：列表保持上下文，审核动作集中在抽屉内）═══
function closeModuleDrawer() {
    const d = document.getElementById('mod-drawer');
    if (d) d.remove();
    const b = document.getElementById('mod-drawer-backdrop');
    if (b) b.remove();
}
function viewModuleDetail(v) {
    const m = S.modDetail;
    if (!m) return viewModules(v);
    const cats = t('cat');
    const LANGS8 = ['zh', 'zh-TW', 'en', 'ja', 'ru', 'ko', 'ms', 'pt-br'];
    const canManage = m.mine || staff();
    closeModuleDrawer();
    const backdrop = document.createElement('div');
    backdrop.className = 'drawer-backdrop';
    backdrop.id = 'mod-drawer-backdrop';
    const drawer = document.createElement('div');
    drawer.className = 'drawer';
    drawer.id = 'mod-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    trapFocus(drawer);
    backdrop.onclick = () => { location.hash = '#/modules'; };
    v = drawer;
    v.innerHTML = `
        <div class="drawer-top">
            <button class="btn ghost sm" id="mod-back">${I.back.replace('<svg', '<svg style="width:13px;height:13px"')} ${esc(t('close'))}</button>
        </div>
        <div class="mod-head">
            ${modLogoHtml(m, 64)}
            <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                    <span style="font-size:22px;font-weight:700;letter-spacing:-.02em">${esc(m.name)}</span>
                    <span class="badge ${m.verified ? 'verified' : 'unverified'}">${m.verified ? esc(t('verified')) : esc(t('unverified'))}</span>
                    ${m.official ? `<span class="badge role">${esc(t('official'))}</span>` : ''}
                    ${m.mine ? `<span class="badge role">${esc(t('mine'))}</span>` : ''}
                </div>
                <div class="muted" style="font-size:12px;margin-top:4px">${esc(m.package || '')} · ${esc(typeLabel(m.type))} · ${esc(m.submitted_by || '')}</div>
            </div>
            <div class="mod-actions">
                ${m.repository ? `<a class="btn ghost sm" href="${esc(m.repository)}" target="_blank" rel="noopener">${I.ext.replace('<svg', '<svg style="width:13px;height:13px"')} GitHub</a>` : ''}
                ${canManage ? `<button class="btn sm ghost" id="md-domain">${I.globe.replace('<svg', '<svg style="width:13px;height:13px"')} ${esc(t('nav.domains'))}</button>` : ''}
                ${staff() ? `<button class="btn sm ${m.verified ? 'ghost' : 'ok'}" id="md-verify">${m.verified ? esc(t('revoke')) : esc(t('verify'))}</button>` : ''}
                ${canManage ? `<button class="btn sm danger" id="md-del">${I.trash.replace('<svg', '<svg style="width:13px;height:13px"')} ${esc(t('del'))}</button>` : ''}
                ${!canManage ? `<button class="btn sm ghost" id="md-claim">${esc(t('clClaim'))}</button>` : ''}
            </div>
        </div>
        ${!canManage ? `<div class="card" id="md-claim-box" hidden><h3>${esc(t('clClaim'))}</h3>
            <div class="field"><label>${esc(t('clReason'))}</label><textarea id="md-claim-reason" rows="2"></textarea></div>
            <button class="btn" id="md-claim-submit">${esc(t('clSubmit'))}</button>
        </div>` : ''}
        ${canManage ? `
        <div class="card"><h3>${esc(t('basic'))}</h3>
            <div class="grid-2">
                <div class="field"><label>${esc(t('fPackage'))}</label><input id="md-package" value="${esc(m.package || '')}"></div>
                <div class="field"><label>${esc(t('fAuthor'))}</label><input id="md-author" value="${esc(m.author || '')}"></div>
            </div>
            <div class="field"><label>${esc(t('fDesc'))}</label><textarea id="md-desc" rows="3">${esc(m.description || '')}</textarea></div>
            <div class="field"><label>${esc(t('fRepo'))}</label><input id="md-repo" value="${esc(m.repository || '')}"></div>
        </div>
        <div class="card"><h3>${esc(t('catTags'))}</h3>
            <div class="grid-2">
                <div class="field"><label>${esc(t('fCategory'))}</label><select id="md-cat">${Object.entries(cats).map(([id, name]) => `<option value="${id}" ${+m.category === +id ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></div>
                <div class="field"><label>${esc(t('fMinSdk'))}</label><input id="md-minsdk" value="${esc(m.min_sdk_version || '')}" placeholder=">=2.7.0"></div>
            </div>
            <div class="field"><label>${esc(t('fTags'))}</label><input id="md-tags" value="${esc((m.tags || []).join(', '))}"></div>
            <div class="field"><label>${esc(t('fI18n'))}</label>
                <div style="display:flex;gap:6px;flex-wrap:wrap">${LANGS8.map(lg => `<button type="button" data-lg="${lg}" class="pill ${(m.i18n || []).includes(lg) ? 'active' : ''}">${lg}</button>`).join('')}</div>
            </div>
        </div>
        <div class="card"><h3>${esc(t('logoSection'))}</h3>
            <div style="display:flex;gap:16px;align-items:flex-start">
                <div style="text-align:center">
                    <div id="md-logo-live">${modLogoHtml(m, 72)}</div>
                    <div class="muted" style="font-size:10px;margin-top:6px">${esc(t('logoPreview'))}</div>
                </div>
                <div style="flex:1">
                    <div class="field"><label>${esc(t('fLogo'))}</label><input id="md-logo" value="${esc((m.logo || '').startsWith('data:') ? '' : m.logo || '')}" placeholder="https://…"></div>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                        <label class="btn ghost sm" style="cursor:pointer">${esc(t('uploadLogo'))}<input type="file" id="md-logo-file" accept="image/*" hidden></label>
                        <input type="hidden" id="md-logo-data" value="${esc((m.logo || '').startsWith('data:') ? m.logo : '')}">
                        <span class="muted" style="font-size:11px">${esc(t('fLogoHint'))}</span>
                    </div>
                    <label class="logo-owner-row" id="md-logo-owner" hidden><input type="checkbox" id="md-logo-gh"><img id="md-logo-gh-img" alt=""><span id="md-logo-gh-text"></span></label>
                </div>
            </div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-bottom:24px">
            <button class="btn" id="md-save" style="min-width:140px">${esc(t('saveChanges'))}</button>
        </div>` : `<div class="card"><div class="empty" style="padding:20px">${esc((m.description || '').split('|')[0])}</div></div>`}`;

    $('#mod-back').onclick = () => { location.hash = '#/modules'; };
    const domBtn = $('#md-domain');
    if (domBtn) domBtn.onclick = async () => {
        if (!(await confirmLeave())) return;
        S.domApply = { name: m.name, type: m.type, repo: m.repository || '' };
        navTo('domains');
    };
    const verifyBtn = $('#md-verify');
    if (verifyBtn) verifyBtn.onclick = async () => {
        const d = await withTotp(code => api('/api/modules/manage', { method: 'POST', body: JSON.stringify({ action: 'verify', name: m.name, type: m.type, verified: !m.verified, totp_code: code || undefined }) }));
        if (d.cancelled) return;
        d.error ? toast(d.message || d.error, 1) : (toast(t('dispatched')), location.hash = '#/modules');
    };
    const delBtn = $('#md-del');
    if (delBtn) delBtn.onclick = async () => {
        if (!(await uiConfirm(t('confirmDelete')))) return;
        const d = await withTotp(code => api('/api/modules/manage', { method: 'POST', body: JSON.stringify({ action: 'delete', name: m.name, type: m.type, totp_code: code || undefined }) }));
        if (d.cancelled) return;
        d.error ? toast(d.message || d.error, 1) : (toast(t('dispatched')), location.hash = '#/modules');
    };
    const claimBtn = $('#md-claim');
    if (claimBtn) {
        claimBtn.onclick = () => { const box = $('#md-claim-box'); box.hidden = !box.hidden; };
        $('#md-claim-submit').onclick = async () => {
            const d = await api('/api/modules/claim', { method: 'POST', body: JSON.stringify({ name: m.name, type: m.type, reason: $('#md-claim-reason').value }) });
            if (d.error) return toast(dmErr(d), 1);
            toast(t('clSubmitted'));
            $('#md-claim-box').hidden = true;
        };
    }
    if (!canManage) return;
    v.querySelectorAll('[data-lg]').forEach(b => b.onclick = () => { b.classList.toggle('active'); markDirty(); });

    // logo：URL / 上传 / 作者头像 三选一，预览即时刷新
    let mdOwner = parseRepo(m.repository);
    const mdLogoValue = () => $('#md-logo-gh').checked && mdOwner ? mdOwner.avatar
        : ($('#md-logo-data').value || $('#md-logo').value.trim() || '');
    const mdRefresh = () => {
        $('#md-logo-live').innerHTML = modLogoHtml({ name: m.name, logo: mdLogoValue() }, 72);
        const box = $('#md-logo-owner');
        if (mdOwner) {
            box.hidden = false;
            $('#md-logo-gh-img').src = mdOwner.avatar;
            $('#md-logo-gh-text').textContent = t('useOwnerLogo')(mdOwner.owner);
        } else box.hidden = true;
    };
    // 已有 logo 就是该作者头像时默认勾选
    if (mdOwner && m.logo === mdOwner.avatar) $('#md-logo-gh').checked = true;
    $('#md-logo').addEventListener('input', () => { $('#md-logo-gh').checked = false; mdRefresh(); markDirty(); });
    $('#md-logo-gh').addEventListener('change', () => {
        if ($('#md-logo-gh').checked) { $('#md-logo').value = ''; $('#md-logo-data').value = ''; }
        mdRefresh(); markDirty();
    });
    const fileInput = $('#md-logo-file');
    fileInput.onchange = async () => {
        const f = fileInput.files[0];
        if (!f) return;
        // 上传即转 WebP 并落图床，logo 字段保存的是地址而非内联数据
        const label = fileInput.parentElement;
        const old = label.textContent;
        label.textContent = t('logoUploading');
        fileInput.disabled = true;
        try {
            const dataUrl = await compressImage(f, IMG_LOGO_MAX_BYTES, IMG_LOGO_MAX_SIDE);
            const d = await api('/api/images', { method: 'POST', body: JSON.stringify({ kind: 'logo', module_name: m.name, module_type: m.type, data_url: dataUrl }) });
            if (d.error) return toast(d.message || d.error, 1);
            $('#md-logo').value = d.url;
            $('#md-logo-data').value = '';
            $('#md-logo-gh').checked = false;
            mdRefresh();
            markDirty();
        } catch (e) { toast(e.message === 'size' ? t('imgTooLarge') : e.message === 'read' ? t('imgReadFail') : e.message, 1); }
        finally { label.textContent = old; fileInput.disabled = false; fileInput.value = ''; }
    };
    // 其余字段变更即标记 dirty
    ['md-package', 'md-author', 'md-desc', 'md-repo', 'md-minsdk', 'md-tags', 'md-cat'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', markDirty);
    });

    $('#md-save').onclick = () => busy($('#md-save'), async () => {
        const body = {
            package: $('#md-package').value.trim(),
            author: $('#md-author').value.trim(),
            description: $('#md-desc').value.trim(),
            repository: $('#md-repo').value.trim(),
            category: parseInt($('#md-cat').value, 10),
            min_sdk_version: $('#md-minsdk').value.trim(),
            tags: $('#md-tags').value.split(',').map(x => x.trim()).filter(Boolean),
            i18n: [...v.querySelectorAll('[data-lg].active')].map(b => b.dataset.lg),
            logo: mdLogoValue(),
        };
        const d = await withTotp(code => api('/api/modules/manage', { method: 'POST', body: JSON.stringify({ action: 'edit', name: m.name, type: m.type, edit_data: body, totp_code: code || undefined }) }));
        if (d.cancelled) return;
        if (d.error) return toast(dmErr(d), 1);
        clearDirty();
        toast(t('editOk'));
        location.hash = '#/modules';
    });
    niceSelectify(v);
    mdRefresh();
    // 初始焦点：staff 待验证条目落在转正按钮，键盘可完成 搜索→打开→转正
    setTimeout(() => { const f = drawer.querySelector('#md-verify') || drawer.querySelector('#mod-back'); if (f) f.focus(); }, 60);
}

// ═══ 提交新模块（创建应用形态）═══
// 仓库地址解析：github.com / codeberg.org → {owner, repo, avatar}
function parseRepo(url) {
    const m = String(url || '').trim().match(/^https:\/\/(?:www\.)?(github\.com|codeberg\.org)\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/);
    if (!m) return null;
    const owner = m[2], repo = m[3].replace(/\.git$/, '');
    const avatar = m[1] === 'github.com'
        ? `https://github.com/${owner}.png?size=128`
        : `https://codeberg.org/${owner}.avatar.png`;
    return { owner, repo, avatar, host: m[1] };
}

function viewSubmit(v) {
    const cats = t('cat');
    const LANGS8 = ['zh', 'zh-TW', 'en', 'ja', 'ru', 'ko', 'ms', 'pt-br'];
    v.innerHTML = `<div class="page-title">${esc(t('nav.submit'))}</div><div class="page-desc">${esc(t('submitDesc'))}</div>
        <div class="card" style="max-width:860px">
            <div class="grid-2">
                <div class="field"><label>${esc(t('fName'))} *</label><input id="sb-name" placeholder="MyModule"></div>
                <div class="field"><label>${esc(t('fType'))} *</label><select id="sb-type">${TYPES.map(ty => `<option value="${ty}">${esc(typeLabel(ty))}</option>`).join('')}</select></div>
            </div>
            <div class="field"><label>${esc(t('fPackage'))} *</label><input id="sb-package" placeholder="ErisPulse-MyModule"></div>
            <div class="field"><label>${esc(t('fDesc'))} *</label><textarea id="sb-desc" rows="3"></textarea><div class="hint sb-count" hidden></div></div>
            <div class="grid-2">
                <div class="field"><label>${esc(t('fAuthor'))} *</label><input id="sb-author" value="${esc(S.me.display_name || S.me.username)}"></div>
                <div class="field"><label>${esc(t('fRepo'))} *</label><input id="sb-repo" placeholder="https://github.com/owner/repo"></div>
            </div>
            <div class="grid-2">
                <div class="field"><label>${esc(t('fCategory'))} *</label><select id="sb-cat">${Object.entries(cats).map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('')}</select></div>
                <div class="field"><label>${esc(t('fMinSdk'))}</label><input id="sb-minsdk" placeholder=">=2.7.0"></div>
            </div>
            <div class="field"><label>${esc(t('fTags'))}</label><input id="sb-tags" placeholder="tag1, tag2"></div>
            <div class="field"><label>${esc(t('fI18n'))}</label>
                <div style="display:flex;gap:6px;flex-wrap:wrap">${LANGS8.map(lg => `<button type="button" data-lg="${lg}" class="pill ${lg === 'zh' ? 'active' : ''}">${lg}</button>`).join('')}</div>
            </div>
            <div class="field"><label>${esc(t('fLogo'))}</label>
                <div style="display:flex;gap:8px;align-items:center">
                    <input id="sb-logo" placeholder="https://…" style="flex:1">
                    <label class="btn ghost sm" style="cursor:pointer">${esc(t('uploadLogo'))}<input type="file" id="sb-logo-file" accept="image/*" hidden></label>
                </div>
                <label class="logo-owner-row" id="sb-logo-owner" hidden><input type="checkbox" id="sb-logo-gh"><img id="sb-logo-gh-img" alt=""><span id="sb-logo-gh-text"></span></label>
                <span class="hint">${esc(t('fLogoHint'))}</span>
                <input type="hidden" id="sb-logo-data">
                <div class="logo-live-preview" id="sb-logo-preview"></div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px">
                <button class="btn ghost" id="sb-cancel">${esc(t('cancel'))}</button>
                <button class="btn" id="sb-submit" style="min-width:140px">${esc(t('submitModule'))}</button>
            </div>
        </div>`;

    // ── logo 生效值与预览（URL / 上传 / 作者头像 三选一互斥）──
    let ghOwner = null;   // parseRepo 结果缓存
    const logoValue = () => $('#sb-logo-gh').checked && ghOwner ? ghOwner.avatar
        : ($('#sb-logo-data').value || $('#sb-logo').value.trim() || '');
    const refreshPreview = () => {
        const val = logoValue();
        $('#sb-logo-preview').innerHTML = val
            ? `<span class="hint">${esc(t('curLogo'))}</span>${modLogoHtml({ name: $('#sb-name').value || '?', logo: val }, 44)}`
            : `<span class="hint">${esc(t('logoPreviewEmpty'))}</span>`;
    };

    // 仓库输入：解析 owner → 显示头像勾选项（默认勾）+ 仅空值时自动填充 author/package
    const autoFilled = { author: false, package: false };
    const onRepo = () => {
        markDirty();
        const parsed = parseRepo($('#sb-repo').value);
        const row = $('#sb-logo-owner');
        if (parsed) {
            ghOwner = parsed;
            row.hidden = false;
            $('#sb-logo-gh-img').src = parsed.avatar;
            $('#sb-logo-gh-text').textContent = t('useOwnerLogo')(parsed.owner);
            if (!$('#sb-logo-data').value && !$('#sb-logo').value.trim()) $('#sb-logo-gh').checked = true;
            if (!autoFilled.author && !$('#sb-author').value.trim()) { $('#sb-author').value = parsed.owner; autoFilled.author = true; }
            // repo 名已带 ErisPulse- 前缀时直接复用，避免拼出双重前缀
            if (!autoFilled.package && !$('#sb-package').value.trim()) {
                $('#sb-package').value = /^ErisPulse-/i.test(parsed.repo) ? parsed.repo : 'ErisPulse-' + parsed.repo;
                autoFilled.package = true;
            }
        } else {
            ghOwner = null;
            row.hidden = true;
            $('#sb-logo-gh').checked = false;
        }
        setFieldErr($('#sb-repo'), parsed ? '' : ($('#sb-repo').value.trim() ? t('errRepo') : ''));
        refreshPreview();
    };
    $('#sb-repo').addEventListener('input', onRepo);
    $('#sb-repo').addEventListener('blur', onRepo);

    // 其余字段（author/tags/minsdk/type/cat 等）任何变更即 dirty
    ['sb-author', 'sb-tags', 'sb-minsdk', 'sb-type', 'sb-cat', 'sb-logo'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', markDirty);
    });

    // 互斥：URL/上传变更时取消头像勾选
    $('#sb-logo').addEventListener('input', () => { $('#sb-logo-gh').checked = false; refreshPreview(); });
    $('#sb-logo-gh').addEventListener('change', () => {
        if ($('#sb-logo-gh').checked) { $('#sb-logo').value = ''; $('#sb-logo-data').value = ''; }
        refreshPreview();
    });

    // ── 即时校验（blur 触发，input 修正即清）──
    const validateMap = [
        ['#sb-name', val => !/^[A-Za-z0-9_-]+$/.test(val) && val ? t('errName') : ''],
        ['#sb-package', val => !/^[A-Za-z0-9_.-]+$/.test(val) && val ? t('errPackage') : ''],
        ['#sb-desc', val => val && val.length < 10 ? t('errDesc') : ''],
    ];
    validateMap.forEach(([sel, fn]) => {
        const el = $(sel);
        el.addEventListener('blur', () => setFieldErr(el, fn(el.value.trim())));
        el.addEventListener('input', () => { if (el.closest('.field').classList.contains('err')) setFieldErr(el, fn(el.value.trim())); markDirty(); });
        el.addEventListener('change', markDirty);
    });
    // 描述字数计数
    const desc = $('#sb-desc');
    const counter = $('.sb-count');
    const updCount = () => { counter.hidden = false; counter.textContent = t('descCount')(desc.value.trim().length); counter.classList.toggle('warn', desc.value.trim().length > 0 && desc.value.trim().length < 10); };
    desc.addEventListener('input', updCount);
    v.querySelectorAll('[data-lg]').forEach(b => b.onclick = () => { b.classList.toggle('active'); markDirty(); });

    $('#sb-cancel').onclick = async () => { if (!(await confirmLeave())) return; navTo('modules'); };
    $('#sb-logo-file').onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const name = $('#sb-name').value.trim(), type = $('#sb-type').value;
        if (!/^[A-Za-z0-9_-]+$/.test(name)) { e.target.value = ''; return toast(t('logoNeedName'), 1); }
        // 预上传：模块尚未进索引，以模块名占位；提交后地址直接生效
        const label = e.target.parentElement;
        const old = label.textContent;
        label.textContent = t('logoUploading');
        e.target.disabled = true;
        try {
            const dataUrl = await compressImage(f, IMG_LOGO_MAX_BYTES, IMG_LOGO_MAX_SIDE);
            const d = await api('/api/images', { method: 'POST', body: JSON.stringify({ kind: 'logo-pending', module_name: name, module_type: type, data_url: dataUrl }) });
            if (d.error) return toast(d.message || d.error, 1);
            $('#sb-logo').value = d.url;
            $('#sb-logo-data').value = '';
            $('#sb-logo-gh').checked = false;
            refreshPreview();
            markDirty();
        } catch (err) { toast(err.message === 'size' ? t('imgTooLarge') : err.message === 'read' ? t('imgReadFail') : err.message, 1); }
        finally { label.textContent = old; e.target.disabled = false; e.target.value = ''; }
    };

    $('#sb-submit').onclick = () => busy($('#sb-submit'), async () => {
        const body = {
            name: $('#sb-name').value.trim(), type: $('#sb-type').value,
            package: $('#sb-package').value.trim(), description: $('#sb-desc').value.trim(),
            author: $('#sb-author').value.trim(), repository: $('#sb-repo').value.trim(),
            category: parseInt($('#sb-cat').value, 10),
            tags: $('#sb-tags').value.split(',').map(x => x.trim()).filter(Boolean),
            i18n: [...v.querySelectorAll('[data-lg].active')].map(b => b.dataset.lg),
            logo: logoValue(),
        };
        // 提交前终检：全部红边提示一遍
        let firstErr = null;
        validateMap.forEach(([sel, fn]) => {
            const el = $(sel);
            const msg = el.value.trim() ? fn(el.value.trim()) : t('fillFirst')(el.closest('.field').querySelector('label').textContent.replace(' *', ''));
            if (msg) { setFieldErr(el, msg); firstErr = firstErr || el; }
        });
        if (!body.repository) { setFieldErr($('#sb-repo'), t('fillFirst')(t('fRepo'))); firstErr = firstErr || $('#sb-repo'); }
        else if (!parseRepo(body.repository)) { setFieldErr($('#sb-repo'), t('errRepo')); firstErr = firstErr || $('#sb-repo'); }
        if (firstErr) { firstErr.focus(); return; }

        const ms = $('#sb-minsdk').value.trim();
        if (ms) body.min_sdk_version = ms;
        const d = await withTotp(code => {
            const payload = code ? { ...body, totp_code: code } : body;
            return api('/api/modules/submit', { method: 'POST', body: JSON.stringify(payload) });
        });
        if (d.cancelled) return;
        if (d.error) return toast(dmErr(d), 1);
        clearDirty();
        toast(t('submitOk'));
        navTo('modules');
    });
    niceSelectify(v);
    refreshPreview();
}

// ═══ 用户 / 接入应用 / 审计 / 资料 ═══
async function viewUsers(v) {
    v.innerHTML = `<div class="page-title">${esc(t('nav.users'))}</div><div class="page-desc">${esc(t('usersDesc'))}</div>
        <div class="card" style="padding:0;overflow:hidden"><table id="u-table" class="stack"><thead><tr><th style="padding-left:20px">${esc(t('name'))}</th><th>${esc(t('email'))}</th><th>${esc(t('role'))}</th><th>${esc(t('status'))}</th><th style="padding-right:20px"></th></tr></thead>${skeletonRows(5)}</table></div>`;
    const data = await api('/api/admin/users');
    const table = v.querySelector('#u-table');
    if (data.error) {
        table.innerHTML += `<tbody><tr><td colspan="5">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
        table.querySelector('.skel-body').remove();
        bindRetry(v, () => loadView());
        return;
    }
    table.querySelector('.skel-body').remove();
    const users = data.users || [];
    if (!users.length) {
        table.innerHTML += `<tbody><tr><td colspan="5">${emptyHtml(I.users, t('noRecords'))}</td></tr></tbody>`;
        return;
    }
    table.innerHTML += `<tbody>${users.map(u => `<tr>
        <td style="padding-left:20px" data-th="${esc(t('name'))}"><div style="display:flex;align-items:center;gap:10px">${avatarHtml(u, 30)}<div><b>${esc(u.display_name || u.username)}</b><br><span class="muted" style="font-size:11px">@${esc(u.username)}</span></div></div></td>
        <td class="muted" data-th="${esc(t('email'))}">${esc(u.email || '—')}</td>
        <td data-th="${esc(t('role'))}"><span class="badge role">${u.role}</span></td>
        <td data-th="${esc(t('status'))}">${u.status === 'banned' ? `<span class="badge banned">${esc(t('banned'))}</span>` : `<span class="muted">${esc(t('normal'))}</span>`}</td>
        <td style="padding-right:20px;text-align:right;white-space:nowrap">
            <select data-role="${esc(u.uid)}" class="mini-select">${['user', 'mod', 'admin'].map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
            <button class="btn sm danger" data-ban="${esc(u.uid)}" data-to="${u.status === 'banned' ? 0 : 1}">${u.status === 'banned' ? esc(t('unban')) : esc(t('ban'))}</button>
        </td>
    </tr>`).join('')}</tbody>`;
    v.querySelectorAll('[data-role]').forEach(sel => sel.onchange = async () => {
        const d = await api('/api/admin/users/' + sel.dataset.role + '/role', { method: 'POST', body: JSON.stringify({ role: sel.value }) });
        d.error ? toast(d.message || d.error, 1) : toast(t('roleUpdated'));
    });
    v.querySelectorAll('[data-ban]').forEach(b => b.onclick = async () => {
        const d = await api('/api/admin/users/' + b.dataset.ban + '/ban', { method: 'POST', body: JSON.stringify({ banned: b.dataset.to === '1' }) });
        d.error ? toast(d.message || d.error, 1) : (toast(t('saved')), loadView());
    });
    niceSelectify(v);
}

async function viewClients(v) {
    v.innerHTML = `<div class="page-title">${esc(t('nav.clients'))}</div><div class="page-desc">${esc(t('clientsDesc'))}</div>
        <div class="card" style="max-width:640px"><h3>${esc(t('newClient'))}</h3>
            <div class="field"><label>${esc(t('appName'))}</label><input id="cl-name"></div>
            <div class="field"><label>${esc(t('callback'))}</label><input id="cl-uris" placeholder="https://your-app.example.com/callback"></div>
            <button class="btn" id="cl-create">${esc(t('generate'))}</button>
        </div>
        <div class="card"><h3>${esc(t('registered'))}</h3><table id="cl-table" class="stack"><thead><tr><th>${esc(t('appName'))}</th><th>client_id</th><th>${esc(t('callback'))}</th><th></th></tr></thead>${skeletonRows(4)}</table></div>`;
    const data = await api('/api/clients');
    const clTable = v.querySelector('#cl-table');
    clTable.querySelector('.skel-body').remove();
    if (data.error) {
        clTable.innerHTML += `<tbody><tr><td colspan="4">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
        bindRetry(v, () => loadView());
        return;
    }
    clTable.innerHTML += `<tbody>${((data.clients || []).map(c => `<tr>
        <td data-th="${esc(t('appName'))}"><b>${esc(c.name)}</b></td><td class="mono" data-th="client_id">${esc(c.client_id)}</td>
        <td class="muted" style="font-size:11px" data-th="${esc(t('callback'))}">${esc(JSON.parse(c.redirect_uris).join(' · '))}</td>
        <td style="white-space:nowrap"><button class="btn ghost sm" data-secret="${esc(c.client_id)}">${esc(t('clReset'))}</button>
        <button class="btn ghost sm danger" data-del="${esc(c.client_id)}">${esc(t('del'))}</button></td></tr>`).join('') || `<tr><td colspan="4">${emptyHtml(I.inbox, t('noClients'))}</td></tr>`)}</tbody>`;
    $('#cl-create').onclick = () => busy($('#cl-create'), async () => {
        const uris = $('#cl-uris').value.split(/\n|,/).map(x => x.trim()).filter(Boolean);
        const d = await api('/api/clients', { method: 'POST', body: JSON.stringify({ name: $('#cl-name').value, redirect_uris: uris }) });
        if (d.error) return toast(dmErr(d), 1);
        toast(t('created'));
        secretModal(t('clSecretTitle'), t('secretOnce'), d.client_secret, () => loadView());
    });
    v.querySelectorAll('[data-secret]').forEach(b => b.onclick = async () => {
        if (!(await uiConfirm(t('clResetConfirm')))) return;
        const d = await api('/api/clients/' + b.dataset.secret + '/secret', { method: 'POST' });
        if (d.error) return toast(dmErr(d), 1);
        secretModal(t('clSecretTitle'), t('secretOnce'), d.client_secret);
    });
    v.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
        if (!(await uiConfirm(t('confirmDelete')))) return;
        const d = await api('/api/clients/' + b.dataset.del + '/delete', { method: 'POST' });
        if (d.error) return toast(dmErr(d), 1);
        toast(t('saved')); loadView();
    });
}

// ═══ 审计（服务端返回最近 100 条；检索与分页在客户端完成）═══
const AUDIT_PAGE_SIZE = 20;
async function viewAudit(v) {
    S.auditQ = S.auditQ || '';
    S.auditPage = S.auditPage || 0;
    v.innerHTML = `<div class="page-title">${esc(t('nav.audit'))}</div><div class="page-desc">${esc(t('auditDesc'))}</div>
        <div class="list-toolbar"><div class="search-box">${I.search}<input id="audit-q" value="${esc(S.auditQ)}" placeholder="${esc(t('auditSearch'))}"></div></div>
        <div class="card" style="padding:0;overflow:hidden"><table id="a-table" class="stack"><thead><tr><th style="padding-left:20px">${esc(t('time'))}</th><th>${esc(t('action'))}</th><th>${esc(t('target'))}</th><th style="padding-right:20px">${esc(t('detail'))}</th></tr></thead>${skeletonRows(4)}</table></div>
        <div class="pager" id="audit-pager" hidden></div>`;
    const qInput = v.querySelector('#audit-q');
    qInput.oninput = () => { S.auditQ = qInput.value; S.auditPage = 0; renderAuditRows(v); };
    const data = await api('/api/admin/audit');
    const aTable = v.querySelector('#a-table');
    aTable.querySelector('.skel-body').remove();
    if (data.error) {
        aTable.innerHTML += `<tbody><tr><td colspan="4">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
        bindRetry(v, () => loadView());
        return;
    }
    S.auditLog = data.log || [];
    renderAuditRows(v);
}

function renderAuditRows(v) {
    const q = (S.auditQ || '').toLowerCase();
    let rows = S.auditLog || [];
    if (q) rows = rows.filter(l => [l.action, l.target, l.detail, l.created_at].join(' ').toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(rows.length / AUDIT_PAGE_SIZE));
    S.auditPage = Math.min(Math.max(0, S.auditPage || 0), pages - 1);
    const start = S.auditPage * AUDIT_PAGE_SIZE;
    const pageRows = rows.slice(start, start + AUDIT_PAGE_SIZE);
    v.querySelector('#a-table').innerHTML = `<thead><tr><th style="padding-left:20px">${esc(t('time'))}</th><th>${esc(t('action'))}</th><th>${esc(t('target'))}</th><th style="padding-right:20px">${esc(t('detail'))}</th></tr></thead><tbody>${pageRows.length ? pageRows.map(l => `<tr>
        <td class="muted" style="padding-left:20px;font-size:11px" data-th="${esc(t('time'))}">${esc(String(l.created_at || '').slice(0, 19).replace('T', ' '))}</td>
        <td data-th="${esc(t('action'))}"><span class="mono">${esc(l.action)}</span></td>
        <td class="mono muted" data-th="${esc(t('target'))}">${esc(l.target || '')}</td>
        <td class="muted" style="padding-right:20px" data-th="${esc(t('detail'))}">${esc(l.detail || '')}</td></tr>`).join('') : `<tr><td colspan="4">${emptyHtml(I.audit, q ? t('noResults') : t('noRecords'))}</td></tr>`}</tbody>`;
    renderPager(v.querySelector('#audit-pager'), rows.length, start, pageRows.length, S.auditPage, pages, p => { S.auditPage = p; renderAuditRows(v); });
}

// 客户端分页条：上一页 / 区间信息 / 下一页
function renderPager(el, total, start, shown, page, pages, onGo) {
    if (!el) return;
    el.hidden = total <= 0;
    if (el.hidden) { el.innerHTML = ''; return; }
    el.innerHTML = `
        <button class="btn ghost sm" data-pg="prev" ${page <= 0 ? 'disabled' : ''}>${esc(t('pagerPrev'))}</button>
        <span class="muted" style="font-size:12px">${esc(t('pagerInfo')(start + 1, start + shown, total))}</span>
        <button class="btn ghost sm" data-pg="next" ${page >= pages - 1 ? 'disabled' : ''}>${esc(t('pagerNext'))}</button>`;
    el.querySelector('[data-pg="prev"]').onclick = () => onGo(page - 1);
    el.querySelector('[data-pg="next"]').onclick = () => onGo(page + 1);
}

async function viewProfile(v) {
    const u = S.me;
    v.innerHTML = `<div class="page-title">${esc(t('nav.profile'))}</div><div class="page-desc">${esc(t('profileDesc'))}</div>
        <div class="card" style="max-width:640px"><h3>${esc(t('myProfile'))}</h3>
            <div style="display:flex;gap:16px;align-items:center;margin-bottom:16px">
                <label class="avatar-up">${avatarHtml(u, 64)}<input type="file" id="pf-avatar" accept="image/*" hidden><span class="mask">${esc(t('change'))}</span></label>
                <div><b style="font-size:15px">${esc(u.display_name)}</b> <span class="muted">@${esc(u.username)}</span><br>
                <span class="muted" style="font-size:12px">${u.email ? (u.email_verified ? '✓ ' : '… ') + esc(u.email) : esc(t('noEmail'))}</span></div>
            </div>
            <div class="field"><label>${esc(t('loginMethods'))}</label>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <span class="pill active">${esc(t('emailPw'))}</span>
                    ${S.identities.map(p => `<span class="pill active">${esc(t(p) || p)}</span>`).join('')}
                </div>
            </div>
            <div class="field"><label>${esc(t('displayName'))}</label><input id="pf-name" value="${esc(u.display_name)}"></div>
            <div class="field"><label>${esc(t('changePw'))}</label><input id="pf-old" type="password" placeholder="${esc(t('curPw'))}"><input id="pf-new" type="password" placeholder="${esc(t('newPw'))}" style="margin-top:8px"></div>
            <button class="btn" id="pf-save">${esc(t('save'))}</button>
        </div>
        <div class="card" style="max-width:640px;margin-top:16px"><h3>${esc(t('sec2fa'))}
            <span class="pill ${u.totp_enabled ? 'active' : ''}" style="margin-left:8px">${esc(u.totp_enabled ? t('sec2faOn') : t('sec2faOff'))}</span></h3>
            <p class="muted" style="font-size:12px">${esc(t('sec2faSetupHint'))}</p>
            <div id="tf-setup-box"></div>
            ${u.totp_enabled
                ? `<div class="field"><label>${esc(t('sec2faCode'))}</label><input id="tf-off-code" maxlength="6" placeholder="123456" inputmode="numeric"></div>
                   <button class="btn danger" id="tf-disable">${esc(t('sec2faDisable'))}</button>`
                : `<button class="btn" id="tf-setup">${esc(t('sec2faEnable'))}</button>`}
        </div>`;
    $('#pf-avatar').onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
            const dataUrl = await compressImage(f, 100 * 1024);
            const d = await api('/api/me/avatar', { method: 'POST', body: JSON.stringify({ data_url: dataUrl }) });
            d.error ? toast(d.message || d.error, 1) : (toast(t('avatarUpdated')), await refreshMe(), loadView());
        } catch (err) { toast(err.message, 1); }
    };
    $('#pf-save').onclick = async () => {
        const body = { display_name: $('#pf-name').value };
        if ($('#pf-new').value) { body.old_password = $('#pf-old').value; body.password = $('#pf-new').value; }
        const d = await api('/api/me', { method: 'PATCH', body: JSON.stringify(body) });
        d.error ? toast(d.message || d.error, 1) : (toast(t('saved')), await refreshMe(), loadView());
    };
    const setupBtn = $('#tf-setup');
    if (setupBtn) setupBtn.onclick = async () => {
        const d = await api('/api/me/totp/setup', { method: 'POST' });
        if (d.error) return toast(dmErr(d), 1);
        $('#tf-setup-box').innerHTML = `
            <div class="tf-qr" id="tf-qr"></div>
            <p class="tf-qr-hint">${esc(t('sec2faScan'))}</p>
            <div class="field"><label>${esc(t('sec2faKey'))}</label>
                <div style="display:flex;gap:8px"><input id="tf-secret" value="${esc(d.secret)}" readonly style="flex:1;font-family:ui-monospace,SFMono-Regular,monospace;letter-spacing:1px">
                <button class="btn ghost sm" id="tf-copy">${esc(t('copy'))}</button></div>
            </div>
            <div class="field"><label>${esc(t('sec2faCode'))}</label><input id="tf-on-code" maxlength="6" placeholder="123456" inputmode="numeric"></div>
            <button class="btn" id="tf-enable">${esc(t('sec2faConfirm'))}</button>`;
        try {
            const qr = qrcode(0, 'M');
            qr.addData(d.otpauth);
            qr.make();
            $('#tf-qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
        } catch (e) {
            $('#tf-qr').innerHTML = `<code style="font-size:11px;word-break:break-all">${esc(d.otpauth)}</code>`;
        }
        $('#tf-copy').onclick = () => { $('#tf-secret').select(); document.execCommand('copy'); toast(t('tkCopied')); };
        $('#tf-enable').onclick = async () => {
            const code = $('#tf-on-code').value.trim();
            if (!/^\d{6}$/.test(code)) return toast(t('fillFirst')(t('code')), 1);
            const r = await api('/api/me/totp/enable', { method: 'POST', body: JSON.stringify({ code }) });
            if (r.error) return toast(r.message || r.error, 1);
            toast(t('sec2faEnabled')); await refreshMe(); loadView();
        };
    };
    const disBtn = $('#tf-disable');
    if (disBtn) disBtn.onclick = async () => {
        const code = $('#tf-off-code').value.trim();
        if (!/^\d{6}$/.test(code)) return toast(t('fillFirst')(t('code')), 1);
        const d = await api('/api/me/totp/disable', { method: 'POST', body: JSON.stringify({ code }) });
        if (d.error) return toast(dmErr(d), 1);
        toast(t('sec2faDisabled')); await refreshMe(); loadView();
    };
}

// ═══ 访问令牌 ═══
// ═══ 文档（内置五语，每次访问刷新；无对应语言回退 en）═══
// 文档渲染：marked 由 index.html 本地 vendor 加载（离线可用）+ 基础消毒
async function renderMarkdown(md) {
    if (typeof marked === 'undefined' || !marked.parse) throw new Error('marked unavailable');
    let html = '';
    try { html = marked.parse(md); } catch (err) { html = '<pre>' + esc(md) + '</pre>'; }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script, iframe, object, embed, form').forEach(el => el.remove());
    doc.querySelectorAll('*').forEach(el => {
        [...el.attributes].forEach(attr => {
            const n = attr.name.toLowerCase(), val = attr.value.toLowerCase().trim();
            if (n.startsWith('on') || ((n === 'href' || n === 'src') && (val.startsWith('javascript:') || val.startsWith('data:text')))) el.removeAttribute(attr.name);
        });
    });
    return doc.body.innerHTML;
}

// 文档：左侧板块导航 + 右侧内容，每个功能一篇
async function viewDocs(v) {
    const lang = LOCALES.includes(LANG) ? LANG : 'en';
    v.innerHTML = `<div class="page-title">${esc(t('nav.docs'))}</div><div class="page-desc">${esc(t('docsDesc'))}</div>
        <div class="docs-layout">
            <nav class="docs-nav" id="docs-nav"></nav>
            <article class="md-body docs-body" id="docs-body"><div class="empty">${esc(t('docsLoading'))}</div></article>
        </div>`;
    const nav = $('#docs-nav');
    const body = $('#docs-body');

    let index = [];
    try {
        const resp = await fetch('docs/index.json', { cache: 'no-cache' });
        if (resp.ok) index = await resp.json();
    } catch (e) { /* 目录加载失败下面兜底 */ }
    if (!Array.isArray(index) || !index.length) {
        body.innerHTML = `<div class="empty">${esc(t('docsMissing'))}</div>`;
        return;
    }

    nav.innerHTML = index.map((d, i) => `<button class="docs-link ${i === 0 ? 'active' : ''}" data-slug="${esc(d.slug)}">${esc((d.title && (d.title[lang] || d.title.en)) || d.slug)}</button>`).join('');

    const loadDoc = async (slug) => {
        body.innerHTML = `<div class="empty">${esc(t('docsLoading'))}</div>`;
        let md = null;
        for (const lp of [lang, 'en']) {
            try {
                const resp = await fetch('docs/' + lp + '/' + slug + '.md', { cache: 'no-cache' });
                if (resp.ok) { md = await resp.text(); break; }
            } catch (e) { /* 尝试下一个语言 */ }
        }
        if (md == null) { body.innerHTML = emptyHtml(I.audit, t('docsMissing')); return; }
        try {
            body.innerHTML = await renderMarkdown(md);
        } catch (e) {
            body.innerHTML = errorHtml(t('loadFailed'));
            bindRetry(body, () => loadDoc(slug));
            return;
        }
        document.querySelector('.content')?.scrollTo?.({ top: 0 });
        window.scrollTo({ top: 0 });
    };

    nav.querySelectorAll('.docs-link').forEach(b => b.onclick = () => {
        nav.querySelectorAll('.docs-link').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        loadDoc(b.dataset.slug);
    });
    await loadDoc(index[0].slug);
}

async function viewTokens(v) {
    v.innerHTML = `<div class="page-title">${esc(t('navTokens'))}</div>
        <div class="card" style="max-width:640px">
            <div style="display:flex;gap:10px">
                <div class="field" style="flex:1;margin-bottom:0"><input id="tk-name" placeholder="${esc(t('tkName'))}"></div>
                <button class="btn" id="tk-create">${esc(t('tkCreate'))}</button>
            </div>
            ${S.me && S.me.totp_enabled ? `<label class="tk-skip2fa"><input type="checkbox" id="tk-skip2fa"><span>${esc(t('tkSkip2fa'))}<small>${esc(t('tkSkip2faHint'))}</small></span></label>` : ''}
        </div>
        <div class="card"><table id="tk-table" class="stack"><thead><tr><th>${esc(t('tkName'))}</th><th>token</th><th>${esc(t('tkLast'))}</th><th>${esc(t('tkCreated'))}</th><th></th></tr></thead>${skeletonRows(5)}</table></div>`;
    $('#tk-create').onclick = () => busy($('#tk-create'), async () => {
        const skip2fa = !!($('#tk-skip2fa') && $('#tk-skip2fa').checked);
        let d = await api('/api/tokens', { method: 'POST', body: JSON.stringify({ name: $('#tk-name').value, skip_2fa: skip2fa }) });
        if (d.error === 'TOTP_REQUIRED') {
            // 免码令牌必须当场实体码：弹码补一次
            const code = await askTotp();
            if (!code) return;
            d = await api('/api/tokens', { method: 'POST', body: JSON.stringify({ name: $('#tk-name').value, skip_2fa: skip2fa, totp_code: code }) });
        }
        if (d.error) return toast(dmErr(d), 1);
        // 令牌模态窗：仅此一次显示，关闭即不可再见
        secretModal(t('tkModalTitle'), t('tkWarn'), d.token, () => loadView());
    });
    const data = await api('/api/tokens');
    const tkTable = v.querySelector('#tk-table');
    tkTable.querySelector('.skel-body').remove();
    if (data.error) {
        tkTable.innerHTML += `<tbody><tr><td colspan="5">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
        bindRetry(v, () => loadView());
        return;
    }
    tkTable.innerHTML += `<tbody>${((data.tokens || []).map(k => `<tr>
        <td data-th="${esc(t('tkName'))}"><b>${esc(k.name)}</b>${k.skip_2fa ? ` <span class="badge role">${esc(t('badgeNo2fa'))}</span>` : ''}</td>
        <td class="mono muted" data-th="token">${esc(k.prefix)}</td>
        <td class="muted" data-th="${esc(t('tkLast'))}">${esc((k.last_used_at || '').slice(0, 10)) || '—'}</td>
        <td class="muted" data-th="${esc(t('tkCreated'))}">${esc((k.created_at || '').slice(0, 10))}</td>
        <td><button class="btn sm danger" data-tk="${k.id}">${esc(t('tkRevoke'))}</button></td>
    </tr>`).join('') || `<tr><td colspan="5">${emptyHtml(I.inbox, t('tkNone'))}</td></tr>`)}</tbody>`;
    v.querySelectorAll('[data-tk]').forEach(b => b.onclick = async () => {
        const d = await api('/api/tokens/' + b.dataset.tk + '/revoke', { method: 'POST' });
        d.error ? toast(d.message || d.error, 1) : (toast(t('tkRevokeOk')), loadView());
    });
}

// ═══ 生态动态 ═══
async function viewActivity(v) {
    const ecCode = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');   // 条目里的 `模块名` 与 **加粗** 渲染成对应元素
    v.innerHTML = `<div class="page-title">${esc(t('navActivity'))}</div><div class="page-desc">ErisPulse / ErisPulse-ModuleRepo</div>
        <div class="card"><h3>${esc(t('ecReleases'))}</h3><div id="ec-rel"><div class="empty">${esc(t('loading'))}</div></div></div>
        <div class="card"><h3>${esc(t('ecChangelog'))}</h3><div id="ec-log"><div class="empty">${esc(t('loading'))}</div></div></div>
        <div class="card"><h3>${esc(t('ecIssues'))}</h3><div id="ec-iss"><div class="empty">${esc(t('loading'))}</div></div></div>`;
    const d = await api('/api/ecosystem');
    const rel = d.releases || [], iss = d.issues || [], log = d.changelog || [];
    v.querySelector('#ec-rel').innerHTML = rel.length ? `<table><tbody>${rel.map(r => `<tr>
        <td><a href="${esc(r.url)}" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none"><b>${esc(r.tag)}</b> <span class="muted" style="font-size:12px">${esc(String(r.name || '').slice(0, 40))}</span></a></td>
        <td class="muted" style="text-align:right;font-size:11px">${esc(r.date)}</td>
    </tr>`).join('')}</tbody></table>` : `<div class="empty">${esc(t('ecEmpty'))}</div>`;
    // 最近改动：框架 CHANGELOG 最近 3 个版本，按 Dashboard 更新面板的样式呈现（版本行 + 分类分组 + 条目）
    v.querySelector('#ec-log').innerHTML = log.length ? log.map(c => `
        <div class="eclog-ver">
            <div class="eclog-head"><b>${esc(c.version)}</b>${c.dev ? `<i class="eclog-dev">dev</i>` : ''}
                <span class="eclog-date">${esc(c.date)}</span></div>
            ${c.summary ? `<div class="eclog-summary">${ecCode(c.summary)}</div>` : ''}
            ${c.groups.map(g => `<div class="eclog-group"><span class="eclog-dot ${esc(g.cat)}"></span>${esc(g.name)}<span class="eclog-count">${g.items.length}</span></div>
                <ul>${g.items.map(it => `<li>${ecCode(it)}</li>`).join('')}</ul>`).join('')}
            ${c.more > 0 ? `<div class="eclog-more">+${c.more}</div>` : ''}
        </div>`).join('') : `<div class="empty">${esc(t('ecEmpty'))}</div>`;
    v.querySelector('#ec-iss').innerHTML = iss.length ? `<table><tbody>${iss.map(i => `<tr>
        <td><a href="${esc(i.url)}" target="_blank" rel="noopener" style="color:var(--tx-p);text-decoration:none">#${i.number} ${esc(String(i.title).slice(0, 50))}</a></td>
        <td class="muted" style="text-align:right;font-size:11px">${esc(i.updated)}</td>
    </tr>`).join('')}</tbody></table>` : `<div class="empty">${esc(t('ecEmpty'))}</div>`;
}

// ═══ 认领（staff 审核待审申请；所有用户跟踪自己的申请）═══
async function viewClaims(v) {
    v.innerHTML = `<div class="page-title">${esc(t('navClaims'))}</div><div class="page-desc">${esc(t('claimsDesc'))}</div>
        ${staff() ? `<div class="card"><h3>${esc(t('clReview'))}</h3><table id="cl-table" class="stack"><thead><tr><th>${esc(t('fName'))}</th><th>${esc(t('submitter'))}</th><th>${esc(t('clReason'))}</th><th></th></tr></thead>${skeletonRows(4)}</table></div>` : ''}
        <div class="card"><h3>${esc(t('clMy'))}</h3><table id="mycl-table" class="stack"><thead><tr><th>${esc(t('fName'))}</th><th>${esc(t('clReason'))}</th><th>${esc(t('clStatus'))}</th><th>${esc(t('time'))}</th></tr></thead>${skeletonRows(4)}</table></div>`;
    const [data, mine] = await Promise.all([
        staff() ? api('/api/admin/claims') : Promise.resolve({ claims: [] }),
        api('/api/modules/claims'),
    ]);
    if (staff()) {
        const clTable = v.querySelector('#cl-table');
        clTable.querySelector('.skel-body').remove();
        if (data.error) {
            clTable.innerHTML += `<tbody><tr><td colspan="4">${errorHtml(data.message || data.error)}</td></tr></tbody>`;
            bindRetry(v, () => loadView());
        } else {
            clTable.innerHTML += `<tbody>${((data.claims || []).map(c => `<tr>
        <td data-th="${esc(t('fName'))}"><b>${esc(c.module_name)}</b> <span class="muted" style="font-size:11px">${esc(typeLabel(c.module_type))}</span></td>
        <td data-th="${esc(t('submitter'))}"><b>@${esc(c.username)}</b></td>
        <td class="muted" style="font-size:12px;max-width:280px" data-th="${esc(t('clReason'))}">${esc(c.reason || '—')}</td>
        <td style="white-space:nowrap">
            <button class="btn sm ok" data-cl="${c.id}" data-act="approve">${esc(t('clApprove'))}</button>
            <button class="btn sm danger" data-cl="${c.id}" data-act="reject">${esc(t('clReject'))}</button>
        </td>
    </tr>`).join('') || `<tr><td colspan="4">${emptyHtml(I.check, t('clNone'))}</td></tr>`)}</tbody>`;
            v.querySelectorAll('[data-cl]').forEach(b => b.onclick = async () => {
                const d = await api('/api/admin/claims/' + b.dataset.cl + '/' + b.dataset.act, { method: 'POST' });
                d.error ? toast(d.message || d.error, 1) : (toast(t('dispatched')), loadView());
            });
        }
    }
    const myTable = v.querySelector('#mycl-table');
    myTable.querySelector('.skel-body').remove();
    if (mine.error) {
        myTable.innerHTML += `<tbody><tr><td colspan="4">${errorHtml(mine.message || mine.error)}</td></tr></tbody>`;
        bindRetry(v, () => loadView());
        return;
    }
    const stBadge = st => st === 'approved' ? `<span class="badge verified">${esc(t('stApproved'))}</span>`
        : st === 'rejected' ? `<span class="badge banned">${esc(t('stRejected'))}</span>`
        : `<span class="badge unverified">${esc(t('clPending'))}</span>`;
    myTable.innerHTML += `<tbody>${((mine.claims || []).map(c => `<tr>
        <td data-th="${esc(t('fName'))}"><b>${esc(c.module_name)}</b> <span class="muted" style="font-size:11px">${esc(typeLabel(c.module_type))}</span></td>
        <td class="muted" style="font-size:12px" data-th="${esc(t('clReason'))}">${esc(c.reason || '—')}</td>
        <td data-th="${esc(t('clStatus'))}">${stBadge(c.status)}</td>
        <td class="muted" style="font-size:11px" data-th="${esc(t('time'))}">${esc(String(c.created_at || '').slice(0, 10))}</td>
    </tr>`).join('') || `<tr><td colspan="4">${emptyHtml(I.inbox, t('clNone'))}</td></tr>`)}</tbody>`;
}

// ═══ 图片压缩（输出 WebP；≤maxBytes，多级质量/尺寸回退；长边不超过 maxSide）═══
function compressImage(file, maxBytes, maxSide = 512) {
    return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => {
            const img = new Image();
            img.onload = () => {
                let side = Math.min(maxSide, Math.max(img.width, img.height));
                let dataUrl = '';
                for (let q = 0.85; q >= 0.4; q -= 0.15) {
                    const sc = Math.min(1, side / Math.max(img.width, img.height));
                    const c = document.createElement('canvas');
                    c.width = Math.max(1, Math.round(img.width * sc));
                    c.height = Math.max(1, Math.round(img.height * sc));
                    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                    dataUrl = c.toDataURL('image/webp', q);
                    if (dataUrl.length * 0.75 <= (maxBytes || 1048576)) return res(dataUrl);
                    side = Math.round(side * 0.8);
                }
                rej(new Error('size'));
            };
            img.onerror = () => rej(new Error('read'));
            img.src = r.result;
        };
        r.readAsDataURL(file);
    });
}

async function refreshMe() {
    if (!S.token) return;
    const d = await api('/api/me');
    if (!d.error) { S.me = d.user; S.identities = (d.identities || []).map(r => r.provider); }
}

// ═══ 启动 ═══
async function boot() {
    const theme = localStorage.getItem('wb-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    S.config = await api('/api/config').catch(() => S.config);
    if (await handleOAuthCallback().catch(() => false)) return;   // 上游 OAuth 回跳：登录完成或已提示错误
    if (S.token) {
        await refreshMe();
        if (!S.me) { S.token = null; localStorage.removeItem('wb-token'); }
    }
    if (S.me && location.hash.startsWith('#login?next=')) {
        const next = decodeURIComponent(location.hash.split('next=')[1] || '');
        if (next.startsWith('/')) { location.href = next; return; }
    }
    if (S.me) {
        const r = parseHash(location.hash);
        if (r) { S.view = r.view; S.modDetailKey = r.detail; }
        window.addEventListener('hashchange', onHashChange);
    }
    render();
    applyBackground();   // loader 不显示背景图，进入界面后再加载
}
boot();
