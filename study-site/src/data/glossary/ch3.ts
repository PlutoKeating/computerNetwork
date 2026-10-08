import type { Glossary } from './types.ts';

const terms: Glossary = {
  dll: {
    abbr: 'DLL',
    en: 'Data Link Layer',
    zh: '数据链路层',
    words: [
      ['Data', '数据'],
      ['Link', '链路'],
      ['Layer', '层'],
    ],
    plain: '管“一条链路”上数据怎么走的那一层：把比特装成帧，在相邻两个节点之间送过去。',
  },
  'character-count': {
    en: 'Character Count',
    zh: '字符计数法',
    words: [
      ['Character', '字符'],
      ['Count', '计数'],
    ],
    plain: '帧头先写“本帧有几个字符”，接收方照着数够就切一帧。',
  },
  'byte-stuffing': {
    en: 'Flag bytes with byte stuffing',
    zh: '带字符填充的首尾界符法',
    words: [
      ['Flag', '标志'],
      ['bytes', '字节'],
      ['with', '带有'],
      ['byte', '字节'],
      ['stuffing', '填充'],
    ],
    plain: '用“标志字节”当帧的首尾；数据里撞上标志字节时，在它前面“塞”一个转义字节。',
  },
  'bit-stuffing': {
    en: 'Starting and ending flags, with bit stuffing',
    zh: '带位填充的首尾标志法',
    words: [
      ['Starting', '开始'],
      ['and', '和'],
      ['ending', '结束'],
      ['flags', '标志'],
      ['with', '带有'],
      ['bit', '比特、位'],
      ['stuffing', '填充'],
    ],
    plain: '帧的开始和结束各放一个标志 01111110；数据里每连续 5 个 1 就“塞”进一个 0，避免和标志混淆。',
  },
  'physical-layer-coding-violations': {
    en: 'Physical layer coding violations',
    zh: '物理层编码违例法',
    words: [
      ['Physical', '物理'],
      ['layer', '层'],
      ['coding', '编码'],
      ['violations', '违规、违例'],
    ],
    plain: '故意发一个物理层编码规则里“违规”的信号（数据里不会出现），拿它当帧的边界。',
  },
  'flag-byte': {
    en: 'Flag byte',
    zh: '标志字节',
    words: [
      ['Flag', '旗子、标志'],
      ['byte', '字节'],
    ],
    plain: '插在帧首尾的“小旗子”字节（如 0x7E），接收方看到它就知道帧开始或结束。',
  },
  esc: {
    abbr: 'ESC',
    en: 'Escape byte',
    zh: '转义字节',
    words: [
      ['Escape', '逃离、转义'],
      ['byte', '字节'],
    ],
    plain: '告诉接收方“下一个字节别按特殊含义理解”的字节（如 0x7D），让数据里的标志字节“逃过”被当成帧边界。',
  },
  ppp: {
    abbr: 'PPP',
    en: 'Point-to-Point Protocol',
    zh: '点对点协议',
    words: [
      ['Point', '点'],
      ['to', '到'],
      ['Point', '点'],
      ['Protocol', '协议'],
    ],
    plain: '只连两个端点（一点到另一点）的链路协议，用字节填充定界，常见于拨号和宽带接入。',
  },
  hdlc: {
    abbr: 'HDLC',
    en: 'High-Level Data Link Control',
    zh: '高级数据链路控制',
    words: [
      ['High', '高'],
      ['Level', '级'],
      ['Data', '数据'],
      ['Link', '链路'],
      ['Control', '控制'],
    ],
    plain: '一种“高级”的数据链路控制协议，用 01111110 标志和位填充划分帧。',
  },
  'error-correction': {
    en: 'Error correction',
    zh: '差错纠正',
    words: [
      ['Error', '错误、差错'],
      ['correction', '纠正'],
    ],
    plain: '不但查出哪一位错了，还能直接把它改对，不用重发。',
  },
  'error-correcting-code': {
    en: 'Error-correcting code',
    zh: '纠错码',
    words: [
      ['Error', '错误'],
      ['correcting', '纠正的'],
      ['code', '码'],
    ],
    plain: '“能纠正错误的编码”：冗余位多到足以算出错在哪一位，例如海明码。',
  },
  'error-detecting-code': {
    en: 'Error-detecting code',
    zh: '检错码',
    words: [
      ['Error', '错误'],
      ['detecting', '检测的'],
      ['code', '码'],
    ],
    plain: '“能检测错误的编码”：只能发现出错，例如奇偶校验、CRC。',
  },
  codeword: {
    en: 'Codeword',
    zh: '码字',
    words: [
      ['Code', '编码'],
      ['word', '字'],
    ],
    plain: '编码后的一整串比特（数据位 + 校验位），就是一个“码的字”。',
  },
  'hamming-distance': {
    en: 'Hamming distance',
    zh: '汉明距离',
    words: [
      ['Hamming', '汉明（人名）'],
      ['distance', '距离'],
    ],
    plain: '汉明提出的“两个码字之间的距离”：对应位不同的位数，差几位距离就是几。',
  },
  'minimum-hamming-distance': {
    en: 'Minimum Hamming distance',
    zh: '最小汉明距离',
    words: [
      ['Minimum', '最小的'],
      ['Hamming', '汉明'],
      ['distance', '距离'],
    ],
    plain: '一套编码里任意两个合法码字之间汉明距离的最小值，记作 d_min，决定能检几位错、纠几位错。',
  },
  xor: {
    abbr: 'XOR',
    en: 'Exclusive OR',
    zh: '异或',
    words: [
      ['Exclusive', '排他的、互斥的'],
      ['OR', '或'],
    ],
    plain: '“排他的或”：两位相同得 0，不同得 1。模 2 加减法就是异或。',
  },
  'hamming-code': {
    en: 'Hamming code',
    zh: '海明码',
    words: [
      ['Hamming', '汉明/海明（人名）'],
      ['code', '码'],
    ],
    plain: '汉明设计的纠错码：校验位放在 1、2、4、8… 位置，能找出并纠正 1 位错误。',
  },
  'parity-bit': {
    en: 'Parity bit',
    zh: '校验位',
    words: [
      ['Parity', '奇偶性'],
      ['bit', '位'],
    ],
    plain: '专门用来凑“奇偶性”的那一位，让一组位置里 1 的个数为偶数（或奇数）。',
  },
  'data-bit': {
    en: 'Data bit',
    zh: '数据位',
    words: [
      ['Data', '数据'],
      ['bit', '位'],
    ],
    plain: '码字中装真正数据的位，区别于校验位。',
  },
  syndrome: {
    en: 'Syndrome',
    zh: '校验结果（综合征）',
    words: [['Syndrome', '症状、综合征']],
    plain: '接收方重新校验得到的“症状”：各个不通过的校验位编号加起来，就指向出错的位置。',
  },
  'single-bit-error': {
    en: 'Single-bit error',
    zh: '单比特错误',
    words: [
      ['Single', '单个'],
      ['bit', '比特'],
      ['error', '错误'],
    ],
    plain: '只有 1 位被噪声翻转（0 变 1 或 1 变 0）。',
  },
  'parity-check': {
    en: 'Parity check',
    zh: '奇偶校验',
    words: [
      ['Parity', '奇偶性'],
      ['check', '检查'],
    ],
    plain: '检查 1 的个数是奇数还是偶数是否符合约定；能发现奇数个位出错。',
  },
  'even-parity': {
    en: 'Even parity',
    zh: '偶校验',
    words: [
      ['Even', '偶数的'],
      ['parity', '奇偶性'],
    ],
    plain: '约定 1 的总数为“偶数”。',
  },
  'odd-parity': {
    en: 'Odd parity',
    zh: '奇校验',
    words: [
      ['Odd', '奇数的'],
      ['parity', '奇偶性'],
    ],
    plain: '约定 1 的总数为“奇数”。',
  },
  crc: {
    abbr: 'CRC',
    en: 'Cyclic Redundancy Check',
    zh: '循环冗余校验',
    words: [
      ['Cyclic', '循环的'],
      ['Redundancy', '冗余'],
      ['Check', '校验'],
    ],
    plain: '用“循环码”算出几位“多余的”（冗余）校验位附在数据后，接收方再除一次检查余数是否为 0。',
  },
  'generator-polynomial': {
    en: 'Generator polynomial',
    zh: '生成多项式',
    words: [
      ['Generator', '生成器、生成'],
      ['polynomial', '多项式'],
    ],
    plain: 'CRC 中收发双方约定的“除数”多项式 G(x)，用来“生成”校验位。',
  },
  'modulo-2-division': {
    en: 'Modulo 2 division',
    zh: '模 2 除法',
    words: [
      ['Modulo', '取模'],
      ['2', '2'],
      ['division', '除法'],
    ],
    plain: '按“模 2”规则做的除法：每一步减法都换成异或，不进位也不借位。',
  },
  remainder: {
    en: 'Remainder',
    zh: '余数',
    words: [['Remainder', '剩下的部分、余数']],
    plain: '除完后“剩下的”那部分；CRC 的校验位就是余数。',
  },
  'burst-error': {
    en: 'Burst error',
    zh: '突发错误',
    words: [
      ['Burst', '爆发、突发'],
      ['error', '错误'],
    ],
    plain: '噪声“一下子爆发”，连续一串位一起出错。',
  },
  utopia: {
    en: 'Utopia',
    zh: '乌托邦协议',
    words: [['Utopia', '乌托邦、理想国']],
    plain: '假设一切完美的“理想国”协议：信道无错、接收方无限快，只用来做起点。',
  },
  'stop-and-wait': {
    en: 'Stop and wait',
    zh: '停等协议',
    words: [
      ['Stop', '停下'],
      ['and', '然后'],
      ['wait', '等待'],
    ],
    plain: '发完一帧就“停下来等”确认，收到确认才发下一帧。',
  },
  'channel-with-noise': {
    en: 'Channel with noise',
    zh: '有噪声信道的停等协议',
    words: [
      ['Channel', '信道'],
      ['with', '带有'],
      ['noise', '噪声'],
    ],
    plain: '信道“带噪声”时的停等协议：帧和确认都可能丢，所以加序列号和定时器。',
  },
  ack: {
    abbr: 'ACK',
    en: 'Acknowledgement',
    zh: '确认',
    words: [['Acknowledgement', '承认、确认收到']],
    plain: '接收方回给发送方的“收到了”。',
  },
  'sequence-number': {
    en: 'Sequence number',
    zh: '序列号',
    words: [
      ['Sequence', '顺序、序列'],
      ['number', '号码'],
    ],
    plain: '给每一帧编的“顺序号”，接收方靠它认出重复帧和排好顺序。',
  },
  timer: {
    en: 'Timer',
    zh: '定时器',
    words: [['Timer', '计时器']],
    plain: '发出一帧后开始“计时”，超时还没收到确认就重发。',
  },
  timeout: {
    en: 'Timeout',
    zh: '超时',
    words: [
      ['Time', '时间'],
      ['out', '用完'],
    ],
    plain: '等待的“时间用完了”还没收到确认。',
  },
  retransmission: {
    en: 'Retransmission',
    zh: '重传',
    words: [
      ['Re', '再、重新'],
      ['transmission', '传输'],
    ],
    plain: '把同一帧“再传一次”。',
  },
  'one-bit-sliding-window': {
    en: 'One-bit sliding window',
    zh: '一位滑动窗口',
    words: [
      ['One', '一'],
      ['bit', '位'],
      ['sliding', '滑动的'],
      ['window', '窗口'],
    ],
    plain: '序列号只用“1 位”（0 和 1）、窗口大小为 1 的滑动窗口协议，双向传输并捎带确认。',
  },
  'go-back-n': {
    en: 'Go-Back-N',
    zh: '回退N',
    words: [
      ['Go', '走'],
      ['Back', '回去'],
      ['N', 'N（帧）'],
    ],
    plain: '出错后“往回走 N 步”：从出错的那帧起，后面已发的帧全部重发。',
  },
  'selective-repeat': {
    en: 'Selective Repeat',
    zh: '选择性重传',
    words: [
      ['Selective', '有选择的'],
      ['Repeat', '重复（重发）'],
    ],
    plain: '“挑着重发”：只重发出错或丢失的那几帧，其余正确到达的帧先缓存起来。',
  },
  'line-utilization-rate': {
    en: 'Line utilization rate',
    zh: '线路利用率',
    words: [
      ['Line', '线路'],
      ['utilization', '利用'],
      ['rate', '比率'],
    ],
    plain: '线路被“用来发数据”的时间占总时间的比例。',
  },
  'frame-transmission-time': {
    en: 'Frame transmission time',
    zh: '帧传输时间',
    words: [
      ['Frame', '帧'],
      ['transmission', '发送、传输'],
      ['time', '时间'],
    ],
    plain: '把一整帧的比特全部推上线路所用的时间，等于帧长 ÷ 数据速率（L/R）。',
  },
  simplex: {
    en: 'Simplex',
    zh: '单工',
    words: [['Simplex', '单一的（单向）']],
    plain: '只有一个方向能传，像广播电视。',
  },
  'half-duplex': {
    en: 'Half-Duplex',
    zh: '半双工',
    words: [
      ['Half', '一半'],
      ['Duplex', '双向'],
    ],
    plain: '“一半的双向”：两个方向都能传，但同一时刻只能一个方向，像对讲机。',
  },
  'full-duplex': {
    en: 'Full-Duplex',
    zh: '全双工',
    words: [
      ['Full', '完全的'],
      ['Duplex', '双向'],
    ],
    plain: '“完全的双向”：两个方向同时传，像打电话。',
  },
  piggybacking: {
    en: 'Piggybacking',
    zh: '捎带确认',
    words: [['Piggybacking', '骑在背上（捎带）']],
    plain: '让确认“骑在”反方向的数据帧背上一起走，不再单独发确认帧。',
  },
  'sliding-window': {
    en: 'Sliding window',
    zh: '滑动窗口',
    words: [
      ['Sliding', '滑动的'],
      ['window', '窗口'],
    ],
    plain: '一段允许发送（或接收）的序列号范围，像一扇“窗口”；收到确认后窗口向前“滑动”。',
  },
  'sending-window': {
    en: 'Sending window',
    zh: '发送窗口',
    words: [
      ['Sending', '发送的'],
      ['window', '窗口'],
    ],
    plain: '发送方这边的窗口：已发未确认和允许马上发的帧的序列号范围。',
  },
  'receiving-window': {
    en: 'Receiving window',
    zh: '接收窗口',
    words: [
      ['Receiving', '接收的'],
      ['window', '窗口'],
    ],
    plain: '接收方这边的窗口：愿意接收的帧的序列号范围，窗口外的帧直接丢弃。',
  },
  'window-size': {
    en: 'Window size',
    zh: '窗口大小',
    words: [
      ['Window', '窗口'],
      ['size', '大小'],
    ],
    plain: '窗口里能放几个序列号，也就是最多能有几帧“在路上”。',
  },
  nak: {
    abbr: 'NAK',
    en: 'Negative Acknowledgement',
    zh: '否定确认',
    words: [
      ['Negative', '否定的'],
      ['Acknowledgement', '确认'],
    ],
    plain: '“否定的确认”：接收方告诉发送方“这一帧没收好，请马上重发”。',
  },
  arq: {
    abbr: 'ARQ',
    en: 'Automatic Repeat reQuest',
    zh: '自动重传请求',
    words: [
      ['Automatic', '自动的'],
      ['Repeat', '重复（重发）'],
      ['reQuest', '请求'],
    ],
    plain: '出错或丢失时“自动请求重发”的一类机制，靠确认和超时实现可靠传输。',
  },
  par: {
    abbr: 'PAR',
    en: 'Positive Acknowledgement with Retransmission',
    zh: '肯定确认重传',
    words: [
      ['Positive', '肯定的'],
      ['Acknowledgement', '确认'],
      ['with', '带有'],
      ['Retransmission', '重传'],
    ],
    plain: '只对收好的帧发“肯定的确认”，收不到确认就超时重传。',
  },
};

export default terms;
