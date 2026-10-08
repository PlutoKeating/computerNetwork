import type { Glossary } from './types.ts';

const terms: Glossary = {
  port: {
    en: 'Port',
    zh: '端口',
    words: [['Port', '港口、端口']],
    plain: '像港口的泊位号：IP 地址找到主机，端口号再找到主机上具体的进程。',
  },
  'source-port': {
    en: 'Source Port',
    zh: '源端口',
    words: [
      ['Source', '来源'],
      ['Port', '端口'],
    ],
    plain: '发送方进程使用的端口号，告诉对方“我从哪个端口发来”。',
  },
  'destination-port': {
    en: 'Destination Port',
    zh: '目的端口',
    words: [
      ['Destination', '目的地'],
      ['Port', '端口'],
    ],
    plain: '接收方进程的端口号，决定数据交给对方主机上的哪个程序。',
  },
  reliable: {
    en: 'Reliable',
    zh: '可靠',
    words: [['Reliable', '可靠的']],
    plain: '数据不丢、不错、不乱序、不重复地交给对方。TCP 是可靠的。',
  },
  unreliable: {
    en: 'Unreliable',
    zh: '不可靠',
    words: [
      ['Un', '不'],
      ['reliable', '可靠的'],
    ],
    plain: '尽力发送，但丢了、乱序了都不管。UDP 和 IP 都是不可靠的。',
  },
  'reliable-delivery': {
    en: 'Reliable Delivery',
    zh: '可靠交付',
    words: [
      ['Reliable', '可靠的'],
      ['Delivery', '交付、投递'],
    ],
    plain: '像挂号信：保证完整、按顺序送到对方手里，丢了会补发。',
  },
  'congestion-control': {
    en: 'Congestion Control',
    zh: '拥塞控制',
    words: [
      ['Congestion', '拥堵、拥塞'],
      ['Control', '控制'],
    ],
    plain: '控制“堵车”：发送方根据网络（路由器）的拥堵程度调整发送速度。',
  },
  'error-recovery': {
    en: 'Error Recovery',
    zh: '差错恢复',
    words: [
      ['Error', '差错'],
      ['Recovery', '恢复'],
    ],
    plain: '出了错能“恢复”：发现坏段就丢掉，靠重传把正确的数据补回来。',
  },
  'three-way-handshake': {
    en: 'Three-way Handshake',
    zh: '三次握手',
    words: [
      ['Three', '三'],
      ['way', '方向、次'],
      ['Hand', '手'],
      ['shake', '握、摇'],
    ],
    plain: '建立连接时双方来回“握三次手”：SYN、SYN+ACK、ACK。',
  },
  'four-way-handshake': {
    en: 'Four-way Handshake',
    zh: '四次挥手',
    words: [
      ['Four', '四'],
      ['way', '方向、次'],
      ['Hand', '手'],
      ['shake', '握、摇'],
    ],
    plain: '释放连接时两个方向各发一个 FIN、各回一个 ACK，共四次。英文仍叫 handshake，中文习惯叫“挥手”。',
  },
  'point-to-point': {
    en: 'Point-to-Point',
    zh: '点对点',
    words: [
      ['Point', '点'],
      ['to', '对、到'],
      ['Point', '点'],
    ],
    plain: '一条连接只连两个端点，一对一，不支持广播和组播。',
  },
  'byte-stream': {
    en: 'Byte Stream',
    zh: '字节流',
    words: [
      ['Byte', '字节'],
      ['Stream', '流'],
    ],
    plain: '数据像一条由字节组成的水流，TCP 只管按顺序送字节，不保留应用层每条报文的边界。',
  },
  'acknowledgment-number': {
    en: 'Acknowledgment Number',
    zh: '确认号',
    words: [
      ['Acknowledgment', '确认、告知收到'],
      ['Number', '编号'],
    ],
    plain: '“我已收到”的编号：告诉对方下一个期望收到的字节编号。',
  },
  isn: {
    abbr: 'ISN',
    en: 'Initial Sequence Number',
    zh: '初始序列号',
    words: [
      ['Initial', '初始的、最开始的'],
      ['Sequence', '序列'],
      ['Number', '编号'],
    ],
    plain: '连接开始时选的第一个序列号，随机选取。',
  },
  'data-offset': {
    en: 'Data Offset',
    zh: '数据偏移',
    words: [
      ['Data', '数据'],
      ['Offset', '偏移量'],
    ],
    plain: '数据部分离段的开头“偏”了多远，也就是头部有多长（单位 4 字节）。',
  },
  checksum: {
    en: 'Checksum',
    zh: '校验和',
    words: [
      ['Check', '校验'],
      ['sum', '和'],
    ],
    plain: '把数据加起来得到的“和”，用来检查传输中有没有出错。',
  },
  'urgent-pointer': {
    en: 'Urgent Pointer',
    zh: '紧急指针',
    words: [
      ['Urgent', '紧急的'],
      ['Pointer', '指针'],
    ],
    plain: '指向紧急数据末尾的位置，URG 标志为 1 时才有效。',
  },
  mss: {
    abbr: 'MSS',
    en: 'Maximum Segment Size',
    zh: '最大报文段长度',
    words: [
      ['Maximum', '最大的'],
      ['Segment', '段'],
      ['Size', '大小'],
    ],
    plain: '一个 TCP 段最多能装多少字节数据，建立连接时双方在选项里告诉对方。',
  },
  syn: {
    abbr: 'SYN',
    en: 'Synchronize',
    zh: '同步',
    words: [['Synchronize', '同步、使一致']],
    plain: '“同步”：建立连接时双方对齐各自的起始序列号。',
  },
  fin: {
    abbr: 'FIN',
    en: 'Finish',
    zh: '结束',
    words: [['Finish', '结束、完成']],
    plain: '“我说完了”：本方数据发完，请求释放这个方向的连接。',
  },
  rst: {
    abbr: 'RST',
    en: 'Reset',
    zh: '重置',
    words: [['Reset', '重置、复位']],
    plain: '“作废重来”：出现严重错误，立即重置连接，不再挥手。',
  },
  psh: {
    abbr: 'PSH',
    en: 'Push',
    zh: '推送',
    words: [['Push', '推、推送']],
    plain: '“推上去”：接收方别等缓存攒满，马上把数据交给应用程序。',
  },
  urg: {
    abbr: 'URG',
    en: 'Urgent',
    zh: '紧急',
    words: [['Urgent', '紧急的']],
    plain: '“有急件”：本段含紧急数据，紧急指针字段有效。',
  },
  'half-close': {
    en: 'Half-close',
    zh: '半关闭',
    words: [
      ['Half', '一半'],
      ['close', '关闭'],
    ],
    plain: '只关了一个方向：一方不再发数据，另一方还可以继续发。',
  },
  'fin-wait-1': {
    en: 'FIN-WAIT-1',
    zh: 'FIN-WAIT-1 状态',
    words: [
      ['FIN', '结束报文'],
      ['WAIT', '等待'],
      ['1', '第 1 阶段'],
    ],
    plain: '发出 FIN 后“等待”对方确认的第一个阶段。',
  },
  'time-wait': {
    en: 'TIME-WAIT',
    zh: 'TIME-WAIT 状态',
    words: [
      ['TIME', '时间'],
      ['WAIT', '等待'],
    ],
    plain: '主动关闭方发完最后一个 ACK 后，再“等一段时间”（2MSL）才真正关闭，防止最后的 ACK 丢失。',
  },
  msl: {
    abbr: 'MSL',
    en: 'Maximum Segment Lifetime',
    zh: '报文最大生存时间',
    words: [
      ['Maximum', '最大的'],
      ['Segment', '报文段'],
      ['Lifetime', '寿命、生存时间'],
    ],
    plain: '一个报文段在网络里最多能“活”多久，超过就被丢弃。',
  },
  rwnd: {
    abbr: 'rwnd',
    en: 'Receive Window',
    zh: '接收窗口',
    words: [
      ['Receive', '接收'],
      ['Window', '窗口'],
    ],
    plain: '接收方缓存还剩多少空间，写在窗口大小字段里，用于流量控制。缩写取 receive window 的 r + wnd。',
  },
  cwnd: {
    abbr: 'cwnd',
    en: 'Congestion Window',
    zh: '拥塞窗口',
    words: [
      ['Congestion', '拥塞'],
      ['Window', '窗口'],
    ],
    plain: '发送方根据网络拥堵程度自己估计的窗口，用于拥塞控制。缩写取 congestion window 的 c + wnd。',
  },
  'persist-timer': {
    en: 'Persist Timer',
    zh: '持续计时器',
    words: [
      ['Persist', '坚持、持续'],
      ['Timer', '计时器'],
    ],
    plain: '窗口为 0 时“坚持”定期发探测段的计时器，防止双方互相干等。',
  },
  'slow-start': {
    en: 'Slow Start',
    zh: '慢启动',
    words: [
      ['Slow', '慢'],
      ['Start', '启动'],
    ],
    plain: '“从小开始”：cwnd 从 1 起步，每轮翻倍。名字叫慢，指起点低，增长其实很快。',
  },
  'congestion-avoidance': {
    en: 'Congestion Avoidance',
    zh: '拥塞避免',
    words: [
      ['Congestion', '拥塞'],
      ['Avoidance', '避免'],
    ],
    plain: '“小心避免堵车”：cwnd 到达门限后改为每轮只加 1，慢慢试探。',
  },
  'fast-retransmit': {
    en: 'Fast Retransmit',
    zh: '快速重传',
    words: [
      ['Fast', '快速'],
      ['Re', '重新'],
      ['transmit', '传送'],
    ],
    plain: '“快速”重发：收到 3 个重复 ACK 就立即重传缺失的段，不等计时器超时。',
  },
  'fast-recovery': {
    en: 'Fast Recovery',
    zh: '快速恢复',
    words: [
      ['Fast', '快速'],
      ['Recovery', '恢复'],
    ],
    plain: '“快速”回到正常：快速重传后 cwnd 减半后继续拥塞避免，不必从 1 重新慢启动。',
  },
  ssthresh: {
    abbr: 'ssthresh',
    en: 'Slow Start Threshold',
    zh: '慢启动门限',
    words: [
      ['Slow', '慢'],
      ['Start', '启动'],
      ['Threshold', '门限、门槛'],
    ],
    plain: '慢启动的“门槛”：cwnd 低于它时翻倍增长，达到它后改为线性增长。缩写 ss = slow start，thresh = threshold。',
  },
  'duplicate-ack': {
    en: 'Duplicate ACK',
    zh: '重复 ACK',
    words: [
      ['Duplicate', '重复的'],
      ['ACK', '确认'],
    ],
    plain: '接收方反复发同一个确认号，表示中间缺了一段，后面的段却到了。',
  },
  'pseudo-header': {
    en: 'Pseudo-header',
    zh: '伪头部',
    words: [
      ['Pseudo', '伪的、假的'],
      ['header', '头部'],
    ],
    plain: '“假头部”：只在计算校验和时临时拼上去，并不真的发送。',
  },
  misdelivery: {
    en: 'Misdelivery',
    zh: '误交付',
    words: [
      ['Mis', '错误地'],
      ['delivery', '交付、投递'],
    ],
    plain: '“投错了”：分组被送到了错误的主机或错误的协议。',
  },
  'ones-complement-sum': {
    en: "One's Complement Sum",
    zh: '反码求和',
    words: [
      ["One's", '1 的'],
      ['Complement', '补数、反码'],
      ['Sum', '求和'],
    ],
    plain: '按 16 位相加，溢出的进位加回最低位，最后整体取反，得到校验和。',
  },
  'well-known-port': {
    en: 'Well-known Port',
    zh: '熟知端口',
    words: [
      ['Well', '广泛地'],
      ['known', '知道的'],
      ['Port', '端口'],
    ],
    plain: '“大家都知道的”端口：小于 1024，留给标准服务，如 HTTP 80、DNS 53。',
  },
  'registered-port': {
    en: 'Registered Port',
    zh: '登记端口',
    words: [
      ['Registered', '已登记的'],
      ['Port', '端口'],
    ],
    plain: '向 IANA 登记过的端口，1024–49151，给常见应用使用。',
  },
  'dynamic-port': {
    en: 'Dynamic Port',
    zh: '动态端口',
    words: [
      ['Dynamic', '动态的'],
      ['Port', '端口'],
    ],
    plain: '临时“动态”分配的端口，49152–65535，客户端发起连接时随机取一个。',
  },
  iana: {
    abbr: 'IANA',
    en: 'Internet Assigned Numbers Authority',
    zh: '互联网号码分配机构',
    words: [
      ['Internet', '互联网'],
      ['Assigned', '分配的'],
      ['Numbers', '号码'],
      ['Authority', '管理机构'],
    ],
    plain: '负责“分配号码”的机构：端口号、协议号、IP 地址块都由它统一管理。',
  },
  http: {
    abbr: 'HTTP',
    en: 'HyperText Transfer Protocol',
    zh: '超文本传输协议',
    words: [
      ['Hyper', '超'],
      ['Text', '文本'],
      ['Transfer', '传输'],
      ['Protocol', '协议'],
    ],
    plain: '传“超文本”（带链接的网页）的协议，浏览网页用它，TCP 80 端口。',
  },
  https: {
    abbr: 'HTTPS',
    en: 'HyperText Transfer Protocol Secure',
    zh: '安全超文本传输协议',
    words: [
      ['Hyper', '超'],
      ['Text', '文本'],
      ['Transfer', '传输'],
      ['Protocol', '协议'],
      ['Secure', '安全的'],
    ],
    plain: '加密的 HTTP，TCP 443 端口。',
  },
  ftp: {
    abbr: 'FTP',
    en: 'File Transfer Protocol',
    zh: '文件传输协议',
    words: [
      ['File', '文件'],
      ['Transfer', '传输'],
      ['Protocol', '协议'],
    ],
    plain: '专门传文件的协议，TCP 21 端口传命令，20 端口传数据。',
  },
  tftp: {
    abbr: 'TFTP',
    en: 'Trivial File Transfer Protocol',
    zh: '简单文件传输协议',
    words: [
      ['Trivial', '简单的、琐碎的'],
      ['File', '文件'],
      ['Transfer', '传输'],
      ['Protocol', '协议'],
    ],
    plain: '“简化版”FTP，跑在 UDP 69 端口上，功能很少。',
  },
  smtp: {
    abbr: 'SMTP',
    en: 'Simple Mail Transfer Protocol',
    zh: '简单邮件传输协议',
    words: [
      ['Simple', '简单的'],
      ['Mail', '邮件'],
      ['Transfer', '传输'],
      ['Protocol', '协议'],
    ],
    plain: '发送邮件用的协议，TCP 25 端口。',
  },
  ssh: {
    abbr: 'SSH',
    en: 'Secure Shell',
    zh: '安全外壳协议',
    words: [
      ['Secure', '安全的'],
      ['Shell', '外壳（命令行）'],
    ],
    plain: '加密的远程命令行登录，TCP 22 端口。',
  },
  snmp: {
    abbr: 'SNMP',
    en: 'Simple Network Management Protocol',
    zh: '简单网络管理协议',
    words: [
      ['Simple', '简单的'],
      ['Network', '网络'],
      ['Management', '管理'],
      ['Protocol', '协议'],
    ],
    plain: '管理员远程查看和管理网络设备用的协议，UDP 161 端口。',
  },
  voip: {
    abbr: 'VoIP',
    en: 'Voice over IP',
    zh: 'IP 语音',
    words: [
      ['Voice', '语音'],
      ['over', '在……之上'],
      ['IP', 'IP 网络'],
    ],
    plain: '把电话语音放在 IP 网络上传，实时性要求高，常用 UDP。',
  },
  tpdu: {
    abbr: 'TPDU',
    en: 'Transport Protocol Data Unit',
    zh: '传输协议数据单元',
    words: [
      ['Transport', '传输'],
      ['Protocol', '协议'],
      ['Data', '数据'],
      ['Unit', '单元'],
    ],
    plain: '传输层实体之间交换的数据单元的统称，TCP 中叫段，UDP 中叫数据报。',
  },
  'nagle-algorithm': {
    en: 'Nagle Algorithm',
    zh: 'Nagle 算法',
    words: [
      ['Nagle', '纳格尔（发明者的姓）'],
      ['Algorithm', '算法'],
    ],
    plain: '以发明者 Nagle 命名：小数据先攒着，等确认回来再合成一个段发出。',
  },
  'silly-window-syndrome': {
    en: 'Silly Window Syndrome',
    zh: '糊涂窗口综合征',
    words: [
      ['Silly', '傻的、糊涂的'],
      ['Window', '窗口'],
      ['Syndrome', '综合征'],
    ],
    plain: '窗口每次只开 1 个字节，发送方就发 1 字节的段，像犯傻一样浪费带宽。',
  },
};

export default terms;
