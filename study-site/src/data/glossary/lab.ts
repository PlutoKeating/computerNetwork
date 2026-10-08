import type { Glossary } from './types.ts';

const terms: Glossary = {
  // ---- Task 1: Wireshark / traffic analysis
  wireshark: {
    en: 'Wireshark',
    zh: 'Wireshark 抓包工具',
    words: [
      ['Wire', '线缆'],
      ['shark', '鲨鱼'],
    ],
    plain: '“网线里的鲨鱼”：守在网卡上，把经过的每个分组都咬下来给你看。',
  },
  'network-traffic-analysis': {
    en: 'Network Traffic Analysis',
    zh: '网络流量分析',
    words: [
      ['Network', '网络'],
      ['Traffic', '流量、交通'],
      ['Analysis', '分析'],
    ],
    plain: '把网络里来往的数据看成路上的车流，抓下来逐个分析。',
  },
  'network-interface': {
    en: 'Network Interface',
    zh: '网卡（网络接口）',
    words: [
      ['Network', '网络'],
      ['Interface', '接口'],
    ],
    plain: '主机接入网络的那个“口”，例如有线网卡、无线网卡；Wireshark 要先选在哪个口上抓包。',
  },
  'capture-filter': {
    en: 'Capture Filter',
    zh: '捕获过滤器',
    words: [
      ['Capture', '捕获、抓取'],
      ['Filter', '过滤器'],
    ],
    plain: '“抓的时候就过滤”：不符合条件的分组根本不保存。',
  },
  'display-filter': {
    en: 'Display Filter',
    zh: '显示过滤器',
    words: [
      ['Display', '显示'],
      ['Filter', '过滤器'],
    ],
    plain: '“看的时候才过滤”：分组都已抓下，只是把不符合条件的行藏起来。',
  },
  'packet-list': {
    en: 'Packet List',
    zh: '分组列表',
    words: [
      ['Packet', '分组'],
      ['List', '列表'],
    ],
    plain: 'Wireshark 上方窗格：一行一个分组的清单。',
  },
  'packet-details': {
    en: 'Packet Details',
    zh: '分组详情',
    words: [
      ['Packet', '分组'],
      ['Details', '详细内容'],
    ],
    plain: 'Wireshark 中间窗格：把选中的分组按层展开，逐个字段看。',
  },
  'packet-bytes': {
    en: 'Packet Bytes',
    zh: '分组字节',
    words: [
      ['Packet', '分组'],
      ['Bytes', '字节'],
    ],
    plain: 'Wireshark 下方窗格：分组的原始十六进制字节。',
  },
  'follow-tcp-stream': {
    en: 'Follow TCP Stream',
    zh: '追踪 TCP 流',
    words: [
      ['Follow', '跟随、追踪'],
      ['TCP', '传输控制协议'],
      ['Stream', '流'],
    ],
    plain: '顺着一条 TCP 连接跟到底，把双方来往的数据按顺序拼起来看。',
  },
  wlan: {
    abbr: 'WLAN',
    en: 'Wireless Local Area Network',
    zh: '无线局域网',
    words: [
      ['Wireless', '无线的'],
      ['Local', '本地的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '不用网线的局域网，即 Wi-Fi。',
  },

  // ---- TCP handshake
  'relative-sequence-number': {
    en: 'Relative Sequence Number',
    zh: '相对序列号',
    words: [
      ['Relative', '相对的'],
      ['Sequence', '序列'],
      ['Number', '编号'],
    ],
    plain: 'Wireshark 把 ISN 当作 0，显示“相对于起点”的编号，方便阅读。',
  },
  'handshake-failure': {
    en: 'Hand-shaking Failure',
    zh: '握手失败',
    words: [
      ['Hand', '手'],
      ['shaking', '握'],
      ['Failure', '失败'],
    ],
    plain: '三次握手没能完成，连接建不起来。',
  },
  'connection-refused': {
    en: 'Connection Refused',
    zh: '连接被拒绝',
    words: [
      ['Connection', '连接'],
      ['Refused', '被拒绝'],
    ],
    plain: '对方主机在线，但那个端口没人监听，直接回 RST 拒绝。',
  },
  'connection-timed-out': {
    en: 'Connection Timed Out',
    zh: '连接超时',
    words: [
      ['Connection', '连接'],
      ['Timed', '计时'],
      ['Out', '到点、用完'],
    ],
    plain: '“连接的等待时间用完了”：SYN 发出去一直没回应，重传几次后放弃。',
  },
  'exponential-backoff': {
    en: 'Exponential Backoff',
    zh: '指数退避',
    words: [
      ['Exponential', '指数的'],
      ['Back', '向后'],
      ['off', '离开'],
    ],
    plain: '“按指数往后退”：每失败一次，等待时间翻倍（1、2、4、8 秒……）。',
  },
  'half-open-connection': {
    en: 'Half-open Connection',
    zh: '半开连接',
    words: [
      ['Half', '一半'],
      ['open', '打开'],
      ['Connection', '连接'],
    ],
    plain: '“只开了一半的连接”：服务器回了 SYN-ACK，还没等到第三个 ACK。',
  },
  'syn-flood': {
    en: 'SYN Flood',
    zh: 'SYN 洪泛攻击',
    words: [
      ['SYN', '同步（建连请求）'],
      ['Flood', '洪水'],
    ],
    plain: '“建连请求的洪水”：攻击者狂发 SYN 却不完成握手，把服务器的半开连接队列塞满。',
  },

  // ---- ARP / ICMP
  'arp-request': {
    en: 'ARP Request',
    zh: 'ARP 请求',
    words: [
      ['ARP', '地址解析协议'],
      ['Request', '请求'],
    ],
    plain: '在局域网里广播喊话：“谁有这个 IP？请告诉我你的 MAC。”',
  },
  'arp-reply': {
    en: 'ARP Reply',
    zh: 'ARP 响应',
    words: [
      ['ARP', '地址解析协议'],
      ['Reply', '回复'],
    ],
    plain: '拥有该 IP 的主机单独回一句：“这个 IP 在我这，我的 MAC 是……”。',
  },
  'arp-cache': {
    en: 'ARP Cache',
    zh: 'ARP 缓存（ARP 表）',
    words: [
      ['ARP', '地址解析协议'],
      ['Cache', '缓存'],
    ],
    plain: '把问到的“IP ↔ MAC”对应关系暂存起来，下次直接查表，不用再广播。',
  },
  'echo-request': {
    en: 'Echo Request',
    zh: '回显请求',
    words: [
      ['Echo', '回声'],
      ['Request', '请求'],
    ],
    plain: '“请回声”：ping 发出的 ICMP 类型 8，请对方原样回一声。',
  },
  'echo-reply': {
    en: 'Echo Reply',
    zh: '回显应答',
    words: [
      ['Echo', '回声'],
      ['Reply', '回复'],
    ],
    plain: '“回声来了”：对方回的 ICMP 类型 0，收到就说明能通。',
  },
  'destination-unreachable': {
    en: 'Destination Unreachable',
    zh: '目的不可达',
    words: [
      ['Destination', '目的地'],
      ['Unreachable', '无法到达'],
    ],
    plain: 'ICMP 类型 3：“目的地到不了”，例如没有路由或端口没人监听。',
  },
  'time-exceeded': {
    en: 'Time Exceeded',
    zh: '超时（TTL 耗尽）',
    words: [
      ['Time', '时间'],
      ['Exceeded', '超过'],
    ],
    plain: 'ICMP 类型 11：“生存时间用完了”，分组的 TTL 减到 0 被路由器丢弃。',
  },
  redirect: {
    en: 'Redirect',
    zh: '重定向',
    words: [
      ['Re', '重新'],
      ['direct', '指引方向'],
    ],
    plain: 'ICMP 类型 5：路由器提醒主机“下次换条路走，那个下一跳更好”。',
  },
  traceroute: {
    en: 'Traceroute',
    zh: '路由跟踪（tracert）',
    words: [
      ['Trace', '追踪'],
      ['route', '路由、路径'],
    ],
    plain: '“追踪路径”：逐个增大 TTL，让沿途路由器依次回“超时”，从而列出每一跳。',
  },
  ping: {
    en: 'Ping',
    zh: 'ping 连通性测试',
    words: [['Ping', '声呐的“乒”声']],
    plain: '像声呐发一声“乒”等回声：发回显请求，收到回显应答就说明对方可达。',
  },
  'default-gateway': {
    en: 'Default Gateway',
    zh: '默认网关',
    words: [
      ['Default', '默认的'],
      ['Gateway', '网关、大门'],
    ],
    plain: '“默认走的那扇大门”：发往其他网段的分组都先交给它，通常是本网段的路由器接口。',
  },

  // ---- Task 2: router basics
  'packet-tracer': {
    en: 'Cisco Packet Tracer',
    zh: 'Cisco Packet Tracer 网络模拟器',
    words: [
      ['Cisco', '思科（公司名）'],
      ['Packet', '分组'],
      ['Tracer', '追踪器'],
    ],
    plain: '思科出的“分组追踪器”：在电脑上搭虚拟拓扑、配路由器，还能一步步看分组怎么走。',
  },
  workstation: {
    en: 'Workstation',
    zh: '工作站（PC）',
    words: [
      ['Work', '工作'],
      ['station', '站点'],
    ],
    plain: '“工作用的站点”：拓扑图里接在交换机上的 PC。',
  },
  'network-topology': {
    en: 'Network Topology',
    zh: '网络拓扑',
    words: [
      ['Network', '网络'],
      ['Topology', '拓扑（连接结构）'],
    ],
    plain: '设备之间怎么连线的“结构图”。',
  },
  'c-class-network': {
    en: 'C-class Network',
    zh: 'C 类网络',
    words: [
      ['C', 'C'],
      ['class', '类别'],
      ['Network', '网络'],
    ],
    plain: '有类寻址中的 C 类：前 24 位是网络号，每个网络最多 254 台主机，如 192.168.1.0。',
  },
  console: {
    en: 'Console',
    zh: '控制台',
    words: [['Console', '控制台']],
    plain: '路由器上专门的管理口，用 Console 线直连电脑，第一次配置必须走它。',
  },
  'remote-login': {
    en: 'Remote Login',
    zh: '远程登录',
    words: [
      ['Remote', '远程的'],
      ['Login', '登录'],
    ],
    plain: '人不在设备旁边，通过网络登录到路由器上操作。',
  },
  telnet: {
    abbr: 'Telnet',
    en: 'Teletype Network',
    zh: 'Telnet 远程终端协议',
    words: [
      ['Teletype', '电传打字机（终端）'],
      ['Network', '网络'],
    ],
    plain: '“通过网络用的终端”：远程登录协议，TCP 23 端口，明文传输。',
  },
  rsa: {
    abbr: 'RSA',
    en: 'Rivest Shamir Adleman',
    zh: 'RSA 公钥加密算法',
    words: [
      ['Rivest', '李维斯特（人名）'],
      ['Shamir', '沙米尔（人名）'],
      ['Adleman', '阿德曼（人名）'],
    ],
    plain: '三位发明者姓氏的首字母；SSH 用它生成密钥对来加密登录过程。',
  },
  vty: {
    abbr: 'VTY',
    en: 'Virtual Teletype',
    zh: '虚拟终端线路',
    words: [
      ['Virtual', '虚拟的'],
      ['Teletype', '电传打字终端'],
    ],
    plain: '“虚拟的终端”：远程登录（Telnet/SSH）用的线路，line vty 0 4 表示 5 条。',
  },
  'user-exec-mode': {
    en: 'User EXEC Mode',
    zh: '用户模式',
    words: [
      ['User', '用户'],
      ['EXEC', '执行（execute）'],
      ['Mode', '模式'],
    ],
    plain: '“普通用户执行命令的模式”：提示符 Router>，只能看少量信息。',
  },
  'privileged-exec-mode': {
    en: 'Privileged EXEC Mode',
    zh: '特权模式',
    words: [
      ['Privileged', '有特权的'],
      ['EXEC', '执行（execute）'],
      ['Mode', '模式'],
    ],
    plain: '“有特权的执行模式”：提示符 Router#，能看全部信息、保存配置。',
  },
  'global-configuration-mode': {
    en: 'Global Configuration Mode',
    zh: '全局配置模式',
    words: [
      ['Global', '全局的'],
      ['Configuration', '配置'],
      ['Mode', '模式'],
    ],
    plain: '“对整台设备做配置的模式”：提示符 Router(config)#。',
  },
  'interface-configuration-mode': {
    en: 'Interface Configuration Mode',
    zh: '接口配置模式',
    words: [
      ['Interface', '接口'],
      ['Configuration', '配置'],
      ['Mode', '模式'],
    ],
    plain: '“只配某一个接口的模式”：提示符 Router(config-if)#。',
  },
  'line-configuration-mode': {
    en: 'Line Configuration Mode',
    zh: '线路配置模式',
    words: [
      ['Line', '线路'],
      ['Configuration', '配置'],
      ['Mode', '模式'],
    ],
    plain: '“配置登录线路的模式”：Console 或 VTY 的密码、登录方式，提示符 (config-line)#。',
  },
  'router-configuration-mode': {
    en: 'Router Configuration Mode',
    zh: '路由协议配置模式',
    words: [
      ['Router', '路由（协议）'],
      ['Configuration', '配置'],
      ['Mode', '模式'],
    ],
    plain: '“配置路由协议的模式”：输入 router rip / router ospf 1 后进入，提示符 (config-router)#。',
  },
  prompt: {
    en: 'Prompt',
    zh: '提示符',
    words: [['Prompt', '提示']],
    plain: '命令行开头那段提示文字，如 Router#，看它就知道当前在哪个模式。',
  },
  interface: {
    en: 'Interface',
    zh: '接口',
    words: [
      ['Inter', '在……之间'],
      ['face', '面'],
    ],
    plain: '“两边之间的接触面”：路由器上连网线或串口线的口，每个接口属于一个网络。',
  },
  'serial-interface': {
    en: 'Serial Interface',
    zh: '串行接口（串口）',
    words: [
      ['Serial', '串行的'],
      ['Interface', '接口'],
    ],
    plain: '“一位接一位串着发的接口”：实验中 R1 和 R2 之间的广域网链路用它连接。',
  },
  dce: {
    abbr: 'DCE',
    en: 'Data Circuit-terminating Equipment',
    zh: '数据电路端接设备',
    words: [
      ['Data', '数据'],
      ['Circuit', '电路'],
      ['terminating', '端接、终结'],
      ['Equipment', '设备'],
    ],
    plain: '“数据电路的终端那一侧设备”：串行链路中提供时钟的一端，要配 clock rate。',
  },
  dte: {
    abbr: 'DTE',
    en: 'Data Terminal Equipment',
    zh: '数据终端设备',
    words: [
      ['Data', '数据'],
      ['Terminal', '终端'],
      ['Equipment', '设备'],
    ],
    plain: '“使用数据的终端设备”：串行链路中跟随时钟的一端，不配 clock rate。',
  },
  'clock-rate': {
    en: 'Clock Rate',
    zh: '时钟频率',
    words: [
      ['Clock', '时钟'],
      ['Rate', '速率'],
    ],
    plain: '“时钟打拍子的速度”：DCE 端给串行链路定的发送节拍（bps），如 64000。',
  },
  hostname: {
    en: 'Host Name',
    zh: '主机名',
    words: [
      ['Host', '主机'],
      ['Name', '名字'],
    ],
    plain: '给设备起的名字，配好后提示符从 Router 变成 R1。',
  },
  shutdown: {
    en: 'Shutdown',
    zh: '关闭（接口）',
    words: [
      ['Shut', '关'],
      ['down', '下'],
    ],
    plain: '“关掉”：路由器接口默认处于 shutdown，要用 no shutdown 打开。',
  },
  'running-config': {
    abbr: 'running-config',
    en: 'Running Configuration',
    zh: '当前运行配置',
    words: [
      ['Running', '正在运行的'],
      ['Configuration', '配置'],
    ],
    plain: '“正在跑的配置”：存在内存里，改了立即生效，断电就丢。',
  },
  'startup-config': {
    abbr: 'startup-config',
    en: 'Startup Configuration',
    zh: '启动配置',
    words: [
      ['Startup', '启动'],
      ['Configuration', '配置'],
    ],
    plain: '“开机时加载的配置”：存在 NVRAM 里，copy running-config startup-config 后重启不丢。',
  },
  nvram: {
    abbr: 'NVRAM',
    en: 'Non-Volatile Random Access Memory',
    zh: '非易失性随机存取存储器',
    words: [
      ['Non', '非、不'],
      ['Volatile', '易挥发的（断电即失）'],
      ['Random', '随机'],
      ['Access', '存取'],
      ['Memory', '存储器'],
    ],
    plain: '“断电也不丢的内存”：路由器用它保存启动配置。',
  },
  ios: {
    abbr: 'IOS',
    en: 'Internetwork Operating System',
    zh: '思科网际操作系统',
    words: [
      ['Internetwork', '网际互联'],
      ['Operating', '操作'],
      ['System', '系统'],
    ],
    plain: '“网络互联设备的操作系统”：思科路由器、交换机上运行的系统，show version 可看版本。',
  },
  'show-command': {
    en: 'Show Command',
    zh: 'show 命令',
    words: [
      ['Show', '显示'],
      ['Command', '命令'],
    ],
    plain: '“显示信息的命令”：在特权模式下查看设备、接口、路由表等信息。',
  },

  // ---- Routing (Task 2 / 3)
  'static-route': {
    en: 'Static Route',
    zh: '静态路由',
    words: [
      ['Static', '静态的、不变的'],
      ['Route', '路由'],
    ],
    plain: '“固定不变的路由”：管理员用 ip route 手工写入，网络变化时不会自动调整。',
  },
  'administrative-distance': {
    en: 'Administrative Distance',
    zh: '管理距离',
    words: [
      ['Administrative', '管理上的'],
      ['Distance', '距离'],
    ],
    plain: '“管理上规定的可信度距离”：数字越小越可信；同一目的网络有多个来源时选它最小的。',
  },
  'directly-connected': {
    en: 'Directly Connected',
    zh: '直连',
    words: [
      ['Directly', '直接地'],
      ['Connected', '连接的'],
    ],
    plain: '“直接接在接口上的网络”：接口配好 IP 并 up 后自动出现在路由表，代码 C。',
  },
  'dynamic-routing': {
    en: 'Dynamic Routing',
    zh: '动态路由',
    words: [
      ['Dynamic', '动态的、会变的'],
      ['Routing', '路由'],
    ],
    plain: '“会自己变的路由”：路由器运行路由协议互相交换信息，拓扑变了自动更新。',
  },
  'wildcard-mask': {
    en: 'Wildcard Mask',
    zh: '通配符掩码',
    words: [
      ['Wildcard', '通配符（万能牌）'],
      ['Mask', '掩码'],
    ],
    plain: '“万能牌掩码”：为 1 的位像万能牌，取什么都行；为 0 的位必须匹配。等于子网掩码取反。',
  },
  'process-id': {
    en: 'Process ID',
    zh: '进程号',
    words: [
      ['Process', '进程'],
      ['ID', '标识号（Identifier）'],
    ],
    plain: '“进程的编号”：router ospf 1 里的 1，只在本路由器内有效。',
  },
  'auto-summary': {
    en: 'Auto-summary',
    zh: '自动汇总',
    words: [
      ['Auto', '自动'],
      ['summary', '汇总'],
    ],
    plain: '“自动合并路由”：按 A/B/C 类边界把子网合成一条通告；实验中用 no auto-summary 关掉。',
  },
  neighbor: {
    en: 'Neighbor',
    zh: '邻居',
    words: [['Neighbor', '邻居']],
    plain: '直接相连、互相交换路由信息的路由器；show ip ospf neighbor 查看，状态 FULL 表示邻接已建立。',
  },
  'testing-and-confirmation': {
    en: 'Testing and Confirmation',
    zh: '测试与确认',
    words: [
      ['Testing', '测试'],
      ['and', '和'],
      ['Confirmation', '确认'],
    ],
    plain: '配置完后用 ping、tracert、show 命令检查网络是否真的通了。',
  },

  // ---- Task 4: socket programming
  'socket-programming': {
    en: 'Socket Programming',
    zh: 'Socket 编程（套接字编程）',
    words: [
      ['Socket', '插座、套接字'],
      ['Programming', '编程'],
    ],
    plain: '“用插座编程”：程序通过套接字这个“插座”接入网络收发数据。',
  },
  socket: {
    en: 'Socket',
    zh: '套接字',
    words: [['Socket', '插座']],
    plain: '“网络插座”：程序插上它就能通信，由 IP 地址 + 端口号标识。',
  },
  client: {
    en: 'Client',
    zh: '客户端',
    words: [['Client', '顾客、委托人']],
    plain: '“来办事的顾客”：主动发起连接、提出请求的一方。',
  },
  server: {
    en: 'Server',
    zh: '服务器',
    words: [
      ['Serv', '服务'],
      ['er', '……者'],
    ],
    plain: '“提供服务的一方”：先等在端口上，收到请求后处理并应答。',
  },
  api: {
    abbr: 'API',
    en: 'Application Programming Interface',
    zh: '应用程序编程接口',
    words: [
      ['Application', '应用程序'],
      ['Programming', '编程'],
      ['Interface', '接口'],
    ],
    plain: '“给应用程序编程用的接口”：一组现成的函数，如 socket()、bind()、connect()。',
  },
  bind: {
    en: 'Bind',
    zh: '绑定',
    words: [['Bind', '捆绑']],
    plain: '“把套接字捆到一个 IP + 端口上”：服务器用它占住自己的端口。',
  },
  listen: {
    en: 'Listen',
    zh: '监听',
    words: [['Listen', '听']],
    plain: '“竖起耳朵等连接”：服务器进入 LISTEN 状态，准备接受连接请求。',
  },
  accept: {
    en: 'Accept',
    zh: '接受（连接）',
    words: [['Accept', '接受']],
    plain: '“接受一个连接”：三次握手完成后返回一个新的、已连接的套接字。',
  },
  connect: {
    en: 'Connect',
    zh: '连接',
    words: [['Connect', '连接']],
    plain: '“去连上服务器”：客户端调用它发起三次握手。',
  },
  send: {
    en: 'Send',
    zh: '发送',
    words: [['Send', '发送']],
    plain: '把数据交给 TCP 发出去；一次可能只发出一部分，要循环发完。',
  },
  recv: {
    abbr: 'recv',
    en: 'Receive',
    zh: '接收',
    words: [['Receive', '接收']],
    plain: '从套接字收数据；返回 0 表示对方已关闭连接。',
  },
  close: {
    en: 'Close',
    zh: '关闭',
    words: [['Close', '关闭']],
    plain: '关掉套接字，TCP 随之发出 FIN，开始四次挥手。',
  },
  'byte-order': {
    en: 'Byte Order',
    zh: '字节序',
    words: [
      ['Byte', '字节'],
      ['Order', '顺序'],
    ],
    plain: '“字节的排列顺序”：多字节整数在内存里先放高位还是先放低位。',
  },
  'network-byte-order': {
    en: 'Network Byte Order',
    zh: '网络字节序',
    words: [
      ['Network', '网络'],
      ['Byte', '字节'],
      ['Order', '顺序'],
    ],
    plain: '“网络上统一规定的字节顺序”：一律大端，发送前用 htons/htonl 转换。',
  },
  'big-endian': {
    en: 'Big-endian',
    zh: '大端',
    words: [
      ['Big', '大'],
      ['endian', '端'],
    ],
    plain: '“大的一端在前”：高位字节放在低地址、先发送。',
  },
  winsock: {
    abbr: 'Winsock',
    en: 'Windows Sockets',
    zh: 'Windows 套接字库',
    words: [
      ['Windows', 'Windows 系统'],
      ['Sockets', '套接字'],
    ],
    plain: '“Windows 上的套接字”：winsock.h 提供的接口，用前要 WSAStartup 初始化。',
  },
  'application-layer-protocol': {
    en: 'Application-layer Protocol',
    zh: '应用层协议',
    words: [
      ['Application', '应用'],
      ['layer', '层'],
      ['Protocol', '协议'],
    ],
    plain: '“应用层自己定的规矩”：客户端和服务器约定好命令格式和应答格式，如 GET、200。',
  },
  'message-framing': {
    en: 'Message Framing',
    zh: '消息分界',
    words: [
      ['Message', '消息'],
      ['Framing', '加框、分界'],
    ],
    plain: '“给每条消息加个框”：在字节流里标出一条消息从哪开始、到哪结束。',
  },
  'length-header': {
    en: 'Length Header',
    zh: '长度头',
    words: [
      ['Length', '长度'],
      ['Header', '头部'],
    ],
    plain: '“写着长度的头”：先发数据长度，接收方按这个长度收满为止。',
  },
  'status-code': {
    en: 'Status Code',
    zh: '状态码',
    words: [
      ['Status', '状态'],
      ['Code', '代码'],
    ],
    plain: '“表示处理结果的数字代码”：如 200 成功、550 失败。',
  },
  'sock-stream': {
    abbr: 'SOCK_STREAM',
    en: 'Socket Stream',
    zh: '流式套接字（TCP）',
    words: [
      ['Socket', '套接字'],
      ['Stream', '流'],
    ],
    plain: '“流式的套接字”：创建 TCP 套接字时用这个类型。',
  },
  'sock-dgram': {
    abbr: 'SOCK_DGRAM',
    en: 'Socket Datagram',
    zh: '数据报套接字（UDP）',
    words: [
      ['Socket', '套接字'],
      ['Datagram', '数据报'],
    ],
    plain: '“数据报式的套接字”：创建 UDP 套接字时用这个类型。',
  },
  'bpf': {
    abbr: "BPF",
    en: "Berkeley Packet Filter",
    zh: "伯克利分组过滤器",
    words: [
      ["Berkeley", "伯克利（大学名）"],
      ["Packet", "分组"],
      ["Filter", "过滤器"],
    ],
    plain: "源自伯克利大学的“分组过滤”语法，Wireshark 和 tcpdump 的捕获过滤器都用它，例如 tcp port 80。",
  },
  'syn-rcvd': {
    abbr: "SYN-RCVD",
    en: "SYN Received",
    zh: "已收到 SYN 状态",
    words: [
      ["SYN", "同步（SYN 段）"],
      ["Received", "已收到"],
    ],
    plain: "服务器“已收到 SYN”并回了 SYN-ACK、正在等第三个 ACK 的状态，也就是半开连接。",
  },
};

export default terms;
