/* Product-specific first screens. These show required business surfaces, never invented results. */
(function(){
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scenes={
platform:{kind:'apps',title:'企业应用入口',sub:'按当前身份显示获授权应用；模型网关、知识与周报在各自页面配置。',items:['模型网关','知识与聊天','DTC 周报','权限中心'],foot:'应用可见范围由服务端身份与角色决定'},
ask:{kind:'chat',title:'新建问数会话',sub:'先提出中文业务问题，再按运行状态完成口径澄清和查询确认。',items:['业务提问','口径澄清','只读查询','答案证据'],foot:'等待 AG-UI 事件流与 Ledger 会话'},
'voc-service':{kind:'report',title:'客户反馈分析',sub:'基于隔离快照查询反馈；固定报告按周期、系列及站点冻结事实。',items:['总体情况','分维度分析','改善建议','Word 产物'],foot:'反馈快照和销量事实尚未连接'},
aigc:{kind:'studio',title:'创意制作',sub:'图片与视频分别设置生成模式、比例、参考素材和质量参数。',items:['图片创作','视频创作','参考素材','生成任务'],foot:'生成模型和文件存储尚未连接'},
'voc-tagger':{kind:'labels',title:'反馈标签录入',sub:'原文进入正式标签树，候选标签必须保留证据并经过人工复核。',items:['反馈原文','情绪候选','正式标签','原文证据'],foot:'标签树、JEV 与模型尚未连接'},
qms:{kind:'checklist',title:'本期资料任务',sub:'按公司与资料项查看任务；输出负责人提交，确认负责人退回或归档。',items:['待提交','待确认','退回补充','已归档'],foot:'任务状态来自 QMS 数据库；NAS 同步单独展示'},
nas:{kind:'transfer',title:'归档交付队列',sub:'只领取 QMS 已确认归档的最新版本，再使用原提交人的个人 NAS 凭据传输。',items:['领取任务','核验版本','上传 NAS','读取回执'],foot:'NAS 传输与内网读取服务尚未连接'},
dmr:{kind:'files',title:'受控文件目录',sub:'查看 BOM、固件、工艺和图纸等资料的当前有效版本与历史记录。',items:['BOM','固件','工艺文件','图纸'],foot:'原件、版本与冲突记录等待文控数据库'},
legal:{kind:'document',title:'供应商准入申请',sub:'先收集证照及银行材料，再逐字段核对来源，最终由申请人确认 OA 预填。',items:['主体证照','银行账户','资质证明','OA 草稿'],foot:'OCR 及 OA 接口尚未连接'},
ocr:{kind:'document',title:'文字识别请求',sub:'输入图片或 PDF 后查看逐页文字、坐标和置信度；调用方负责业务判断。',items:['文件校验','页码范围','识别结果','区域补识'],foot:'OCR 模型进程尚未连接'},
translation:{kind:'document',title:'Word 翻译任务',sub:'保留原文表格、格式与模板，核对后领取双语 Word、对照 Word 和 ZIP。',items:['上传 Word','抽取段落','翻译回写','下载产物'],foot:'翻译模型及文件处理服务尚未连接'},
reception:{kind:'chat',title:'模拟客服接待',sub:'按训练计划与 AI 买家逐轮对话；SOP 提示和训练评分在各页面单独查看。',items:['训练计划','买家对话','实时提示','训练报告'],foot:'AI 买家与评分服务尚未连接'},
'overseas-qa':{kind:'quality',title:'待质检会话',sub:'核对 QuickCEP 消息完整性，再按正式规则评分、主管复核、处理申诉。',items:['会话原文','评分规则','扣分发现','主管结论'],foot:'会话、模型与正式评分接口尚未连接'},
autorecruit:{kind:'pipeline',title:'候选筛选流程',sub:'按岗位硬门槛采集候选，再由 HR 审核匹配理由及触达风险。',items:['岗位方案','候选采集','HR 决策','触达确认'],foot:'招聘平台身份及候选数据尚未连接'},
meeting:{kind:'calendar',title:'会议室预订',sub:'解析日期、时长、成员与设备，查询忙闲后用一次性确认卡创建日程。',items:['自然语言需求','成员忙闲','房间候选','确认预订'],foot:'飞书身份、忙闲和日程接口尚未连接'},
amazon:{kind:'quality',title:'活动 Listing 检查',sub:'仅在活动时间窗口核查买家页价格、配送和 Buy Box；失败项需二次复核。',items:['价格','配送','Buy Box','异常复核'],foot:'Amazon 页面抓取及活动规则尚未连接'},
kol:{kind:'timeline',title:'授权有效期',sub:'到期前 D-3 与过期后 D+7 分阶段提醒，并跟踪知晓、续约或下架。',items:['授权台账','到期提醒','责任处理','周报汇总'],foot:'授权台账和通知服务尚未连接'},
bridge:{kind:'tree',title:'飞书 Wiki 同步范围',sub:'只遍历获授权的根节点；读取正文、切片，并把来源与跳过原因交给主平台。',items:['根节点','文档遍历','段落切片','平台交付'],foot:'飞书 Wiki 与主平台知识库尚未连接'},
ipl:{kind:'quality',title:'图片识别队列',sub:'按 IPL 或 MASK 选择 ONNX 模型；概率与双阈值判定无法确定时转人工。',items:['图片请求','模型版本','判定码','人工复核'],foot:'模型文件与识别服务尚未连接'},
caddy:{kind:'routes',title:'网关路径规则',sub:'规范化尾斜杠并按路径前缀转发；未知路径返回 404。',items:['入口路径','308 规范化','上游代理','404 未匹配'],foot:'当前页面不修改真实网关配置'},
deploy:{kind:'pipeline',title:'受管项目发布',sub:'登记项目运行方式与健康合同，执行发布、重启或回滚，记录步骤与回执。',items:['项目注册','部署操作','步骤日志','健康检查'],foot:'部署控制接口与执行权限尚未连接'},
ops:{kind:'monitor',title:'服务健康观察',sub:'连续异常达到安全门槛后先记录恢复意图，再查询回执与冷却状态。',items:['期望状态','连续样本','恢复意图','回执冷却'],foot:'观察快照与受控恢复接口尚未连接'}
};
function render(id,rows){const x=scenes[id];if(!x)return '';const item=x.items.map((v,i)=>'<div class="scene-item"><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+h(v)+'</strong><small>等待真实数据</small></div>').join('');
let body='';
if(x.kind==='chat')body='<div class="scene-chat"><div class="scene-chat-side"><b>会话</b><p>连接身份服务后加载会话列表</p><div>＋ 新会话</div></div><div class="scene-chat-main"><span>✳</span><h4>'+h(x.title)+'</h4><p>'+h(x.sub)+'</p><div class="scene-chat-prompt">输入业务问题或对话内容 · 当前仅可保存本机草稿</div></div></div>';
else if(x.kind==='studio')body='<div class="scene-studio"><div class="scene-studio-preview">◈<small>画面 / 视频预览区<br>等待生成产物</small></div><div class="scene-studio-controls"><b>创作参数</b>'+x.items.map(t=>'<div>'+h(t)+'<span>待配置</span></div>').join('')+'</div></div>';
else if(x.kind==='calendar')body='<div class="scene-calendar"><div class="scene-calendar-grid">'+['周一','周二','周三','周四','周五'].map(t=>'<b>'+t+'</b>').join('')+Array.from({length:20},()=>'<i></i>').join('')+'</div><aside><b>会议条件</b><p>确认日期与成员后显示可预约房间。</p><span>等待飞书忙闲数据</span></aside></div>';
else if(['document','files','tree'].includes(x.kind))body='<div class="scene-document"><aside><b>'+h(x.kind==='tree'?'授权节点':'资料目录')+'</b>'+x.items.map(t=>'<div>▸ '+h(t)+'</div>').join('')+'</aside><section><span>▤</span><h4>'+h(x.title)+'</h4><p>'+h(x.sub)+'</p><small>文件列表与内容需要连接原系统</small></section></div>';
else if(x.kind==='timeline')body='<div class="scene-timeline">'+x.items.map((t,i)=>'<div><span>'+['D-3','D0','D+7','周报'][i]+'</span><b>'+h(t)+'</b><small>状态待接入</small></div>').join('')+'</div>';
else if(['quality','labels','report'].includes(x.kind))body='<div class="scene-review"><div class="scene-review-lead"><b>'+h(x.title)+'</b><p>'+h(x.sub)+'</p><span>证据与数据源未接入</span></div><div class="scene-review-grid">'+item+'</div></div>';
else if(['pipeline','transfer','monitor','routes','checklist'].includes(x.kind))body='<div class="scene-pipeline">'+item+'</div>';
else body='<div class="scene-apps">'+item+'</div>';
return '<section class="modern-panel project-scene"><div class="scene-heading"><div><div class="panel-label">'+h(x.kind.toUpperCase())+' / '+h(id.toUpperCase())+'</div><h3>'+h(x.title)+'</h3><p>'+h(x.sub)+'</p></div><span>业务界面</span></div>'+body+'<div class="scene-foot"><span>◌</span> '+h(x.foot)+'。本页面不会显示虚构的业务结果。</div></section>'}
window.PROJECT_SCENES={render};
})();
