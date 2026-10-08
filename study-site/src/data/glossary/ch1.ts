import type { Glossary } from './types.ts';

const terms: Glossary = {
  'computer-network': {
    en: 'Computer Network',
    zh: '计算机网络',
    words: [
      ['Computer', '计算机'],
      ['Network', '网络'],
    ],
    plain: '把多台计算机连成一张“网”，让它们能互相传数据、共享资源。',
  },
  autonomous: {
    en: 'Autonomous',
    zh: '自主',
    words: [['Autonomous', '自主的、独立的']],
    plain: '每台计算机自己能独立运行，不靠别的机器控制。',
  },
  interconnected: {
    en: 'Interconnected',
    zh: '互连',
    words: [
      ['Inter', '相互之间'],
      ['connected', '连接的'],
    ],
    plain: '“相互连接”：机器之间有线路和设备连通，能收发数据。',
  },
  'resource-sharing': {
    en: 'Resource Sharing',
    zh: '资源共享',
    words: [
      ['Resource', '资源'],
      ['Sharing', '共享'],
    ],
    plain: '文件、打印机、数据等资源大家一起用，这是建网络的主要目的。',
  },
  protocol: {
    en: 'Protocol',
    zh: '协议',
    words: [['Protocol', '协议、规程']],
    plain: '通信双方事先约好的规矩：数据长什么样、按什么顺序收发。',
  },
  router: {
    en: 'Router',
    zh: '路由器',
    words: [['Router', '选路的设备（route 路径 + -er 做事的东西）']],
    plain: '“给分组选路的东西”：工作在网络层，查路由表决定分组下一步往哪发。',
  },
  switch: {
    en: 'Switch',
    zh: '交换机',
    words: [['Switch', '交换、切换']],
    plain: '按 MAC 地址把帧“切换”到正确端口的二层设备。',
  },
  hub: {
    en: 'Hub',
    zh: '集线器',
    words: [['Hub', '中心、枢纽']],
    plain: '星型网络的“中心点”，物理层设备，把收到的信号转发到所有端口。',
  },
  lan: {
    abbr: 'LAN',
    en: 'Local Area Network',
    zh: '局域网',
    words: [
      ['Local', '本地的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '“本地一小片区域”的网络：一栋楼、一个校园。',
  },
  man: {
    abbr: 'MAN',
    en: 'Metropolitan Area Network',
    zh: '城域网',
    words: [
      ['Metropolitan', '大都市的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '覆盖“一座城市”范围的网络，把城里多个局域网连起来。',
  },
  wan: {
    abbr: 'WAN',
    en: 'Wide Area Network',
    zh: '广域网',
    words: [
      ['Wide', '宽广的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '覆盖“很宽的区域”：跨城市、国家甚至大洲，例如 Internet 骨干网。',
  },
  topology: {
    en: 'Topology',
    zh: '拓扑结构',
    words: [['Topology', '拓扑（研究连接形状的学问）']],
    plain: '只看“谁和谁连在一起”的连线形状，不管距离远近。',
  },
  'bus-topology': {
    en: 'Bus Topology',
    zh: '总线型',
    words: [
      ['Bus', '总线（公共汽车）'],
      ['Topology', '拓扑'],
    ],
    plain: '像一辆公共汽车走一条路线：所有设备挂在同一条共享线路上。',
  },
  'star-topology': {
    en: 'Star Topology',
    zh: '星型',
    words: [
      ['Star', '星形'],
      ['Topology', '拓扑'],
    ],
    plain: '所有设备都连到中心设备上，画出来像一颗放射状的星星。',
  },
  'ring-topology': {
    en: 'Ring Topology',
    zh: '环型',
    words: [
      ['Ring', '环'],
      ['Topology', '拓扑'],
    ],
    plain: '设备首尾相连围成一个环，数据沿一个方向绕圈传。',
  },
  'mesh-topology': {
    en: 'Mesh Topology',
    zh: '网状型',
    words: [
      ['Mesh', '网眼、网格'],
      ['Topology', '拓扑'],
    ],
    plain: '设备之间两两相连，像一张渔网，路径多、最可靠。',
  },
  'tree-topology': {
    en: 'Tree Topology',
    zh: '树型',
    words: [
      ['Tree', '树'],
      ['Topology', '拓扑'],
    ],
    plain: '像一棵倒着长的树，从根往下分层分叉，是总线和星型的组合。',
  },
  'reference-model': {
    en: 'Reference Model',
    zh: '参考模型',
    words: [
      ['Reference', '参考'],
      ['Model', '模型'],
    ],
    plain: '设计和理解网络时“对照参考”的分层框架，规定分几层、每层干什么。',
  },
  osi: {
    abbr: 'OSI',
    en: 'Open Systems Interconnection',
    zh: '开放系统互连',
    words: [
      ['Open', '开放的'],
      ['Systems', '系统'],
      ['Interconnection', '互相连接'],
    ],
    plain: '让不同厂家的“开放系统”都能“互相连接”的 7 层标准模型。',
  },
  'application-layer': {
    en: 'Application Layer',
    zh: '应用层',
    words: [
      ['Application', '应用程序'],
      ['Layer', '层'],
    ],
    plain: '直接给应用程序（浏览器、邮件）提供网络服务的那一层，在最上面。',
  },
  'presentation-layer': {
    en: 'Presentation Layer',
    zh: '表示层',
    words: [
      ['Presentation', '表示、呈现'],
      ['Layer', '层'],
    ],
    plain: '管数据“怎么表示”：格式转换、加密、压缩。',
  },
  'session-layer': {
    en: 'Session Layer',
    zh: '会话层',
    words: [
      ['Session', '会话'],
      ['Layer', '层'],
    ],
    plain: '管一次“会话”的建立、维持和结束。',
  },
  'transport-layer': {
    en: 'Transport Layer',
    zh: '传输层',
    words: [
      ['Transport', '运输、传送'],
      ['Layer', '层'],
    ],
    plain: '把数据从一台主机上的进程“运送”到另一台主机上的进程（端到端）。',
  },
  'network-layer': {
    en: 'Network Layer',
    zh: '网络层',
    words: [
      ['Network', '网络'],
      ['Layer', '层'],
    ],
    plain: '负责跨越多个网络：寻址和选路，把分组从源主机送到目的主机。',
  },
  'data-link-layer': {
    en: 'Data Link Layer',
    zh: '数据链路层',
    words: [
      ['Data', '数据'],
      ['Link', '链路'],
      ['Layer', '层'],
    ],
    plain: '管“一段链路”上的数据：成帧、查错，把帧送到相邻节点。',
  },
  'physical-layer': {
    en: 'Physical Layer',
    zh: '物理层',
    words: [
      ['Physical', '物理的'],
      ['Layer', '层'],
    ],
    plain: '最底层，管实实在在的“物理”信号：电压、光、线缆上怎么传比特。',
  },
  'tcp-ip': {
    abbr: 'TCP/IP',
    en: 'Transmission Control Protocol / Internet Protocol',
    zh: 'TCP/IP 模型',
    words: [
      ['Transmission', '传输'],
      ['Control', '控制'],
      ['Protocol', '协议'],
      ['Internet', '互联网'],
      ['Protocol', '协议'],
    ],
    plain: '以其中最重要的两个协议 TCP 和 IP 命名的 4 层模型，就是 Internet 实际在用的那套。',
  },
  'network-interface-layer': {
    en: 'Network Interface Layer',
    zh: '网络接口层',
    words: [
      ['Network', '网络'],
      ['Interface', '接口'],
      ['Layer', '层'],
    ],
    plain: 'TCP/IP 最底层：主机“接到网络上的接口”，相当于 OSI 的物理层 + 数据链路层。',
  },
  'internet-layer': {
    en: 'Internet Layer',
    zh: '网际层',
    words: [
      ['Internet', '网络之间（inter 之间 + net 网）'],
      ['Layer', '层'],
    ],
    plain: '“网络与网络之间”的那一层，核心是 IP，对应 OSI 的网络层。',
  },
  tcp: {
    abbr: 'TCP',
    en: 'Transmission Control Protocol',
    zh: '传输控制协议',
    words: [
      ['Transmission', '传输'],
      ['Control', '控制'],
      ['Protocol', '协议'],
    ],
    plain: '对“传输”过程严格“控制”的协议：建连接、编号、确认、重传，保证可靠。',
  },
  udp: {
    abbr: 'UDP',
    en: 'User Datagram Protocol',
    zh: '用户数据报协议',
    words: [
      ['User', '用户'],
      ['Datagram', '数据报'],
      ['Protocol', '协议'],
    ],
    plain: '直接把用户数据装成“数据报”发出去，不建连接、不确认，简单快速。',
  },
  ip: {
    abbr: 'IP',
    en: 'Internet Protocol',
    zh: '网际协议',
    words: [
      ['Internet', '网际、互联网'],
      ['Protocol', '协议'],
    ],
    plain: '让分组在“网络与网络之间”传递的协议，负责寻址和路由。',
  },
  'connection-oriented': {
    en: 'Connection-oriented',
    zh: '面向连接',
    words: [
      ['Connection', '连接'],
      ['oriented', '以……为导向的'],
    ],
    plain: '“以连接为前提”：通信前先建立连接，用完再拆，像打电话。',
  },
  connectionless: {
    en: 'Connectionless',
    zh: '无连接',
    words: [
      ['Connection', '连接'],
      ['less', '没有'],
    ],
    plain: '“没有连接”：不用事先打招呼，直接把数据发出去，像寄信。',
  },
  'layered-structure': {
    en: 'Layered Structure',
    zh: '分层结构',
    words: [
      ['Layered', '分层的'],
      ['Structure', '结构'],
    ],
    plain: '把网络功能切成一层一层，每层只干自己的事，上下层按接口配合。',
  },
  modularity: {
    en: 'Modularity',
    zh: '模块化',
    words: [['Modularity', '模块化（module 模块）']],
    plain: '像积木一样分成独立“模块”，每块单独设计、单独维护。',
  },
  abstraction: {
    en: 'Abstraction',
    zh: '抽象性',
    words: [['Abstraction', '抽象']],
    plain: '把细节“抽走”藏起来：下层的复杂过程对上层不可见。',
  },
  interoperability: {
    en: 'Interoperability',
    zh: '互操作性',
    words: [
      ['Inter', '相互'],
      ['operability', '可操作性'],
    ],
    plain: '“相互能一起工作”：不同厂商的设备按同一标准就能互通。',
  },
  flexibility: {
    en: 'Flexibility',
    zh: '灵活性',
    words: [['Flexibility', '灵活、可弯曲']],
    plain: '某一层换实现时，其他层不用跟着改。',
  },
  troubleshooting: {
    en: 'Easier Troubleshooting',
    zh: '易于故障排查',
    words: [
      ['Easier', '更容易的'],
      ['Troubleshooting', '排除故障（trouble 麻烦 + shoot 射击）'],
    ],
    plain: '“把麻烦打掉”更容易：出问题时能定位到具体某一层去查。',
  },
  'protocol-independence': {
    en: 'Protocol Independence',
    zh: '协议独立性',
    words: [
      ['Protocol', '协议'],
      ['Independence', '独立'],
    ],
    plain: '上层“不依赖”下层用哪种协议实现，下层换协议上层照常工作。',
  },
  pdu: {
    abbr: 'PDU',
    en: 'Protocol Data Unit',
    zh: '协议数据单元',
    words: [
      ['Protocol', '协议'],
      ['Data', '数据'],
      ['Unit', '单元'],
    ],
    plain: '每一层协议收发数据时用的“一个数据单位”，每层叫法不同。',
  },
  message: {
    en: 'Message',
    zh: '报文',
    words: [['Message', '消息、报文']],
    plain: '应用层交给下层的一整条“消息”。',
  },
  segment: {
    en: 'Segment',
    zh: '段',
    words: [['Segment', '片段、一段']],
    plain: 'TCP 把字节流切成“一段一段”，每段加 TCP 头部，就是传输层的 PDU。',
  },
  datagram: {
    en: 'Datagram',
    zh: '数据报',
    words: [
      ['Data', '数据'],
      ['gram', '书写的东西（同 telegram 电报）'],
    ],
    plain: '像“数据电报”：每个都独立发送、自带地址，不需要先建连接。UDP 和 IP 的 PDU 都可以这样叫。',
  },
  packet: {
    en: 'Packet',
    zh: '分组',
    words: [['Packet', '小包、包裹']],
    plain: '网络层的数据“小包裹”：加上 IP 头部，路由器按地址转发它。',
  },
  frame: {
    en: 'Frame',
    zh: '帧',
    words: [['Frame', '框、帧']],
    plain: '数据链路层给分组前后“加框”（帧头 + 帧尾），框起来的一块就是一帧。',
  },
  bit: {
    en: 'Bit',
    zh: '比特',
    words: [['Bit', '比特（binary digit 二进制位的缩写）']],
    plain: '一个二进制位，0 或 1，物理层传输的最小单位。',
  },
  symbol: {
    en: 'Symbol',
    zh: '符号',
    words: [['Symbol', '符号、码元']],
    plain: '线路上一次信号状态（一种电平、相位或组合），一个符号可携带 1 个或多个比特。',
  },
  encapsulation: {
    en: 'Encapsulation',
    zh: '封装',
    words: [['Encapsulation', '装进胶囊（en 放入 + capsule 胶囊）']],
    plain: '“装进胶囊”：数据往下走，每层在外面再包一层自己的头部。',
  },
  decapsulation: {
    en: 'Decapsulation',
    zh: '解封装',
    words: [['Decapsulation', '从胶囊里取出（de 去掉 + capsule 胶囊）']],
    plain: '“拆胶囊”：接收方往上走，每层拆掉自己那层头部。',
  },
  header: {
    en: 'Header',
    zh: '头部',
    words: [['Header', '头部、首部']],
    plain: '加在数据“前头”的控制信息，如地址、序号、长度。',
  },
  service: {
    en: 'Service',
    zh: '服务',
    words: [['Service', '服务']],
    plain: '下层“为”上层做的事（做什么）；上下相邻层之间，方向是垂直的。',
  },
  'peer-entities': {
    en: 'Peer Entities',
    zh: '对等实体',
    words: [
      ['Peer', '同等地位的人、同辈'],
      ['Entities', '实体'],
    ],
    plain: '两台机器上“同一层”的那两个实体，地位对等，它们之间按协议通信。',
  },
  'hop-to-hop': {
    en: 'Hop-to-Hop',
    zh: '逐跳',
    words: [
      ['Hop', '一跳'],
      ['to', '到'],
      ['Hop', '一跳'],
    ],
    plain: '“一跳接一跳”：每次只负责把数据送到相邻的下一个节点，数据链路层就这样工作。',
  },
  'host-to-host': {
    en: 'Host-to-Host',
    zh: '主机到主机',
    words: [
      ['Host', '主机'],
      ['to', '到'],
      ['Host', '主机'],
    ],
    plain: '从源“主机”一直送到目的“主机”，中间经过多少路由器都算一次完整投递，网络层负责这个。',
  },
  'end-to-end': {
    en: 'End-to-End',
    zh: '端到端',
    words: [
      ['End', '一端'],
      ['to', '到'],
      ['End', '另一端'],
    ],
    plain: '从通信的“这一端”直接到“那一端”，中间节点不参与，传输层就是端到端的。',
  },
  'mac-address': {
    abbr: 'MAC',
    en: 'Media Access Control Address',
    zh: 'MAC 地址',
    words: [
      ['Media', '介质'],
      ['Access', '访问'],
      ['Control', '控制'],
      ['Address', '地址'],
    ],
    plain: '“介质访问控制”子层用的硬件地址，48 位，固化在网卡里。帧头里的 MAC 地址每过一跳都会换成下一段链路两端的地址。',
  },
  'ip-address': {
    en: 'IP Address',
    zh: 'IP 地址',
    words: [
      ['IP', '网际协议'],
      ['Address', '地址'],
    ],
    plain: '网际协议给主机分配的逻辑地址，从源到目的全程不变。',
  },
  framing: {
    en: 'Framing',
    zh: '帧定界',
    words: [['Framing', '加框、成帧']],
    plain: '给比特流“加框”：标出每一帧从哪开始、到哪结束。',
  },
  'error-detection': {
    en: 'Error Detection',
    zh: '差错检测',
    words: [
      ['Error', '差错'],
      ['Detection', '检测'],
    ],
    plain: '“发现错误”：接收方判断数据在传输中有没有出错。',
  },
  'flow-control': {
    en: 'Flow Control',
    zh: '流量控制',
    words: [
      ['Flow', '流量'],
      ['Control', '控制'],
    ],
    plain: '“控制水流”：让发送方别发得太快，不把接收方淹没。',
  },
  pan: {
    abbr: 'PAN',
    en: 'Personal Area Network',
    zh: '个域网',
    words: [
      ['Personal', '个人的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '“个人身边”几米内的网络，如蓝牙耳机和手机之间。',
  },
  unicast: {
    en: 'Unicast',
    zh: '单播',
    words: [
      ['Uni', '单一'],
      ['cast', '投送'],
    ],
    plain: '“只投给一个”：一对一发送。',
  },
  broadcast: {
    en: 'Broadcast',
    zh: '广播',
    words: [
      ['Broad', '广泛的'],
      ['cast', '投送'],
    ],
    plain: '“广撒出去”：发给网络里的所有设备。',
  },
  multicast: {
    en: 'Multicast',
    zh: '组播',
    words: [
      ['Multi', '多个'],
      ['cast', '投送'],
    ],
    plain: '“投给多个”：只发给加入某个组的那一批设备。',
  },
  throughput: {
    en: 'Throughput',
    zh: '吞吐量',
    words: [
      ['Through', '穿过'],
      ['put', '放、送'],
    ],
    plain: '单位时间里实际“穿过”网络送到的数据量，一般小于链路速率。',
  },
  iso: {
    abbr: 'ISO',
    en: 'International Organization for Standardization',
    zh: '国际标准化组织',
    words: [
      ['International', '国际的'],
      ['Organization', '组织'],
      ['for', '为了'],
      ['Standardization', '标准化'],
    ],
    plain: '制定各领域国际标准的组织，OSI 模型就是它定的。缩写取自希腊语 isos（相等），所以是 ISO。',
  },
  ieee: {
    abbr: 'IEEE',
    en: 'Institute of Electrical and Electronics Engineers',
    zh: '电气电子工程师学会',
    words: [
      ['Institute', '学会'],
      ['of', '的'],
      ['Electrical', '电气'],
      ['and', '和'],
      ['Electronics', '电子'],
      ['Engineers', '工程师'],
    ],
    plain: '电气和电子工程师的学会，制定 802 系列局域网标准（如 802.3 以太网）。',
  },
  ietf: {
    abbr: 'IETF',
    en: 'Internet Engineering Task Force',
    zh: '互联网工程任务组',
    words: [
      ['Internet', '互联网'],
      ['Engineering', '工程'],
      ['Task', '任务'],
      ['Force', '小组、队伍'],
    ],
    plain: '负责互联网工程问题的“任务小组”，发布 RFC，制定 TCP/IP 协议。',
  },
  'itu-t': {
    abbr: 'ITU-T',
    en: 'International Telecommunication Union – Telecommunication Standardization Sector',
    zh: '国际电信联盟电信标准化部门',
    words: [
      ['International', '国际'],
      ['Telecommunication', '电信'],
      ['Union', '联盟'],
      ['Telecommunication', '电信'],
      ['Standardization', '标准化'],
      ['Sector', '部门'],
    ],
    plain: '国际电信联盟里专门定电信标准的部门，T 就是 Telecommunication。',
  },
  'jpeg': {
    abbr: "JPEG",
    en: "Joint Photographic Experts Group",
    zh: "JPEG 图像格式",
    words: [
      ["Joint", "联合"],
      ["Photographic", "摄影的、图像的"],
      ["Experts", "专家"],
      ["Group", "小组"],
    ],
    plain: "本来是制定图片压缩标准的“联合图像专家组”的名字，后来直接指这种图片格式。数据格式属于表示层的工作。",
  },
  'tls': {
    abbr: "TLS",
    en: "Transport Layer Security",
    zh: "传输层安全协议",
    words: [
      ["Transport", "传输"],
      ["Layer", "层"],
      ["Security", "安全"],
    ],
    plain: "给传输层之上的数据加一层“安全”外壳：加密并防篡改。HTTPS 就是 HTTP 跑在 TLS 上。",
  },
  'rpc': {
    abbr: "RPC",
    en: "Remote Procedure Call",
    zh: "远程过程调用",
    words: [
      ["Remote", "远程"],
      ["Procedure", "过程（函数）"],
      ["Call", "调用"],
    ],
    plain: "像调用本地函数一样调用另一台机器上的函数，双方的这段“对话”由会话层管理。",
  },
};

export default terms;
