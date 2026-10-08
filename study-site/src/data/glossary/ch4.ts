import type { Glossary } from './types.ts';

const terms: Glossary = {
  mac: {
    abbr: 'MAC',
    en: 'Medium Access Control',
    zh: '介质访问控制',
    words: [
      ['Medium', '介质（传输媒介）'],
      ['Access', '接入、访问'],
      ['Control', '控制'],
    ],
    plain: '控制大家怎么“接入”同一条传输介质：谁、什么时候可以发。MAC 子层就做这件事。',
  },
  'broadcast-channel': {
    en: 'Broadcast channel',
    zh: '广播信道',
    words: [
      ['Broadcast', '广播'],
      ['channel', '信道'],
    ],
    plain: '一个站发出的信号所有站都能收到的共享信道。',
  },
  collision: {
    en: 'Collision',
    zh: '冲突',
    words: [['Collision', '碰撞、冲突']],
    plain: '两个站同时发，信号在线路上“撞车”，两帧都坏掉。',
  },
  'multiple-access-protocols': {
    en: 'Multiple Access Protocols',
    zh: '多路访问协议',
    words: [
      ['Multiple', '多个'],
      ['Access', '接入、访问'],
      ['Protocols', '协议'],
    ],
    plain: '“多个站接入同一信道”时的规则，用来协调谁先发、怎么避免冲突。',
  },
  'random-access': {
    en: 'Random Access Protocols',
    zh: '随机访问协议',
    words: [
      ['Random', '随机的'],
      ['Access', '接入'],
      ['Protocols', '协议'],
    ],
    plain: '有数据就尝试发，冲突了等一段“随机”时间再试，如 ALOHA、CSMA。',
  },
  'controlled-access': {
    en: 'Controlled Access Protocols',
    zh: '受控访问协议',
    words: [
      ['Controlled', '受控制的'],
      ['Access', '接入'],
      ['Protocols', '协议'],
    ],
    plain: '发送权“受控制”：轮到谁谁发，如令牌环、轮询。',
  },
  channelization: {
    en: 'Channelization Protocols',
    zh: '信道化协议',
    words: [
      ['Channelization', '信道划分'],
      ['Protocols', '协议'],
    ],
    plain: '把信道按频率、时间或编码“切成小信道”固定分给各站，如 FDMA、TDMA、CDMA。',
  },
  'token-ring': {
    en: 'Token Ring',
    zh: '令牌环',
    words: [
      ['Token', '令牌'],
      ['Ring', '环'],
    ],
    plain: '站点连成“环”，一块“令牌”在环上传递，拿到令牌的站才能发。',
  },
  polling: {
    en: 'Polling',
    zh: '轮询',
    words: [['Polling', '逐个询问']],
    plain: '主站“挨个问”各站有没有数据要发，被问到的站才发。',
  },
  aloha: {
    en: 'ALOHA',
    zh: 'ALOHA 协议',
    words: [['ALOHA', '夏威夷语“你好”']],
    plain: '夏威夷大学发明，用当地问候语“Aloha”命名：想发就发，冲突了随机等待再发。',
  },
  'pure-aloha': {
    en: 'Pure ALOHA',
    zh: '纯ALOHA',
    words: [
      ['Pure', '纯粹的'],
      ['ALOHA', 'ALOHA 协议'],
    ],
    plain: '“最原始的” ALOHA：随时可发，不做任何同步。',
  },
  'slotted-aloha': {
    en: 'Slotted ALOHA',
    zh: '时隙ALOHA',
    words: [
      ['Slotted', '分成时隙的'],
      ['ALOHA', 'ALOHA 协议'],
    ],
    plain: '把时间“切成时隙”的 ALOHA：只能在时隙开头发送，冲突机会减半。',
  },
  'vulnerable-period': {
    en: 'Vulnerable period',
    zh: '脆弱期',
    words: [
      ['Vulnerable', '易受伤害的'],
      ['period', '时期'],
    ],
    plain: '一帧“容易被撞坏”的那段时间：这期间别的站一开始发送，这帧就冲突。',
  },
  'offered-load': {
    abbr: 'G',
    en: 'Offered load',
    zh: '提供负载',
    words: [
      ['Offered', '提供的'],
      ['load', '负载'],
    ],
    plain: '所有站“提交给信道”的发送尝试量：每个帧时内平均尝试发送的帧数（含重传），记作 G。',
  },
  csma: {
    abbr: 'CSMA',
    en: 'Carrier Sense Multiple Access',
    zh: '载波侦听多路访问',
    words: [
      ['Carrier', '载波（线路上的信号）'],
      ['Sense', '侦听、感知'],
      ['Multiple', '多个'],
      ['Access', '接入'],
    ],
    plain: '多个站共用一条线，发之前先“听”线上有没有载波信号，没人在发才发。',
  },
  'listen-before-talk': {
    en: 'Listen before talk',
    zh: '先听后说',
    words: [
      ['Listen', '听'],
      ['before', '在……之前'],
      ['talk', '说'],
    ],
    plain: '说话前先听一听有没有人在说：CSMA 的核心规则。',
  },
  '1-persistent-csma': {
    en: '1-persistent CSMA',
    zh: '1-坚持CSMA',
    words: [
      ['1', '概率 1'],
      ['persistent', '坚持的、执着的'],
      ['CSMA', '载波侦听多路访问'],
    ],
    plain: '信道忙就“坚持”一直听，一空闲就以概率 1（百分之百）立刻发。',
  },
  'nonpersistent-csma': {
    en: 'nonpersistent CSMA',
    zh: '非坚持CSMA',
    words: [
      ['non', '不'],
      ['persistent', '坚持的'],
      ['CSMA', '载波侦听多路访问'],
    ],
    plain: '“不坚持”：信道忙就先走开，等一段随机时间再回来听。',
  },
  'p-persistent-csma': {
    en: 'p-persistent CSMA',
    zh: 'p-坚持CSMA',
    words: [
      ['p', '概率 p'],
      ['persistent', '坚持的'],
      ['CSMA', '载波侦听多路访问'],
    ],
    plain: '“按概率 p 坚持”：信道空闲时以概率 p 发，以 1−p 推迟到下一时隙。',
  },
  'csma-cd': {
    abbr: 'CSMA/CD',
    en: 'Carrier Sense Multiple Access with Collision Detection',
    zh: '带冲突检测的载波侦听多路访问',
    words: [
      ['Carrier', '载波（线路上的信号）'],
      ['Sense', '侦听、感知'],
      ['Multiple', '多个'],
      ['Access', '接入、访问'],
      ['with', '带有'],
      ['Collision', '冲突、碰撞'],
      ['Detection', '检测'],
    ],
    plain: '多个站共用一条线：发之前先听线上有没有信号，发的时候继续听，一旦听到撞车就立刻停。',
  },
  'jam-signal': {
    en: 'Jam signal',
    zh: '干扰信号',
    words: [
      ['Jam', '堵塞、干扰'],
      ['signal', '信号'],
    ],
    plain: '检测到冲突后故意发一段“堵塞信号”，让所有站都知道刚才撞车了。',
  },
  'binary-exponential-backoff': {
    en: 'Binary exponential backoff',
    zh: '二进制指数退避',
    words: [
      ['Binary', '二进制的（以 2 为底）'],
      ['exponential', '指数的'],
      ['backoff', '退让、退避'],
    ],
    plain: '冲突后“退让”一段随机时间；每多冲突一次，随机范围按 2 的指数翻倍（0~2^i−1 个时隙）。',
  },
  'slot-time': {
    en: 'Slot time',
    zh: '争用时隙',
    words: [
      ['Slot', '槽、时隙'],
      ['time', '时间'],
    ],
    plain: '退避计时的单位时间，等于最坏情况的往返传播时延；10 Mbps 以太网为 51.2 µs。',
  },
  'round-trip-propagation-delay': {
    abbr: '2τ',
    en: 'Round-trip propagation delay',
    zh: '往返传播时延',
    words: [
      ['Round', '来回'],
      ['trip', '行程'],
      ['propagation', '传播'],
      ['delay', '延迟'],
    ],
    plain: '信号从一端传到另一端“再传回来”的时间，等于单程传播时延的 2 倍（2τ）。',
  },
  ethernet: {
    en: 'Ethernet',
    zh: '以太网',
    words: [
      ['Ether', '以太（古人设想的传光介质）'],
      ['net', '网'],
    ],
    plain: '取名自物理学中曾设想充满空间的“以太”，比喻电缆像以太一样把信号送到每个站。最常用的有线局域网技术。',
  },
  'ieee-802-3': {
    en: 'IEEE 802.3',
    zh: 'IEEE 802.3 标准',
    words: [
      ['IEEE', '电气电子工程师学会'],
      ['802.3', '802 委员会第 3 号标准'],
    ],
    plain: 'IEEE 802 局域网委员会的第 3 号标准，就是以太网的正式标准。',
  },
  dix: {
    abbr: 'DIX',
    en: 'DEC, Intel, Xerox',
    zh: 'DIX 以太网标准',
    words: [
      ['DEC', '数字设备公司'],
      ['Intel', '英特尔'],
      ['Xerox', '施乐'],
    ],
    plain: '三家公司名的首字母：DEC、Intel、Xerox 共同制定的以太网标准（Ethernet II）。',
  },
  baseband: {
    en: 'Baseband',
    zh: '基带',
    words: [
      ['Base', '基本的'],
      ['band', '频带'],
    ],
    plain: '信号不经调制、直接用原始“基本频带”传输；10BASE5 中的 BASE 就是它。',
  },
  repeater: {
    en: 'Repeater',
    zh: '中继器',
    words: [['Repeater', '重复者、转发器']],
    plain: '把收到的信号放大后“重复”发出去，延长传输距离。',
  },
  'manchester-encoding': {
    en: 'Manchester Encoding',
    zh: '曼彻斯特编码',
    words: [
      ['Manchester', '曼彻斯特（英国城市名，该编码诞生于曼彻斯特大学）'],
      ['Encoding', '编码'],
    ],
    plain: '在曼彻斯特大学提出的编码：每一位中间必有一次跳变，跳变方向表示 0 或 1。',
  },
  'differential-manchester-encoding': {
    en: 'Differential Manchester Encoding',
    zh: '差分曼彻斯特编码',
    words: [
      ['Differential', '差分的（看变化）'],
      ['Manchester', '曼彻斯特'],
      ['Encoding', '编码'],
    ],
    plain: '“看差别”的曼彻斯特编码：位中间照样跳变，用位起点有无跳变（和前一位比有没有变化）表示 0 或 1。',
  },
  transition: {
    en: 'Transition',
    zh: '跳变',
    words: [['Transition', '转变、过渡']],
    plain: '电平从高变低或从低变高的那一下。',
  },
  'self-clocking': {
    en: 'Self-clocking',
    zh: '自同步',
    words: [
      ['Self', '自己'],
      ['clocking', '提供时钟'],
    ],
    plain: '信号“自己带时钟”：每位都有跳变，接收方据此对准节拍，不需要单独的时钟线。',
  },
  'dc-component': {
    abbr: 'DC',
    en: 'Direct Current component',
    zh: '直流分量',
    words: [
      ['Direct', '直的、恒定的'],
      ['Current', '电流'],
      ['component', '分量'],
    ],
    plain: '信号里长时间不变的“直流”成分；曼彻斯特编码每位高低各半，没有直流分量。',
  },
  'frame-format': {
    en: 'Frame format',
    zh: '帧格式',
    words: [
      ['Frame', '帧'],
      ['format', '格式'],
    ],
    plain: '一帧里各个字段按什么顺序、各占多少字节。',
  },
  preamble: {
    en: 'Preamble',
    zh: '前导码',
    words: [['Preamble', '序言、开场白']],
    plain: '帧最前面的“开场白”：7 字节 10101010…，让接收方先对准时钟。',
  },
  sfd: {
    abbr: 'SFD',
    en: 'Start Frame Delimiter',
    zh: '帧起始定界符',
    words: [
      ['Start', '开始'],
      ['Frame', '帧'],
      ['Delimiter', '定界符、分隔符'],
    ],
    plain: '标出“帧从这里开始”的 1 字节分隔符 10101011。',
  },
  'destination-address': {
    en: 'Destination Address',
    zh: '目的地址',
    words: [
      ['Destination', '目的地'],
      ['Address', '地址'],
    ],
    plain: '帧要送去的那个站的 MAC 地址。',
  },
  'source-address': {
    en: 'Source Address',
    zh: '源地址',
    words: [
      ['Source', '来源'],
      ['Address', '地址'],
    ],
    plain: '发出这一帧的站的 MAC 地址。',
  },
  'type-field': {
    en: 'Type field',
    zh: '类型字段',
    words: [
      ['Type', '类型'],
      ['field', '字段'],
    ],
    plain: 'DIX 帧中写明“数据属于哪种上层协议”的 2 字节（0x0800 = IP）。',
  },
  'length-field': {
    en: 'Length field',
    zh: '长度字段',
    words: [
      ['Length', '长度'],
      ['field', '字段'],
    ],
    plain: '802.3 帧中写明“数据部分有多少字节”的 2 字节。',
  },
  llc: {
    abbr: 'LLC',
    en: 'Logical Link Control',
    zh: '逻辑链路控制',
    words: [
      ['Logical', '逻辑的'],
      ['Link', '链路'],
      ['Control', '控制'],
    ],
    plain: '数据链路层上半部分的“逻辑链路控制”；802.3 帧靠 LLC 头说明上层协议。',
  },
  dsap: {
    abbr: 'DSAP',
    en: 'Destination Service Access Point',
    zh: '目的服务访问点',
    words: [
      ['Destination', '目的'],
      ['Service', '服务'],
      ['Access', '访问'],
      ['Point', '点'],
    ],
    plain: '接收方上层协议的“入口编号”，告诉对方把数据交给哪个上层协议。',
  },
  ssap: {
    abbr: 'SSAP',
    en: 'Source Service Access Point',
    zh: '源服务访问点',
    words: [
      ['Source', '源'],
      ['Service', '服务'],
      ['Access', '访问'],
      ['Point', '点'],
    ],
    plain: '发送方上层协议的“入口编号”。',
  },
  snap: {
    abbr: 'SNAP',
    en: 'Subnetwork Access Protocol',
    zh: '子网访问协议',
    words: [
      ['Sub', '子'],
      ['network', '网络'],
      ['Access', '访问'],
      ['Protocol', '协议'],
    ],
    plain: 'LLC 的扩展：DSAP/SSAP 为 0xAA 时再加 SNAP 头，用来写明更多种上层协议。',
  },
  padding: {
    en: 'Padding',
    zh: '填充',
    words: [['Padding', '垫料、填充物']],
    plain: '数据不足 46 字节时补上的“垫料”，凑够最小帧长度。',
  },
  fcs: {
    abbr: 'FCS',
    en: 'Frame Check Sequence',
    zh: '帧校验序列',
    words: [
      ['Frame', '帧'],
      ['Check', '校验'],
      ['Sequence', '序列'],
    ],
    plain: '帧末尾用来“校验整帧”的一串比特，以太网用 4 字节的 CRC-32。',
  },
  nic: {
    abbr: 'NIC',
    en: 'Network Interface Card',
    zh: '网卡',
    words: [
      ['Network', '网络'],
      ['Interface', '接口'],
      ['Card', '卡'],
    ],
    plain: '电脑接入网络用的“网络接口卡”，MAC 地址就写在它上面。',
  },
  oui: {
    abbr: 'OUI',
    en: 'Organizationally Unique Identifier',
    zh: '组织唯一标识符',
    words: [
      ['Organizationally', '按组织（厂商）分配的'],
      ['Unique', '唯一的'],
      ['Identifier', '标识符'],
    ],
    plain: 'IEEE 发给每个“组织”（厂商）的唯一编号，占 MAC 地址前 24 位，例如 00-60-2F 是 Cisco。',
  },
  'minimum-frame-length': {
    en: 'Min frame length',
    zh: '最小帧长度',
    words: [
      ['Min', '最小（minimum）'],
      ['frame', '帧'],
      ['length', '长度'],
    ],
    plain: '一帧至少要多长：发送时间不能短于往返传播时延 2τ，10 Mbps 以太网为 64 字节。',
  },
  'maximum-distance': {
    en: 'Max distance',
    zh: '最大距离',
    words: [
      ['Max', '最大（maximum）'],
      ['distance', '距离'],
    ],
    plain: '在给定最小帧长度下，网络两端最远能隔多远仍能检测到冲突。',
  },
  bridge: {
    en: 'Bridge',
    zh: '网桥',
    words: [['Bridge', '桥']],
    plain: '像“桥”一样把两个局域网连起来，按 MAC 地址决定帧要不要过桥。',
  },
  'switch-port': {
    en: 'Port',
    zh: '端口（交换机接口）',
    words: [['Port', '港口、端口']],
    plain: '设备上帧进出的“港口”，交换机或网桥的每个接口。',
  },
  'forwarding-table': {
    en: 'Forwarding table',
    zh: '转发表（MAC 表）',
    words: [
      ['Forwarding', '转发'],
      ['table', '表'],
    ],
    plain: '交换机记录“哪个 MAC 地址在哪个端口”的表，决定帧往哪里转发。',
  },
  flooding: {
    en: 'Flooding',
    zh: '泛洪',
    words: [['Flooding', '洪水泛滥']],
    plain: '像洪水一样漫开：把收到的帧（或分组）从除进来的那个端口（链路）外的所有端口都发出去。',
  },
  forwarding: {
    en: 'Forwarding',
    zh: '转发',
    words: [['Forwarding', '向前送、转发']],
    plain: '把帧从查表得到的那个端口“往前送”出去。',
  },
  discard: {
    en: 'Discard',
    zh: '丢弃',
    words: [['Discard', '丢掉']],
    plain: '帧不需要再发出（目的站和源站在同一端口），直接丢掉。',
  },
  'backward-learning': {
    en: 'Backward Learning',
    zh: '反向学习',
    words: [
      ['Backward', '反向、往回'],
      ['Learning', '学习'],
    ],
    plain: '交换机看帧的“来处”（源地址）学到“去处”：从哪个端口来的，以后发给它就走哪个端口。',
  },
  'collision-domain': {
    en: 'Collision domain',
    zh: '冲突域',
    words: [
      ['Collision', '冲突'],
      ['domain', '域、范围'],
    ],
    plain: '会互相“撞车”的站点范围：其中任意两站同时发送就会冲突。',
  },
  'broadcast-domain': {
    en: 'Broadcast domain',
    zh: '广播域',
    words: [
      ['Broadcast', '广播'],
      ['domain', '域、范围'],
    ],
    plain: '一个广播帧能到达的站点范围，路由器会把它隔开。',
  },
  'spanning-tree-protocol': {
    abbr: 'STP',
    en: 'Spanning Tree Protocol',
    zh: '生成树协议',
    words: [
      ['Spanning', '跨越、覆盖全部的'],
      ['Tree', '树'],
      ['Protocol', '协议'],
    ],
    plain: '在有环路的网桥网络里找出一棵“覆盖所有网桥的树”，关掉多余端口，消除环路。',
  },
  vlan: {
    abbr: 'VLAN',
    en: 'Virtual Local Area Network',
    zh: '虚拟局域网',
    words: [
      ['Virtual', '虚拟的'],
      ['Local', '本地的'],
      ['Area', '区域'],
      ['Network', '网络'],
    ],
    plain: '在交换机上用配置“虚拟”划分出的逻辑局域网，每个 VLAN 是一个独立的广播域。',
  },
  'ethernet-ii': {
    en: 'Ethernet II',
    zh: '以太网 II（DIX 帧格式）',
    words: [
      ['Ethernet', '以太网'],
      ['II', '第 2 版'],
    ],
    plain: 'DIX 以太网标准的“第 2 版”，帧里用类型字段标明上层协议；今天的 IP 分组几乎都用这种帧封装。',
  },
};

export default terms;
