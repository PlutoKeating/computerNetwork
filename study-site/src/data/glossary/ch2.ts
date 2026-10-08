import type { Glossary } from './types.ts';

const terms: Glossary = {
  bandwidth: {
    en: 'Bandwidth',
    zh: '带宽',
    words: [
      ['Band', '频带、波段'],
      ['width', '宽度'],
    ],
    plain: '“频带的宽度”：信道能通过的频率范围有多宽，单位 Hz。',
  },
  'fourier-series': {
    en: 'Fourier Series',
    zh: '傅里叶级数',
    words: [
      ['Fourier', '傅里叶（法国数学家）'],
      ['Series', '级数、一串'],
    ],
    plain: '傅里叶提出的“一串正弦波相加”：任何周期信号都能拆成基频加各次谐波。',
  },
  'fundamental-frequency': {
    en: 'Fundamental Frequency',
    zh: '基频',
    words: [
      ['Fundamental', '基本的'],
      ['Frequency', '频率'],
    ],
    plain: '周期信号里“最基本”的那个频率，等于 1 / 周期。',
  },
  harmonic: {
    en: 'Harmonic',
    zh: '谐波',
    words: [['Harmonic', '谐波、和声']],
    plain: '频率是基频整数倍的正弦波（2f、3f…），像乐器的泛音。',
  },
  channel: {
    en: 'Channel',
    zh: '信道',
    words: [['Channel', '通道、频道']],
    plain: '信号走的“通道”，可以是一根线，也可以是一段频率。',
  },
  'cutoff-frequency': {
    en: 'Cutoff Frequency',
    zh: '截止频率',
    words: [
      ['Cutoff', '切断'],
      ['Frequency', '频率'],
    ],
    plain: '在这个频率处信号被“切断”：功率降到一半（−3 dB），更高的频率基本过不去。',
  },
  hz: {
    abbr: 'Hz',
    en: 'Hertz',
    zh: '赫兹',
    words: [['Hertz', '赫兹（德国物理学家）']],
    plain: '频率单位，以赫兹命名，1 Hz = 每秒 1 个周期。',
  },
  bps: {
    abbr: 'bps',
    en: 'bits per second',
    zh: '比特每秒',
    words: [
      ['bits', '比特'],
      ['per', '每'],
      ['second', '秒'],
    ],
    plain: '字面就是“每秒多少比特”，数据速率的单位。',
  },
  analog: {
    en: 'Analog',
    zh: '模拟',
    words: [['Analog', '模拟的、连续的']],
    plain: '信号连续变化，取值有无穷多种，例如声波、电话线上的电压。',
  },
  digital: {
    en: 'Digital',
    zh: '数字',
    words: [['Digital', '数字的（digit 数位）']],
    plain: '只取有限几个离散值（如 0 和 1）的信号或数据。',
  },
  'nyquist-theorem': {
    en: 'Nyquist Theorem',
    zh: '奈奎斯特定理',
    words: [
      ['Nyquist', '奈奎斯特（美国工程师）'],
      ['Theorem', '定理'],
    ],
    plain: '奈奎斯特给出的定理：无噪声信道最大速率 = 2H log₂V。',
  },
  'noiseless-channel': {
    en: 'Noiseless Channel',
    zh: '无噪声信道',
    words: [
      ['Noiseless', '没有噪声的（noise 噪声 + less 没有）'],
      ['Channel', '信道'],
    ],
    plain: '理想的“没有噪声”的信道，奈奎斯特定理的前提。',
  },
  'signal-level': {
    en: 'Discrete Signal Level',
    zh: '离散信号电平',
    words: [
      ['Discrete', '离散的、分开的'],
      ['Signal', '信号'],
      ['Level', '电平、等级'],
    ],
    plain: '信号能取的几个“分开的等级”，V 个电平每个符号携带 log₂V 比特。',
  },
  'data-rate': {
    en: 'Data Rate',
    zh: '数据速率',
    words: [
      ['Data', '数据'],
      ['Rate', '速率'],
    ],
    plain: '每秒传多少比特（bps），也叫比特率 Bit Rate。',
  },
  'shannon-theory': {
    en: 'Shannon Theory',
    zh: '香农定理',
    words: [
      ['Shannon', '香农（信息论之父）'],
      ['Theory', '理论'],
    ],
    plain: '香农的信道容量定理：有噪声信道最大速率 = H log₂(1 + S/N)。',
  },
  'channel-capacity': {
    en: 'Channel Capacity',
    zh: '信道容量',
    words: [
      ['Channel', '信道'],
      ['Capacity', '容量'],
    ],
    plain: '信道最多能“装下”的数据速率，是理论上限。',
  },
  'noisy-channel': {
    en: 'Noisy Channel',
    zh: '有噪声信道',
    words: [
      ['Noisy', '有噪声的'],
      ['Channel', '信道'],
    ],
    plain: '真实信道都“有噪声”，香农定理就是给这种信道算上限。',
  },
  snr: {
    abbr: 'SNR',
    en: 'Signal-to-Noise Ratio',
    zh: '信噪比',
    words: [
      ['Signal', '信号'],
      ['to', '对'],
      ['Noise', '噪声'],
      ['Ratio', '比值'],
    ],
    plain: '“信号对噪声的比值”S/N：信号功率是噪声功率的多少倍。',
  },
  db: {
    abbr: 'dB',
    en: 'Decibel',
    zh: '分贝',
    words: [['Decibel', '分贝（deci 十分之一 + bel 贝尔）']],
    plain: '“十分之一贝尔”，用 10 log₁₀ 把很大的比值压成小数字：30 dB = 1000 倍。',
  },
  utp: {
    abbr: 'UTP',
    en: 'Unshielded Twisted Pair',
    zh: '非屏蔽双绞线',
    words: [
      ['Unshielded', '无屏蔽的（un 不 + shielded 有屏蔽的）'],
      ['Twisted', '绞合的'],
      ['Pair', '一对'],
    ],
    plain: '“没有屏蔽层的、绞在一起的一对对铜线”，就是常见的网线。',
  },
  'shielded-twisted-pair': {
    abbr: 'STP',
    en: 'Shielded Twisted Pair',
    zh: '屏蔽双绞线',
    words: [
      ['Shielded', '有屏蔽的'],
      ['Twisted', '绞合的'],
      ['Pair', '一对'],
    ],
    plain: '外面多包一层金属“屏蔽”的双绞线，抗干扰更强。',
  },
  'coaxial-cable': {
    en: 'Coaxial Cable',
    zh: '同轴电缆',
    words: [
      ['Coaxial', '同轴的（co 共同 + axial 轴的）'],
      ['Cable', '电缆'],
    ],
    plain: '中心导体和外层屏蔽网“共用一根轴线”的电缆，有线电视线就是它。',
  },
  emi: {
    abbr: 'EMI',
    en: 'Electromagnetic Interference',
    zh: '电磁干扰',
    words: [
      ['Electromagnetic', '电磁的'],
      ['Interference', '干扰'],
    ],
    plain: '外界“电磁”信号对线路的“干扰”，铜线怕它，光纤不受影响。',
  },
  crosstalk: {
    en: 'Crosstalk',
    zh: '串扰',
    words: [
      ['Cross', '交叉'],
      ['talk', '说话'],
    ],
    plain: '相邻线路的信号“串过来说话”，互相干扰。',
  },
  'copper-wire': {
    en: 'Copper Wire',
    zh: '铜线',
    words: [
      ['Copper', '铜'],
      ['Wire', '导线'],
    ],
    plain: '用铜做的导线，传电信号，包括双绞线和同轴电缆。',
  },
  'optical-fiber': {
    en: 'Optical Fiber',
    zh: '光纤',
    words: [
      ['Optical', '光的'],
      ['Fiber', '纤维'],
    ],
    plain: '“传光的玻璃纤维”：用光脉冲传数据，带宽大、距离远、不怕电磁干扰。',
  },
  'multimode-fiber': {
    en: 'Multimode Fiber',
    zh: '多模光纤',
    words: [
      ['Multimode', '多模式的（multi 多 + mode 模式）'],
      ['Fiber', '光纤'],
    ],
    plain: '光以“多种角度（多个模式）”在纤芯里反射前进，纤芯粗，距离短。',
  },
  'single-mode-fiber': {
    en: 'Single-mode Fiber',
    zh: '单模光纤',
    words: [
      ['Single', '单一'],
      ['mode', '模式'],
      ['Fiber', '光纤'],
    ],
    plain: '纤芯极细，光只走“一种模式”（几乎直线），距离长、带宽高。',
  },
  modem: {
    en: 'Modulator-Demodulator',
    abbr: 'Modem',
    zh: '调制解调器',
    words: [
      ['Modulator', '调制器'],
      ['Demodulator', '解调器'],
    ],
    plain: 'Modem 就是 MOdulator + DEModulator 拼成的词：发送时调制，接收时解调。',
  },
  modulation: {
    en: 'Modulation',
    zh: '调制',
    words: [['Modulation', '调制、调节']],
    plain: '“调节载波”：改变载波的幅度、频率或相位，把数字数据装到模拟信号上。',
  },
  demodulation: {
    en: 'Demodulation',
    zh: '解调',
    words: [['Demodulation', '解调（de 反向 + modulation 调制）']],
    plain: '调制的“反过程”：从收到的已调信号里取回数字数据。',
  },
  'carrier-wave': {
    en: 'Carrier Wave',
    zh: '载波',
    words: [
      ['Carrier', '运载者'],
      ['Wave', '波'],
    ],
    plain: '“运载数据的波”：一条固定的正弦波，调制就是改它的参数来携带信息。',
  },
  am: {
    abbr: 'AM',
    en: 'Amplitude Modulation',
    zh: '幅度调制',
    words: [
      ['Amplitude', '幅度、振幅'],
      ['Modulation', '调制'],
    ],
    plain: '改变载波的“振幅”来表示数据：大振幅 = 1，小振幅 = 0。',
  },
  fm: {
    abbr: 'FM',
    en: 'Frequency Modulation',
    zh: '频率调制',
    words: [
      ['Frequency', '频率'],
      ['Modulation', '调制'],
    ],
    plain: '改变载波的“频率”来表示数据：高频 = 1，低频 = 0。',
  },
  pm: {
    abbr: 'PM',
    en: 'Phase Modulation',
    zh: '相位调制',
    words: [
      ['Phase', '相位'],
      ['Modulation', '调制'],
    ],
    plain: '改变载波的“相位”来表示数据：相移 180° = 1，不移 = 0。',
  },
  ask: {
    abbr: 'ASK',
    en: 'Amplitude Shift Keying',
    zh: '幅移键控',
    words: [
      ['Amplitude', '幅度'],
      ['Shift', '移动、改变'],
      ['Keying', '键控（像按电报键一样切换）'],
    ],
    plain: '用“改变幅度”来按键式地切换 0 和 1，即二进制的幅度调制。',
  },
  fsk: {
    abbr: 'FSK',
    en: 'Frequency Shift Keying',
    zh: '频移键控',
    words: [
      ['Frequency', '频率'],
      ['Shift', '移动、改变'],
      ['Keying', '键控'],
    ],
    plain: '用“改变频率”来切换 0 和 1，即二进制的频率调制。',
  },
  psk: {
    abbr: 'PSK',
    en: 'Phase Shift Keying',
    zh: '相移键控',
    words: [
      ['Phase', '相位'],
      ['Shift', '移动、改变'],
      ['Keying', '键控'],
    ],
    plain: '用“改变相位”来切换 0 和 1，即二进制的相位调制。',
  },
  bpsk: {
    abbr: 'BPSK',
    en: 'Binary Phase Shift Keying',
    zh: '二进制相移键控',
    words: [
      ['Binary', '二进制'],
      ['Phase', '相位'],
      ['Shift', '移动'],
      ['Keying', '键控'],
    ],
    plain: '只有 2 种相位的相移键控，每个符号 1 比特。',
  },
  qpsk: {
    abbr: 'QPSK',
    en: 'Quadrature Phase Shift Keying',
    zh: '正交相移键控',
    words: [
      ['Quadrature', '正交、四分之一周期（90°）'],
      ['Phase', '相位'],
      ['Shift', '移动'],
      ['Keying', '键控'],
    ],
    plain: '相位以 90° 为间隔取 4 种（0°、90°、180°、270°），每个符号携带 2 比特。',
  },
  qam: {
    abbr: 'QAM',
    en: 'Quadrature Amplitude Modulation',
    zh: '正交幅度调制',
    words: [
      ['Quadrature', '正交'],
      ['Amplitude', '幅度'],
      ['Modulation', '调制'],
    ],
    plain: '同时改“幅度”和“相位”，组合出 16、64 种符号；QAM16 每符号 4 比特，QAM64 每符号 6 比特。',
  },
  'constellation-diagram': {
    en: 'Constellation Diagram',
    zh: '星座图',
    words: [
      ['Constellation', '星座'],
      ['Diagram', '图'],
    ],
    plain: '把每种符号画成平面上的一个点，看起来像“星座”：点到原点的距离是振幅，角度是相位。',
  },
  'spectral-efficiency': {
    en: 'Spectral Efficiency',
    zh: '频谱效率',
    words: [
      ['Spectral', '频谱的'],
      ['Efficiency', '效率'],
    ],
    plain: '每 1 Hz 带宽能传多少比特；每个符号携带的比特越多，频谱效率越高。',
  },
  'baud-rate': {
    en: 'Baud Rate',
    zh: '波特率',
    words: [
      ['Baud', '波特（以法国工程师 Baudot 命名）'],
      ['Rate', '速率'],
    ],
    plain: '每秒信号变化（符号）的次数；数据速率 = 波特率 × 每符号比特数。',
  },
  multiplexing: {
    en: 'Multiplexing',
    zh: '复用',
    words: [['Multiplexing', '多路复用（multi 多 + plex 重叠）']],
    plain: '“多路叠在一起”：让多路信号共享同一条信道。',
  },
  trunk: {
    en: 'Trunk',
    zh: '干线',
    words: [['Trunk', '树干、主干']],
    plain: '像树干一样的长途“主干”线路，昂贵，所以要复用。',
  },
  fdm: {
    abbr: 'FDM',
    en: 'Frequency Division Multiplexing',
    zh: '频分复用',
    words: [
      ['Frequency', '频率'],
      ['Division', '划分'],
      ['Multiplexing', '复用'],
    ],
    plain: '“按频率划分”来复用：每路信号占一段频带，大家同时传。',
  },
  tdm: {
    abbr: 'TDM',
    en: 'Time Division Multiplexing',
    zh: '时分复用',
    words: [
      ['Time', '时间'],
      ['Division', '划分'],
      ['Multiplexing', '复用'],
    ],
    plain: '“按时间划分”来复用：各路轮流在自己的时隙里用整条信道。',
  },
  wdm: {
    abbr: 'WDM',
    en: 'Wavelength Division Multiplexing',
    zh: '波分复用',
    words: [
      ['Wavelength', '波长'],
      ['Division', '划分'],
      ['Multiplexing', '复用'],
    ],
    plain: '“按光的波长划分”来复用：不同颜色的光在同一根光纤里同时传，就是光纤上的频分复用。',
  },
  'guard-band': {
    en: 'Guard Band',
    zh: '保护频带',
    words: [
      ['Guard', '保护、守卫'],
      ['Band', '频带'],
    ],
    plain: '相邻频带之间空出来“守卫”的一小段频率，防止互相干扰。',
  },
  'time-slot': {
    en: 'Time Slot',
    zh: '时隙',
    words: [
      ['Time', '时间'],
      ['Slot', '槽、空位'],
    ],
    plain: '时间被切成的一个个“小格子”，每格给一路信号用。',
  },
  'synchronous-tdm': {
    en: 'Synchronous TDM',
    zh: '同步 TDM',
    words: [
      ['Synchronous', '同步的、固定节拍的'],
      ['TDM', '时分复用'],
    ],
    plain: '按固定节拍给每路分配固定时隙，没数据时时隙就空着浪费。',
  },
  'statistical-tdm': {
    abbr: 'STDM',
    en: 'Statistical TDM',
    zh: '统计 TDM',
    words: [
      ['Statistical', '统计的'],
      ['TDM', '时分复用'],
    ],
    plain: '按“统计上谁有数据”动态分时隙，效率更高，每个时隙要带地址。',
  },
  'circuit-switching': {
    en: 'Circuit Switching',
    zh: '电路交换',
    words: [
      ['Circuit', '电路'],
      ['Switching', '交换'],
    ],
    plain: '通信前先接通一条专用“电路”，全程独占，像传统打电话。',
  },
  'message-switching': {
    en: 'Message Switching',
    zh: '报文交换',
    words: [
      ['Message', '报文'],
      ['Switching', '交换'],
    ],
    plain: '以整条“报文”为单位，每个节点收完整条再转发，像电报。',
  },
  'packet-switching': {
    en: 'Packet Switching',
    zh: '分组交换',
    words: [
      ['Packet', '分组'],
      ['Switching', '交换'],
    ],
    plain: '把报文切成小“分组”，每个分组独立存储转发，Internet 就这样工作。',
  },
  'store-and-forward': {
    en: 'Store-and-Forward',
    zh: '存储转发',
    words: [
      ['Store', '存储'],
      ['and', '然后'],
      ['Forward', '转发'],
    ],
    plain: '中间节点先把数据“存”下来，收完整了再“转发”出去。',
  },
  pstn: {
    abbr: 'PSTN',
    en: 'Public Switched Telephone Network',
    zh: '公共交换电话网',
    words: [
      ['Public', '公共的'],
      ['Switched', '交换的'],
      ['Telephone', '电话'],
      ['Network', '网络'],
    ],
    plain: '大家共用的、靠电路交换接通的传统电话网。',
  },
  'virtual-circuit': {
    en: 'Virtual Circuit',
    zh: '虚电路',
    words: [
      ['Virtual', '虚拟的'],
      ['Circuit', '电路'],
    ],
    plain: '“看起来像电路”：先建立一条逻辑路径，分组都走这条路，但线路并不独占。',
  },
  'bursty-traffic': {
    en: 'Bursty Traffic',
    zh: '突发流量',
    words: [
      ['Bursty', '突发的、一阵一阵的'],
      ['Traffic', '流量'],
    ],
    plain: '数据一阵一阵地来，时多时无，分组交换最适合这种流量。',
  },
  'propagation-delay': {
    en: 'Propagation Delay',
    zh: '传播时延',
    words: [
      ['Propagation', '传播'],
      ['Delay', '时延、延迟'],
    ],
    plain: '信号在线路上“跑过去”需要的时间 = 距离 ÷ 信号速度。',
  },
  'mobile-phone-system': {
    en: 'Mobile-phone System',
    zh: '移动电话系统',
    words: [
      ['Mobile', '移动的'],
      ['phone', '电话'],
      ['System', '系统'],
    ],
    plain: '手机通信系统，采用蜂窝结构，用户移动时自动切换基站。',
  },
  cell: {
    en: 'Cell',
    zh: '小区',
    words: [['Cell', '蜂窝、小格子']],
    plain: '覆盖区域被分成的一个个“蜂窝小格”，每格一个基站，所以叫蜂窝网络（cellular）。',
  },
  'base-station': {
    en: 'Base Station',
    zh: '基站',
    words: [
      ['Base', '基地'],
      ['Station', '站'],
    ],
    plain: '每个小区中心的“基地站”，负责和区内手机通信。',
  },
  'frequency-reuse': {
    en: 'Frequency Reuse',
    zh: '频率复用',
    words: [
      ['Frequency', '频率'],
      ['Reuse', '重复使用'],
    ],
    plain: '同一组频率在“不相邻”的小区里“重复使用”，有限的频率服务更多用户。',
  },
  handoff: {
    en: 'Handoff',
    zh: '切换',
    words: [
      ['Hand', '手'],
      ['off', '交出去'],
    ],
    plain: '像接力“交棒”：手机移到新小区时，通话从旧基站交给新基站。',
  },
  fdma: {
    abbr: 'FDMA',
    en: 'Frequency Division Multiple Access',
    zh: '频分多址',
    words: [
      ['Frequency', '频率'],
      ['Division', '划分'],
      ['Multiple', '多个'],
      ['Access', '接入'],
    ],
    plain: '“按频率划分”让多个用户接入：每个用户占一段频率。',
  },
  tdma: {
    abbr: 'TDMA',
    en: 'Time Division Multiple Access',
    zh: '时分多址',
    words: [
      ['Time', '时间'],
      ['Division', '划分'],
      ['Multiple', '多个'],
      ['Access', '接入'],
    ],
    plain: '“按时间划分”让多个用户接入：每个用户轮流用自己的时隙。',
  },
  cdma: {
    abbr: 'CDMA',
    en: 'Code Division Multiple Access',
    zh: '码分多址',
    words: [
      ['Code', '编码'],
      ['Division', '划分'],
      ['Multiple', '多个'],
      ['Access', '接入'],
    ],
    plain: '“按编码划分”让多个用户接入：大家同时用同一频带，靠各自的码片序列区分。',
  },
  ofdma: {
    abbr: 'OFDMA',
    en: 'Orthogonal Frequency Division Multiple Access',
    zh: '正交频分多址',
    words: [
      ['Orthogonal', '正交的、互不干扰的'],
      ['Frequency', '频率'],
      ['Division', '划分'],
      ['Multiple', '多个'],
      ['Access', '接入'],
    ],
    plain: '把频带切成许多“互相正交”的子载波分给用户，4G LTE 使用。',
  },
  gsm: {
    abbr: 'GSM',
    en: 'Global System for Mobile Communications',
    zh: '全球移动通信系统',
    words: [
      ['Global', '全球的'],
      ['System', '系统'],
      ['for', '用于'],
      ['Mobile', '移动'],
      ['Communications', '通信'],
    ],
    plain: '“全球通用的移动通信系统”，2G 数字手机标准，采用 TDMA。',
  },
  lte: {
    abbr: 'LTE',
    en: 'Long Term Evolution',
    zh: '长期演进',
    words: [
      ['Long', '长'],
      ['Term', '期'],
      ['Evolution', '演进'],
    ],
    plain: '“长期演进”计划的成果，就是 4G 标准。',
  },
  'spreading-code': {
    en: 'Spreading Code',
    zh: '扩频码',
    words: [
      ['Spreading', '扩展、展开'],
      ['Code', '编码'],
    ],
    plain: '把每个比特“展开”成一串码片的编码，每个用户一个唯一的扩频码。',
  },
  'spread-spectrum': {
    en: 'Spread Spectrum',
    zh: '扩频',
    words: [
      ['Spread', '展开'],
      ['Spectrum', '频谱'],
    ],
    plain: '把信号“展开”到很宽的频谱上传输，抗干扰强，CDMA 的基础。',
  },
  'chip-sequence': {
    en: 'Chip Sequence',
    zh: '码片序列',
    words: [
      ['Chip', '码片（很小的一片）'],
      ['Sequence', '序列'],
    ],
    plain: '一个比特被切成的一串“小片”（如 8 个码片），每个站的序列各不相同。',
  },
  orthogonal: {
    en: 'Orthogonal',
    zh: '正交',
    words: [['Orthogonal', '正交的、垂直的']],
    plain: '像两条垂直的线互不影响：两个不同站的码片序列规格化内积为 0。',
  },
  'inner-product': {
    en: 'Normalized Inner Product',
    zh: '规格化内积',
    words: [
      ['Normalized', '归一化的、规格化的'],
      ['Inner', '内'],
      ['Product', '积'],
    ],
    plain: '两个序列逐位相乘再相加，最后除以码片数 m；结果 +1、−1、0 分别表示发 1、发 0、没发。',
  },
  'soft-handoff': {
    en: 'Soft Handoff',
    zh: '软切换',
    words: [
      ['Soft', '柔和的'],
      ['Handoff', '切换'],
    ],
    plain: '先连上新基站再断开旧基站，通话不中断，CDMA 的优点之一。',
  },
  'led': {
    abbr: "LED",
    en: "Light Emitting Diode",
    zh: "发光二极管",
    words: [
      ["Light", "光"],
      ["Emitting", "发射"],
      ["Diode", "二极管"],
    ],
    plain: "会发光的二极管。多模光纤用它做光源，便宜，但光束较散，只适合短距离。",
  },
  'dvb-s': {
    abbr: "DVB-S",
    en: "Digital Video Broadcasting - Satellite",
    zh: "卫星数字视频广播",
    words: [
      ["Digital", "数字"],
      ["Video", "视频"],
      ["Broadcasting", "广播"],
      ["Satellite", "卫星"],
    ],
    plain: "通过“卫星”播出的“数字视频广播”标准，使用 QPSK 调制。",
  },
  'dsl': {
    abbr: "DSL",
    en: "Digital Subscriber Line",
    zh: "数字用户线路",
    words: [
      ["Digital", "数字"],
      ["Subscriber", "用户"],
      ["Line", "线路"],
    ],
    plain: "在“用户”家原有的电话“线路”上传“数字”数据，例如 ADSL 宽带。",
  },
  'amps': {
    abbr: "AMPS",
    en: "Advanced Mobile Phone System",
    zh: "高级移动电话系统",
    words: [
      ["Advanced", "先进的"],
      ["Mobile", "移动"],
      ["Phone", "电话"],
      ["System", "系统"],
    ],
    plain: "1G 时代的模拟手机系统，名字里的“先进”是相对当年的车载电话而言。",
  },
  'cdma2000': {
    abbr: "CDMA2000",
    en: "Code Division Multiple Access 2000",
    zh: "CDMA2000（3G 标准）",
    words: [
      ["Code", "码"],
      ["Division", "分"],
      ["Multiple", "多"],
      ["Access", "址（接入）"],
      ["2000", "2000（代号）"],
    ],
    plain: "基于码分多址的 3G 标准，“2000”来自面向 2000 年前后的第三代移动通信计划。",
  },
  'wcdma': {
    abbr: "WCDMA",
    en: "Wideband Code Division Multiple Access",
    zh: "宽带码分多址",
    words: [
      ["Wideband", "宽带"],
      ["Code", "码"],
      ["Division", "分"],
      ["Multiple", "多"],
      ["Access", "址（接入）"],
    ],
    plain: "用更“宽”的频带做码分多址，传更多 3G 数据；由 GSM 体系演进而来。",
  },
  'nr': {
    abbr: "NR",
    en: "New Radio",
    zh: "新空口（5G 无线接口）",
    words: [
      ["New", "新的"],
      ["Radio", "无线电"],
    ],
    plain: "5G 的无线接口叫“新无线电”，表示它相对 4G LTE 是一套重新设计的空中接口。",
  },
  'gps': {
    abbr: "GPS",
    en: "Global Positioning System",
    zh: "全球定位系统",
    words: [
      ["Global", "全球"],
      ["Positioning", "定位"],
      ["System", "系统"],
    ],
    plain: "用卫星给“全球”任何地方“定位”的系统；各颗卫星的信号也靠 CDMA 的码来区分。",
  },
};

export default terms;
