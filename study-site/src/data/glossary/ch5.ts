import type { Glossary } from './types.ts';

const terms: Glossary = {
  // ---------- 路由器与网络层
  'packet-forwarding': {
    en: 'Packet Forwarding',
    zh: '分组转发',
    words: [
      ['Packet', '分组'],
      ['Forwarding', '转发、往前递'],
    ],
    plain: '把收到的分组往前递出去：从一个接口进来，查路由表，从另一个接口出去。',
  },
  routing: {
    en: 'Routing',
    zh: '路由',
    words: [['Routing', '选路、规划路线']],
    plain: '规划路线：路由器运行路由协议，算出去每个网络该走哪条路，写进路由表。',
  },
  'path-determination': {
    en: 'Path Determination',
    zh: '路径确定',
    words: [
      ['Path', '路径'],
      ['Determination', '确定、决定'],
    ],
    plain: '在多条路里决定走哪条：按度量（跳数、代价、带宽）选最好的那条。',
  },
  'interconnecting-networks': {
    en: 'Interconnecting Networks',
    zh: '网络互连',
    words: [
      ['Interconnecting', '互相连接'],
      ['Networks', '网络（复数）'],
    ],
    plain: '把几个不同的网络（LAN、WAN）互相连起来，让它们之间能通信。',
  },
  nat: {
    abbr: 'NAT',
    en: 'Network Address Translation',
    zh: '网络地址转换',
    words: [
      ['Network', '网络'],
      ['Address', '地址'],
      ['Translation', '翻译、转换'],
    ],
    plain: '把网络地址“翻译”一下：内网的私有 IP 出门时换成公网 IP，回来时再换回去。',
  },
  firewall: {
    en: 'Firewall',
    zh: '防火墙',
    words: [['Firewall', '防火墙（fire 火 + wall 墙）']],
    plain: '像建筑里挡火的墙：按规则挡住不该进出的分组。',
  },
  acl: {
    abbr: 'ACL',
    en: 'Access Control List',
    zh: '访问控制列表',
    words: [
      ['Access', '访问'],
      ['Control', '控制'],
      ['List', '列表'],
    ],
    plain: '一张“谁能访问、谁不能访问”的规则清单，路由器按它放行或丢弃分组。',
  },
  fragmentation: {
    en: 'Fragmentation',
    zh: '分片',
    words: [['Fragmentation', '分成碎片（fragment 碎片）']],
    plain: '分组太大、下一段网络装不下时，把它切成几块小碎片分别发送。',
  },
  mtu: {
    abbr: 'MTU',
    en: 'Maximum Transmission Unit',
    zh: '最大传输单元',
    words: [
      ['Maximum', '最大的'],
      ['Transmission', '传输'],
      ['Unit', '单元'],
    ],
    plain: '一段链路一次最多能传多大的数据单元，超过就要分片。以太网是 1500 字节。',
  },
  'routing-table': {
    en: 'Routing Table',
    zh: '路由表',
    words: [
      ['Routing', '路由、选路'],
      ['Table', '表'],
    ],
    plain: '路由器里的“导航表”：每行写着去某个网络该交给哪个下一跳、从哪个接口出去。',
  },
  'next-hop': {
    en: 'Next Hop',
    zh: '下一跳',
    words: [
      ['Next', '下一个'],
      ['Hop', '跳（经过一台路由器算一跳）'],
    ],
    plain: '分组下一步要交给的那台路由器。每台路由器只管“下一跳”，一跳一跳接力到终点。',
  },
  nl: {
    abbr: 'NL',
    en: 'Network Layer',
    zh: '网络层',
    words: [
      ['Network', '网络'],
      ['Layer', '层'],
    ],
    plain: '管“整个网络”的那一层：跨过多台路由器，把分组从源主机送到目的主机。',
  },

  // ---------- 路由协议
  'routing-protocol': {
    en: 'Routing Protocol',
    zh: '路由协议',
    words: [
      ['Routing', '路由、选路'],
      ['Protocol', '协议'],
    ],
    plain: '路由器之间“交换路况”的规则：互相告诉能到哪些网络，自动建路由表。例：RIP、OSPF、BGP。',
  },
  'routed-protocol': {
    en: 'Routed Protocol',
    zh: '被路由协议',
    words: [
      ['Routed', '被路由的、被选路的'],
      ['Protocol', '协议'],
    ],
    plain: '被路由器“选路运送”的协议，也就是装着用户数据的分组本身，例如 IPv4、IPv6。注意 Routed 是被动语态。',
  },
  as: {
    abbr: 'AS',
    en: 'Autonomous System',
    zh: '自治系统',
    words: [
      ['Autonomous', '自治的、自己管自己的'],
      ['System', '系统'],
    ],
    plain: '一个“自己管自己”的网络集合：由同一个机构管理，例如一所大学或一家运营商的网络。',
  },
  igp: {
    abbr: 'IGP',
    en: 'Interior Gateway Protocol',
    zh: '内部网关协议',
    words: [
      ['Interior', '内部的'],
      ['Gateway', '网关（路由器）'],
      ['Protocol', '协议'],
    ],
    plain: '在一个 AS“内部”的路由器之间使用的路由协议，例如 RIP、OSPF。',
  },
  egp: {
    abbr: 'EGP',
    en: 'Exterior Gateway Protocol',
    zh: '外部网关协议',
    words: [
      ['Exterior', '外部的'],
      ['Gateway', '网关（路由器）'],
      ['Protocol', '协议'],
    ],
    plain: '在不同 AS“之间”（外部）使用的路由协议，例如 BGP。',
  },
  dv: {
    abbr: 'DV',
    en: 'Distance Vector',
    zh: '距离向量',
    words: [
      ['Distance', '距离'],
      ['Vector', '向量（一串数）'],
    ],
    plain: '一串“到各目的地的距离”：每台路由器把这串距离发给邻居，邻居据此更新自己的表。',
  },
  ls: {
    abbr: 'LS',
    en: 'Link State',
    zh: '链路状态',
    words: [
      ['Link', '链路'],
      ['State', '状态'],
    ],
    plain: '每台路由器把“我的链路连着谁、代价多少”这一状态告诉全网，大家拼出完整地图后各自算路。',
  },
  rip: {
    abbr: 'RIP',
    en: 'Routing Information Protocol',
    zh: '路由信息协议',
    words: [
      ['Routing', '路由'],
      ['Information', '信息'],
      ['Protocol', '协议'],
    ],
    plain: '交换“路由信息”的协议：每 30 秒把整张路由表发给邻居，用跳数衡量远近。',
  },
  ospf: {
    abbr: 'OSPF',
    en: 'Open Shortest Path First',
    zh: '开放最短路径优先',
    words: [
      ['Open', '开放的（公开标准）'],
      ['Shortest', '最短的'],
      ['Path', '路径'],
      ['First', '优先'],
    ],
    plain: '公开标准的“最短路径优先”协议：用 Dijkstra 算法先找最短路径。',
  },
  bgp: {
    abbr: 'BGP',
    en: 'Border Gateway Protocol',
    zh: '边界网关协议',
    words: [
      ['Border', '边界'],
      ['Gateway', '网关（路由器）'],
      ['Protocol', '协议'],
    ],
    plain: '站在 AS“边界”上的路由器之间使用的协议，负责 AS 与 AS 之间的选路。',
  },
  'path-vector': {
    en: 'Path Vector',
    zh: '路径向量',
    words: [
      ['Path', '路径'],
      ['Vector', '向量（一串）'],
    ],
    plain: '通告路由时附上完整的一串路径（经过哪些 AS），所以叫路径向量。BGP 用它。',
  },
  'bellman-ford': {
    en: 'Bellman-Ford',
    zh: 'Bellman-Ford 算法',
    words: [
      ['Bellman', '人名（贝尔曼）'],
      ['Ford', '人名（福特）'],
    ],
    plain: '以两位提出者命名的最短路径算法：到某目的地的距离 = 选“到邻居的代价 + 邻居到目的地的距离”最小的那个。DV 和 RIP 用它。',
  },
  dijkstra: {
    en: 'Dijkstra',
    zh: '迪杰斯特拉算法',
    words: [['Dijkstra', '人名（迪杰斯特拉，荷兰计算机科学家）']],
    plain: '以提出者命名的最短路径算法：每次把距离最小的未确定结点定下来，再用它更新邻居。OSPF 用它。',
  },
  spf: {
    abbr: 'SPF',
    en: 'Shortest Path First',
    zh: '最短路径优先',
    words: [
      ['Shortest', '最短的'],
      ['Path', '路径'],
      ['First', '优先'],
    ],
    plain: 'Dijkstra 算法的别名：总是先确定当前最短的那条路径。',
  },
  'shortest-path-tree': {
    en: 'Shortest Path Tree',
    zh: '最短路径树',
    words: [
      ['Shortest', '最短的'],
      ['Path', '路径'],
      ['Tree', '树'],
    ],
    plain: '从源结点到所有结点的最短路径合在一起，正好是一棵树。',
  },
  'greedy-algorithm': {
    en: 'Greedy Algorithm',
    zh: '贪心算法',
    words: [
      ['Greedy', '贪心的'],
      ['Algorithm', '算法'],
    ],
    plain: '每一步都“贪”当前最好的选择。Dijkstra 每步都拿距离最小的结点，所以是贪心算法。',
  },

  // ---------- 路由算法
  'routing-algorithm': {
    en: 'Routing Algorithm',
    zh: '路由算法',
    words: [
      ['Routing', '路由、选路'],
      ['Algorithm', '算法'],
    ],
    plain: '决定分组走哪条路的计算方法。',
  },
  'static-routing-algorithm': {
    en: 'Static Routing Algorithm',
    zh: '静态路由算法',
    words: [
      ['Static', '静态的、不变的'],
      ['Routing', '路由'],
      ['Algorithm', '算法'],
    ],
    plain: '路线事先算好或手工写好，运行中不随网络变化而改变。也叫非自适应算法。',
  },
  'dynamic-routing-algorithm': {
    en: 'Dynamic Routing Algorithm',
    zh: '动态路由算法',
    words: [
      ['Dynamic', '动态的、会变的'],
      ['Routing', '路由'],
      ['Algorithm', '算法'],
    ],
    plain: '路线会跟着网络拓扑变化自动重新计算。也叫自适应算法，例如 RIP、OSPF、BGP。',
  },
  'static-routing': {
    en: 'Static Routing',
    zh: '静态路由',
    words: [
      ['Static', '静态的、不变的'],
      ['Routing', '路由'],
    ],
    plain: '管理员手工写进路由表的路由，不手工改就一直不变。',
  },
  'stub-network': {
    en: 'Stub Network',
    zh: '末节网络',
    words: [
      ['Stub', '残端、末梢'],
      ['Network', '网络'],
    ],
    plain: '长在网络“末梢”、只有一个出口的网络，用一条默认路由就够了。',
  },
  'default-route': {
    en: 'Default Route',
    zh: '默认路由',
    words: [
      ['Default', '默认的'],
      ['Route', '路由、路线'],
    ],
    plain: '“找不到别的路就走这条”的路线，写作 0.0.0.0/0。',
  },
  'hop-count': {
    en: 'Hop Count',
    zh: '跳数',
    words: [
      ['Hop', '跳（经过一台路由器）'],
      ['Count', '计数'],
    ],
    plain: '数一数经过了几台路由器。RIP 用它当度量；泛洪用它限制分组能走多远。',
  },
  'selective-flooding': {
    en: 'Selective Flooding',
    zh: '选择性泛洪',
    words: [
      ['Selective', '有选择的'],
      ['Flooding', '泛洪'],
    ],
    plain: '有选择地泛洪：只往大致朝向目的地的链路转发，减少重复分组。',
  },
  lsa: {
    abbr: 'LSA',
    en: 'Link State Advertisement',
    zh: '链路状态通告',
    words: [
      ['Link', '链路'],
      ['State', '状态'],
      ['Advertisement', '通告、广而告之'],
    ],
    plain: '路由器向全网“广而告之”自己的链路状态：连着哪些邻居、代价多少。',
  },
  'link-state-database': {
    en: 'Link State Database',
    zh: '链路状态数据库',
    words: [
      ['Link', '链路'],
      ['State', '状态'],
      ['Database', '数据库'],
    ],
    plain: '把收到的所有 LSA 存在一起，就是一张完整的网络拓扑图。',
  },
  metric: {
    en: 'Metric',
    zh: '度量',
    words: [['Metric', '度量、衡量标准']],
    plain: '衡量一条路好坏的数值，例如跳数、代价、带宽、延迟。',
  },
  cost: {
    en: 'Cost',
    zh: '代价',
    words: [['Cost', '代价、花费']],
    plain: '走这条链路的“花费”。OSPF 按带宽算：带宽越大，代价越小。',
  },
  convergence: {
    en: 'Convergence',
    zh: '收敛',
    words: [['Convergence', '汇聚、趋于一致']],
    plain: '网络变化后，所有路由器的路由表重新变得一致、稳定下来的过程。越快越好。',
  },
  'count-to-infinity': {
    en: 'Count-to-Infinity',
    zh: '计数到无穷大',
    words: [
      ['Count', '数数'],
      ['to', '到'],
      ['Infinity', '无穷大'],
    ],
    plain: '链路断了以后，两台路由器互相以为对方能到，距离一轮一轮往上“数”，一直数到无穷大（RIP 中是 16）。',
  },
  'split-horizon': {
    en: 'Split Horizon',
    zh: '水平分割',
    words: [
      ['Split', '分开、切断'],
      ['Horizon', '视野、地平线'],
    ],
    plain: '把视野切开：从哪个邻居学来的路由，就不再告诉回那个邻居。',
  },
  'poison-reverse': {
    en: 'Poison Reverse',
    zh: '毒性逆转',
    words: [
      ['Poison', '毒药、下毒'],
      ['Reverse', '反向、逆向'],
    ],
    plain: '反向“下毒”：向学来路由的那个邻居回报这条路由不可达（距离 16），让它别走回头路。',
  },
  'classful-addressing': {
    en: 'Classful Addressing',
    zh: '有类寻址',
    words: [
      ['Classful', '分类别的（class 类 + -ful 有）'],
      ['Addressing', '编址、寻址'],
    ],
    plain: '按 A/B/C 等“类别”分配地址，网络部分长度由开头几位固定决定。RIPv1 只认这种。',
  },
  'backbone-area': {
    en: 'Backbone Area',
    zh: '骨干区域',
    words: [
      ['Backbone', '脊梁骨、骨干'],
      ['Area', '区域'],
    ],
    plain: 'OSPF 里的“脊梁骨”区域 Area 0，其他区域都必须连到它。',
  },
  area: {
    en: 'Area',
    zh: '区域',
    words: [['Area', '区域']],
    plain: 'OSPF 把大网络分成几个区域，LSA 只在区域内泛洪，减小开销。',
  },
  authentication: {
    en: 'Authentication',
    zh: '认证',
    words: [['Authentication', '认证、验明身份']],
    plain: '验明对方身份，确认路由信息来自可信的路由器。',
  },
  'policy-based-routing': {
    en: 'Policy-based Routing',
    zh: '基于策略的路由',
    words: [
      ['Policy', '策略、规定'],
      ['based', '基于'],
      ['Routing', '路由'],
    ],
    plain: '按管理者定的规定选路（如“不经过某个 AS”），不一定选最短的。BGP 的特点。',
  },
  'as-path': {
    en: 'AS-PATH',
    zh: 'AS 路径属性',
    words: [
      ['AS', '自治系统'],
      ['PATH', '路径'],
    ],
    plain: 'BGP 路由上记录的“经过了哪些 AS”的列表；看到自己的 AS 号就说明绕回来了，丢弃。',
  },
  'next-hop-attr': {
    en: 'NEXT-HOP',
    zh: '下一跳属性',
    words: [
      ['NEXT', '下一个'],
      ['HOP', '跳'],
    ],
    plain: 'BGP 路由属性：去这个目的地时下一跳该交给谁。',
  },
  'local-pref': {
    en: 'LOCAL_PREF',
    zh: '本地优先级属性',
    words: [
      ['LOCAL', '本地的'],
      ['PREF', '偏好（preference 的缩写）'],
    ],
    plain: 'BGP 路由属性：本 AS 自己定的偏好值，越大越优先走这条。',
  },

  // ---------- IPv4
  ipv4: {
    abbr: 'IPv4',
    en: 'Internet Protocol version 4',
    zh: 'IPv4',
    words: [
      ['Internet', '互联网'],
      ['Protocol', '协议'],
      ['version', '版本'],
      ['4', '第 4 版'],
    ],
    plain: '网际协议的第 4 版，地址 32 位，写成点分十进制。',
  },
  ipv6: {
    abbr: 'IPv6',
    en: 'Internet Protocol version 6',
    zh: 'IPv6',
    words: [
      ['Internet', '互联网'],
      ['Protocol', '协议'],
      ['version', '版本'],
      ['6', '第 6 版'],
    ],
    plain: '网际协议的第 6 版，地址 128 位，用来解决 IPv4 地址不够用的问题。',
  },
  'logical-addressing': {
    en: 'Logical Addressing',
    zh: '逻辑寻址',
    words: [
      ['Logical', '逻辑的（软件上规定的）'],
      ['Addressing', '编址、寻址'],
    ],
    plain: '用软件分配的地址（IP 地址）找主机，区别于固化在网卡里的物理地址（MAC 地址）。',
  },
  ihl: {
    abbr: 'IHL',
    en: 'Internet Header Length',
    zh: '头部长度',
    words: [
      ['Internet', '网际（指 IP）'],
      ['Header', '头部'],
      ['Length', '长度'],
    ],
    plain: 'IP 头部有多长，以 4 字节为单位：5 表示 20 字节，15 表示 60 字节。',
  },
  tos: {
    abbr: 'ToS',
    en: 'Type of Service',
    zh: '服务类型',
    words: [
      ['Type', '类型'],
      ['of', '的'],
      ['Service', '服务'],
    ],
    plain: '标明这个分组想要哪种服务（如低延迟、高可靠），用于区分优先级。',
  },
  dscp: {
    abbr: 'DSCP',
    en: 'Differentiated Services Code Point',
    zh: '区分服务码点',
    words: [
      ['Differentiated', '区别对待的'],
      ['Services', '服务'],
      ['Code', '代码'],
      ['Point', '点、取值'],
    ],
    plain: 'ToS 字段的新用法：用一个代码值让路由器对不同分组区别对待。',
  },
  qos: {
    abbr: 'QoS',
    en: 'Quality of Service',
    zh: '服务质量',
    words: [
      ['Quality', '质量'],
      ['of', '的'],
      ['Service', '服务'],
    ],
    plain: '网络服务的“质量”：延迟、抖动、丢包、带宽能否得到保证。',
  },
  'total-length': {
    en: 'Total Length',
    zh: '总长度',
    words: [
      ['Total', '总的'],
      ['Length', '长度'],
    ],
    plain: '整个 IP 分组（头部 + 数据）有多少字节，最大 65535。',
  },
  identification: {
    en: 'Identification',
    zh: '标识',
    words: [['Identification', '标识、身份编号']],
    plain: '分组的“身份号”：同一个分组切出来的分片带同一个标识，接收方据此重组。',
  },
  flags: {
    en: 'Flags',
    zh: '标志',
    words: [['Flags', '旗子、标志位']],
    plain: '几个“小旗子”位，竖起来表示某种状态，例如 DF、MF。',
  },
  df: {
    abbr: 'DF',
    en: "Don't Fragment",
    zh: '不分片',
    words: [
      ["Don't", '不要'],
      ['Fragment', '分片'],
    ],
    plain: '“不要分片”标志：置 1 时路由器不能切这个分组，装不下就丢弃。',
  },
  mf: {
    abbr: 'MF',
    en: 'More Fragments',
    zh: '还有分片',
    words: [
      ['More', '更多的'],
      ['Fragments', '分片（复数）'],
    ],
    plain: '“后面还有更多分片”标志：最后一片置 0，其余置 1。',
  },
  'fragment-offset': {
    en: 'Fragment Offset',
    zh: '片偏移',
    words: [
      ['Fragment', '分片'],
      ['Offset', '偏移量'],
    ],
    plain: '这一片在原分组里从第几个位置开始，单位 8 字节，用来按顺序拼回去。',
  },
  ttl: {
    abbr: 'TTL',
    en: 'Time To Live',
    zh: '生存时间',
    words: [
      ['Time', '时间'],
      ['To', '去'],
      ['Live', '存活'],
    ],
    plain: '分组还能“活”多久：每过一台路由器减 1，减到 0 就被丢弃，防止在环路里转个不停。',
  },
  'header-checksum': {
    en: 'Header Checksum',
    zh: '头部校验和',
    words: [
      ['Header', '头部'],
      ['Checksum', '校验和（check 检查 + sum 求和）'],
    ],
    plain: '把头部各部分加起来得到的检查值，接收方重算一遍对比，判断头部有没有出错。',
  },
  options: {
    en: 'Options',
    zh: '选项',
    words: [['Options', '可选项']],
    plain: '头部里可有可无的附加字段，长度可变，很少使用。',
  },
  'dotted-decimal': {
    en: 'Dotted Decimal',
    zh: '点分十进制',
    words: [
      ['Dotted', '用点隔开的'],
      ['Decimal', '十进制'],
    ],
    plain: '把 32 位地址分成 4 段，每段写成十进制数，中间用点隔开，如 192.168.1.10。',
  },
  'network-portion': {
    en: 'Network Portion',
    zh: '网络部分',
    words: [
      ['Network', '网络'],
      ['Portion', '部分'],
    ],
    plain: 'IP 地址里标识“哪个网络”的那几位，同一网络内的主机这部分相同。',
  },
  'host-portion': {
    en: 'Host Portion',
    zh: '主机部分',
    words: [
      ['Host', '主机'],
      ['Portion', '部分'],
    ],
    plain: 'IP 地址里标识“网络内哪台主机”的那几位。',
  },
  'default-mask': {
    en: 'Default Mask',
    zh: '默认掩码',
    words: [
      ['Default', '默认的'],
      ['Mask', '掩码（面具，遮住一部分）'],
    ],
    plain: '每类地址自带的掩码：A 类 /8，B 类 /16，C 类 /24。',
  },
  anycast: {
    en: 'Anycast',
    zh: '任播',
    words: [['Anycast', '任播（any 任一 + cast 投送）']],
    plain: '投送给一组里的任意一个，通常是离得最近的那个：一对最近的一个。',
  },
  'private-address': {
    en: 'Private Address',
    zh: '私有地址',
    words: [
      ['Private', '私有的'],
      ['Address', '地址'],
    ],
    plain: '只在内部网络里用的地址（10/8、172.16/12、192.168/16），Internet 上不转发，出门要经 NAT。',
  },
  loopback: {
    en: 'Loopback',
    zh: '回环',
    words: [['Loopback', '回环（loop 圈 + back 回来）']],
    plain: '绕一圈又回到自己：发往 127.0.0.1 的分组不离开本机，用来测试本机网络软件。',
  },
  'limited-broadcast': {
    en: 'Limited Broadcast',
    zh: '有限广播',
    words: [
      ['Limited', '受限的'],
      ['Broadcast', '广播'],
    ],
    plain: '范围受限的广播：255.255.255.255 只发给本网络，路由器不转发出去。',
  },
  'network-address': {
    en: 'Network Address',
    zh: '网络地址',
    words: [
      ['Network', '网络'],
      ['Address', '地址'],
    ],
    plain: '代表整个网络的地址：主机位全 0，例如 192.168.1.0。',
  },
  'broadcast-address': {
    en: 'Broadcast Address',
    zh: '广播地址',
    words: [
      ['Broadcast', '广播'],
      ['Address', '地址'],
    ],
    plain: '发给某个网络里所有主机的地址：主机位全 1，例如 192.168.1.255（也叫直接广播）。',
  },
  'link-local': {
    en: 'Link-Local',
    zh: '链路本地',
    words: [
      ['Link', '链路'],
      ['Local', '本地的'],
    ],
    plain: '只在本条链路上有效的地址，出不了路由器。IPv4 是 169.254/16，IPv6 是 FE80::/10。',
  },
  apipa: {
    abbr: 'APIPA',
    en: 'Automatic Private IP Addressing',
    zh: '自动私有 IP 寻址',
    words: [
      ['Automatic', '自动的'],
      ['Private', '私有的'],
      ['IP', '网际协议'],
      ['Addressing', '编址'],
    ],
    plain: '主机拿不到 DHCP 分配时，自动给自己配一个 169.254.x.x 的私用地址。',
  },
  subnetting: {
    en: 'Subnetting',
    zh: '子网划分',
    words: [['Subnetting', '划分子网（sub 下级 + net 网络）']],
    plain: '把一个网络切成几个下级小网络：从主机部分借几位当子网号。',
  },
  'subnet-mask': {
    en: 'Subnet Mask',
    zh: '子网掩码',
    words: [
      ['Subnet', '子网'],
      ['Mask', '掩码（面具，遮住一部分）'],
    ],
    plain: '像面具一样“遮住”主机位：网络位为 1、主机位为 0，与 IP 地址按位与得到网络地址。',
  },
  'prefix-length': {
    en: 'Prefix Length',
    zh: '前缀长度',
    words: [
      ['Prefix', '前缀'],
      ['Length', '长度'],
    ],
    plain: '地址开头有多少位属于网络部分，写在斜杠后，如 /24。',
  },
  cidr: {
    abbr: 'CIDR',
    en: 'Classless Inter-Domain Routing',
    zh: '无类域间路由',
    words: [
      ['Classless', '不分类别的（class 类 + -less 无）'],
      ['Inter', '之间'],
      ['Domain', '域'],
      ['Routing', '路由'],
    ],
    plain: '不再按 A/B/C 类分地址，在各个域之间按“地址/前缀长度”灵活分配和选路。',
  },
  vlsm: {
    abbr: 'VLSM',
    en: 'Variable Length Subnet Masking',
    zh: '可变长子网掩码',
    words: [
      ['Variable', '可变的'],
      ['Length', '长度'],
      ['Subnet', '子网'],
      ['Masking', '掩码'],
    ],
    plain: '子网掩码的长度可以按需变化：大网用短前缀，小网用长前缀，不浪费地址。',
  },
  'route-aggregation': {
    en: 'Route Aggregation',
    zh: '路由聚合',
    words: [
      ['Route', '路由'],
      ['Aggregation', '聚合、合并'],
    ],
    plain: '把几条连续网络的路由合并成一条，路由表变短。',
  },
  supernetting: {
    en: 'Supernetting',
    zh: '超网',
    words: [['Supernetting', '构成超网（super 上级 + net 网络）']],
    plain: '和子网划分反过来：把几个小网络合成一个上级大网络，就是路由聚合。',
  },
  'longest-prefix-match': {
    en: 'Longest Prefix Match',
    zh: '最长前缀匹配',
    words: [
      ['Longest', '最长的'],
      ['Prefix', '前缀'],
      ['Match', '匹配'],
    ],
    plain: '多条路由都能匹配时，选前缀最长（最精确）的那条。',
  },
  isp: {
    abbr: 'ISP',
    en: 'Internet Service Provider',
    zh: '互联网服务提供商',
    words: [
      ['Internet', '互联网'],
      ['Service', '服务'],
      ['Provider', '提供者'],
    ],
    plain: '提供上网服务的公司，例如电信、联通、移动。',
  },
  'static-nat': {
    en: 'Static NAT',
    zh: '静态 NAT',
    words: [
      ['Static', '静态的、固定的'],
      ['NAT', '网络地址转换'],
    ],
    plain: '固定的一对一转换：一个私有地址永远对应同一个公网地址。',
  },
  'dynamic-nat': {
    en: 'Dynamic NAT',
    zh: '动态 NAT',
    words: [
      ['Dynamic', '动态的'],
      ['NAT', '网络地址转换'],
    ],
    plain: '临时的一对一转换：从公网地址池里临时借一个给内网主机用。',
  },
  pat: {
    abbr: 'PAT',
    en: 'Port Address Translation',
    zh: '端口地址转换',
    words: [
      ['Port', '端口'],
      ['Address', '地址'],
      ['Translation', '转换'],
    ],
    plain: '连端口号一起转换：多台内网主机共用一个公网 IP，靠不同端口号区分。也叫 NAPT（Network Address Port Translation，网络地址端口转换）。',
  },

  // ---------- IPv6
  'global-unicast': {
    en: 'Global Unicast',
    zh: '全球单播',
    words: [
      ['Global', '全球的'],
      ['Unicast', '单播'],
    ],
    plain: '全球唯一、Internet 上能路由的单播地址，相当于 IPv4 公网地址（2000::/3）。',
  },
  'unique-local': {
    en: 'Unique Local',
    zh: '唯一本地',
    words: [
      ['Unique', '唯一的'],
      ['Local', '本地的'],
    ],
    plain: '在本地（机构内）唯一、不上 Internet 的地址，相当于 IPv4 私有地址（FC00::/7）。',
  },
  'address-space': {
    en: 'Address Space',
    zh: '地址空间',
    words: [
      ['Address', '地址'],
      ['Space', '空间'],
    ],
    plain: '一共能有多少个地址：IPv4 约 43 亿，IPv6 约 3.4×10³⁸。',
  },
  slaac: {
    abbr: 'SLAAC',
    en: 'Stateless Address Auto-configuration',
    zh: '无状态地址自动配置',
    words: [
      ['Stateless', '无状态的（不用服务器记录）'],
      ['Address', '地址'],
      ['Auto', '自动'],
      ['configuration', '配置'],
    ],
    plain: '主机自己生成 IPv6 地址，不需要服务器记录“谁拿了哪个地址”，所以叫无状态。',
  },
  ipsec: {
    abbr: 'IPsec',
    en: 'IP Security',
    zh: 'IP 安全协议',
    words: [
      ['IP', '网际协议'],
      ['Security', '安全'],
    ],
    plain: '给 IP 分组加密和认证的一组协议。IPv6 必须支持，IPv4 可选。',
  },
  'flow-label': {
    en: 'Flow Label',
    zh: '流标签',
    words: [
      ['Flow', '流'],
      ['Label', '标签'],
    ],
    plain: '给同一条数据流（如一路视频）的分组贴上同一个标签，路由器据此统一对待，改善 QoS。',
  },
  'extension-header': {
    en: 'Extension Header',
    zh: '扩展头部',
    words: [
      ['Extension', '扩展'],
      ['Header', '头部'],
    ],
    plain: 'IPv6 固定头部后面可以挂的额外头部，用来加新功能，基本头部保持 40 字节不变。',
  },
  ndp: {
    abbr: 'NDP',
    en: 'Neighbor Discovery Protocol',
    zh: '邻居发现协议',
    words: [
      ['Neighbor', '邻居'],
      ['Discovery', '发现'],
      ['Protocol', '协议'],
    ],
    plain: '在 IPv6 里“发现邻居”的协议，替代 IPv4 的 ARP，查同一链路上邻居的 MAC 地址。',
  },
  arp: {
    abbr: 'ARP',
    en: 'Address Resolution Protocol',
    zh: '地址解析协议',
    words: [
      ['Address', '地址'],
      ['Resolution', '解析、解答'],
      ['Protocol', '协议'],
    ],
    plain: '把 IP 地址“解析”成 MAC 地址的协议：广播问“谁是这个 IP”，对方回答自己的 MAC。',
  },
  icmp: {
    abbr: 'ICMP',
    en: 'Internet Control Message Protocol',
    zh: '互联网控制消息协议',
    words: [
      ['Internet', '互联网'],
      ['Control', '控制'],
      ['Message', '消息'],
      ['Protocol', '协议'],
    ],
    plain: '在网上传“控制消息”的协议：报告差错（目的不可达、超时）和做诊断（ping）。',
  },
  migration: {
    en: 'Migration',
    zh: '迁移',
    words: [['Migration', '迁移、搬家']],
    plain: '从 IPv4 慢慢“搬家”到 IPv6 的过程。',
  },
  'dual-stack': {
    en: 'Dual Stack',
    zh: '双栈',
    words: [
      ['Dual', '双重的'],
      ['Stack', '栈（协议栈）'],
    ],
    plain: '一台设备同时装两套协议栈（IPv4 和 IPv6），对谁说哪种话。',
  },
  tunneling: {
    en: 'Tunneling',
    zh: '隧道',
    words: [['Tunneling', '挖隧道、走隧道']],
    plain: '把 IPv6 分组整个装进 IPv4 分组里，像走隧道一样穿过只懂 IPv4 的网络。',
  },
  translation: {
    en: 'Translation',
    zh: '转换',
    words: [['Translation', '翻译、转换']],
    plain: '在 IPv4 和 IPv6 之间“翻译”头部，让只懂一种协议的两端也能通信。',
  },
  '6to4': {
    en: '6to4',
    zh: '6to4 隧道',
    words: [
      ['6', 'IPv6'],
      ['to', '到、穿过'],
      ['4', 'IPv4'],
    ],
    plain: '让 IPv6 穿过 IPv4 网络的自动隧道，隧道端点的 IPv4 地址就嵌在 IPv6 地址里。',
  },
  teredo: {
    en: 'Teredo',
    zh: 'Teredo 隧道',
    words: [['Teredo', '船蛆（一种能钻穿木头的软体动物）']],
    plain: '名字取自会钻木头的船蛆，比喻这种隧道能“钻穿”NAT，让 NAT 后面的主机用上 IPv6。',
  },
  isatap: {
    abbr: 'ISATAP',
    en: 'Intra-Site Automatic Tunnel Addressing Protocol',
    zh: '站点内自动隧道寻址协议',
    words: [
      ['Intra', '内部的'],
      ['Site', '站点（一个机构的网络）'],
      ['Automatic', '自动的'],
      ['Tunnel', '隧道'],
      ['Addressing', '寻址'],
      ['Protocol', '协议'],
    ],
    plain: '在一个机构网络内部自动建隧道，让 IPv6 主机穿过内部的 IPv4 网络通信。',
  },
  nat64: {
    en: 'NAT64',
    zh: 'NAT64',
    words: [
      ['NAT', '网络地址转换'],
      ['64', '6 → 4（IPv6 转 IPv4）'],
    ],
    plain: '“6 到 4”的地址转换：让只有 IPv6 的主机访问 IPv4 服务器。',
  },
  dns64: {
    en: 'DNS64',
    zh: 'DNS64',
    words: [
      ['DNS', '域名系统'],
      ['64', '6 → 4（IPv6 与 IPv4 之间）'],
    ],
    plain: '配合 NAT64 的 DNS：对方只有 IPv4 地址（A 记录）时，合成一个 IPv6 地址（AAAA 记录）给 IPv6 主机。',
  },

  // ---------- 附录
  'optimality-principle': {
    en: 'Optimality Principle',
    zh: '最优化原理',
    words: [
      ['Optimality', '最优性'],
      ['Principle', '原理'],
    ],
    plain: '最优路径的任何一段也是最优的：J 在 I→K 的最优路径上，那 J→K 这段也最优。',
  },
  'sink-tree': {
    en: 'Sink Tree',
    zh: '汇集树',
    words: [
      ['Sink', '汇点、水槽（水流汇入的地方）'],
      ['Tree', '树'],
    ],
    plain: '所有结点到同一个目的地的最短路径像水流汇入水槽，合起来是一棵以目的地为根的树。',
  },
  dhcp: {
    abbr: 'DHCP',
    en: 'Dynamic Host Configuration Protocol',
    zh: '动态主机配置协议',
    words: [
      ['Dynamic', '动态的'],
      ['Host', '主机'],
      ['Configuration', '配置'],
      ['Protocol', '协议'],
    ],
    plain: '自动给主机“配置”网络参数的协议：开机就分到 IP 地址、掩码、网关和 DNS。',
  },
  'igrp': {
    abbr: "IGRP",
    en: "Interior Gateway Routing Protocol",
    zh: "内部网关路由协议",
    words: [
      ["Interior", "内部"],
      ["Gateway", "网关（路由器）"],
      ["Routing", "路由"],
      ["Protocol", "协议"],
    ],
    plain: "思科的距离向量协议，在 AS“内部”的网关之间交换路由，与 RIP 同类。",
  },
  'is-is': {
    abbr: "IS-IS",
    en: "Intermediate System to Intermediate System",
    zh: "中间系统到中间系统",
    words: [
      ["Intermediate", "中间"],
      ["System", "系统"],
      ["to", "到"],
      ["Intermediate", "中间"],
      ["System", "系统"],
    ],
    plain: "OSI 把路由器叫“中间系统”；这是路由器到路由器之间的链路状态协议，与 OSPF 同类。",
  },
  'ripv1': {
    abbr: "RIPv1",
    en: "Routing Information Protocol version 1",
    zh: "RIP 第 1 版",
    words: [
      ["Routing", "路由"],
      ["Information", "信息"],
      ["Protocol", "协议"],
      ["version", "版本"],
      ["1", "1"],
    ],
    plain: "第 1 版 RIP：有类路由，更新里不带子网掩码。",
  },
  'ripv2': {
    abbr: "RIPv2",
    en: "Routing Information Protocol version 2",
    zh: "RIP 第 2 版",
    words: [
      ["Routing", "路由"],
      ["Information", "信息"],
      ["Protocol", "协议"],
      ["version", "版本"],
      ["2", "2"],
    ],
    plain: "第 2 版 RIP：无类路由，更新带子网掩码，支持 CIDR，用组播 224.0.0.9 发送更新。",
  },
  'napt': {
    abbr: "NAPT",
    en: "Network Address Port Translation",
    zh: "网络地址端口转换",
    words: [
      ["Network", "网络"],
      ["Address", "地址"],
      ["Port", "端口"],
      ["Translation", "转换"],
    ],
    plain: "在网络地址转换的基础上把“端口”也一起换：多台内网主机靠不同端口共用一个公网 IP，与 PAT 是同一回事。",
  },
  'dhcpv6': {
    abbr: "DHCPv6",
    en: "Dynamic Host Configuration Protocol version 6",
    zh: "IPv6 动态主机配置协议",
    words: [
      ["Dynamic", "动态"],
      ["Host", "主机"],
      ["Configuration", "配置"],
      ["Protocol", "协议"],
      ["version", "版本"],
      ["6", "6（IPv6）"],
    ],
    plain: "给 IPv6 主机用的 DHCP：由服务器“动态”分配地址等配置，是 SLAAC 之外的另一种配置方式。",
  },
  rfc: {
    abbr: 'RFC',
    en: 'Request for Comments',
    zh: '征求意见稿（互联网标准文档）',
    words: [
      ['Request', '请求'],
      ['for', '为了'],
      ['Comments', '评论、意见'],
    ],
    plain: '字面是“请大家提意见”的文档，实际是互联网协议标准的编号文档，例如 RFC 1918 规定了私有地址。',
  },
};

export default terms;
