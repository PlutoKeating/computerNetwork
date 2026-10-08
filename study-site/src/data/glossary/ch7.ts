import type { Glossary } from './types.ts';

const terms: Glossary = {
  dns: {
    abbr: 'DNS',
    en: 'Domain Name System',
    zh: '域名系统',
    words: [
      ['Domain', '域'],
      ['Name', '名字'],
      ['System', '系统'],
    ],
    plain: '管理“域名”的系统：把 www.scut.edu.cn 这样的名字翻译成 IP 地址。',
  },
  'domain-name': {
    en: 'Domain Name',
    zh: '域名',
    words: [
      ['Domain', '域、领地'],
      ['Name', '名字'],
    ],
    plain: '给主机起的、人容易记住的名字，用点分成几级，如 www.scut.edu.cn。',
  },
  'hierarchical-distributed-naming-system': {
    en: 'Hierarchical Distributed Naming System',
    zh: '层次分布式命名系统',
    words: [
      ['Hierarchical', '分层的、层次的'],
      ['Distributed', '分布式的'],
      ['Naming', '命名'],
      ['System', '系统'],
    ],
    plain: '名字按树状“分层”管理，记录“分散”存放在全世界很多服务器上，没有一台存全部。',
  },
  'root-domain': {
    en: 'Root Domain',
    zh: '根域',
    words: [
      ['Root', '根'],
      ['Domain', '域'],
    ],
    plain: '域名树的“树根”，写作一个点 “.”，在完整域名的最右边。',
  },
  tld: {
    abbr: 'TLD',
    en: 'Top-Level Domain',
    zh: '顶级域',
    words: [
      ['Top', '最高的'],
      ['Level', '级别'],
      ['Domain', '域'],
    ],
    plain: '根下面的“最高一级”域，如 .com、.edu、.cn。',
  },
  'second-level-domain': {
    en: 'Second-Level Domain',
    zh: '二级域',
    words: [
      ['Second', '第二'],
      ['Level', '级别'],
      ['Domain', '域'],
    ],
    plain: '顶级域下面的“第二级”，通常是机构申请到的名字，如 google.com。',
  },
  subdomain: {
    en: 'Subdomain',
    zh: '子域',
    words: [
      ['Sub', '下级的、子'],
      ['domain', '域'],
    ],
    plain: '在某个域“下面”再划出的域，如 mail.google.com。',
  },
  'local-dns-resolver': {
    en: 'Local DNS Resolver',
    zh: '本地DNS解析器',
    words: [
      ['Local', '本地的'],
      ['DNS', '域名系统'],
      ['Resolver', '解析器、解答者'],
    ],
    plain: '离你最近、替你“解答”域名查询的 DNS 服务器，一般由学校或运营商提供，并缓存结果。',
  },
  'root-server': {
    en: 'Root Server',
    zh: '根服务器',
    words: [
      ['Root', '根'],
      ['Server', '服务器'],
    ],
    plain: '负责根域的服务器，知道所有顶级域服务器在哪里。',
  },
  'tld-server': {
    en: 'TLD Server',
    zh: 'TLD服务器',
    words: [
      ['TLD', '顶级域'],
      ['Server', '服务器'],
    ],
    plain: '负责某个顶级域（如 .cn）的服务器，知道它下面各域的权威服务器在哪里。',
  },
  'authoritative-server': {
    en: 'Authoritative Server',
    zh: '权威服务器',
    words: [
      ['Authoritative', '权威的、说了算的'],
      ['Server', '服务器'],
    ],
    plain: '对某个域“说了算”的服务器，保存这个域的真实记录，给出最终答案。',
  },
  'recursive-query': {
    en: 'Recursive Query',
    zh: '递归查询',
    words: [
      ['Recursive', '递归的'],
      ['Query', '查询'],
    ],
    plain: '“你替我查到底”：被问的服务器负责一路查到最终结果再返回。',
  },
  'iterative-query': {
    en: 'Iterative Query',
    zh: '迭代查询',
    words: [
      ['Iterative', '迭代的、反复的'],
      ['Query', '查询'],
    ],
    plain: '“我只告诉你下一步问谁”：查询方自己一步一步反复去问。',
  },
  cache: {
    en: 'Cache',
    zh: '缓存',
    words: [['Cache', '贮藏处、缓存']],
    plain: '把查过的结果先“存”起来，下次同样的查询直接回答。',
  },
  'zone-transfer': {
    en: 'Zone Transfer',
    zh: '区域传输',
    words: [
      ['Zone', '区域（一个服务器管理的那部分域名）'],
      ['Transfer', '传输、转移'],
    ],
    plain: '把一个区的全部记录从主服务器整批“转移”到从服务器，数据量大，用 TCP 53。',
  },
  'resource-record': {
    en: 'Resource Record',
    zh: '资源记录',
    words: [
      ['Resource', '资源'],
      ['Record', '记录'],
    ],
    plain: 'DNS 数据库里的每一条“记录”，格式为 域名、TTL、类型、值。',
  },
  'dns-a': {
    abbr: 'A',
    en: 'Address Record',
    zh: 'A 记录',
    words: [
      ['Address', '地址'],
      ['Record', '记录'],
    ],
    plain: 'A 就是 Address：域名对应的 IPv4 地址。',
  },
  'dns-aaaa': {
    abbr: 'AAAA',
    en: 'IPv6 Address Record',
    zh: 'AAAA 记录',
    words: [
      ['IPv6', 'IPv6'],
      ['Address', '地址'],
      ['Record', '记录'],
    ],
    plain: '四个 A：IPv6 地址长 128 位，是 IPv4 的 4 倍，所以把 A 写四遍。',
  },
  'dns-cname': {
    abbr: 'CNAME',
    en: 'Canonical Name',
    zh: '规范名称',
    words: [
      ['Canonical', '规范的、正式的'],
      ['Name', '名字'],
    ],
    plain: '“正式名字”：别名指向它的正式域名，例如 www → web1。',
  },
  'dns-mx': {
    abbr: 'MX',
    en: 'Mail Exchange',
    zh: '邮件交换',
    words: [
      ['Mail', '邮件'],
      ['Exchange', '交换'],
    ],
    plain: '“收发邮件的地方”：给出某个域的邮件服务器。',
  },
  'dns-ns': {
    abbr: 'NS',
    en: 'Name Server',
    zh: '名称服务器',
    words: [
      ['Name', '名字'],
      ['Server', '服务器'],
    ],
    plain: '“管名字的服务器”：给出某个域的权威服务器。',
  },
  'dns-ptr': {
    abbr: 'PTR',
    en: 'Pointer',
    zh: '指针',
    words: [['Pointer', '指针']],
    plain: '“反向指回去”：由 IP 地址指向域名，用于反向解析。',
  },
  'dns-soa': {
    abbr: 'SOA',
    en: 'Start of Authority',
    zh: '权威起始',
    words: [
      ['Start', '起点'],
      ['of', '的'],
      ['Authority', '权威、管辖'],
    ],
    plain: '“管辖范围从这里开始”：记录一个区的主服务器、管理员、序列号、刷新时间等，每个区一条。',
  },
  'dns-txt': {
    abbr: 'TXT',
    en: 'Text',
    zh: '文本',
    words: [['Text', '文本']],
    plain: '存任意说明“文本”的记录，常用于域名验证、反垃圾邮件。',
  },
  'reverse-dns': {
    en: 'Reverse DNS',
    zh: '反向解析',
    words: [
      ['Reverse', '反向的'],
      ['DNS', '域名系统'],
    ],
    plain: '把方向倒过来：由 IP 地址查域名，查的是 PTR 记录。',
  },
  pop3: {
    abbr: 'POP3',
    en: 'Post Office Protocol version 3',
    zh: '邮局协议第 3 版',
    words: [
      ['Post', '邮政'],
      ['Office', '局'],
      ['Protocol', '协议'],
      ['version', '版本'],
      ['3', '3'],
    ],
    plain: '像去“邮局”取信：把邮件从服务器下载到本地。',
  },
  imap: {
    abbr: 'IMAP',
    en: 'Internet Message Access Protocol',
    zh: '互联网消息访问协议',
    words: [
      ['Internet', '互联网'],
      ['Message', '消息、邮件'],
      ['Access', '访问'],
      ['Protocol', '协议'],
    ],
    plain: '在服务器上直接“访问”邮件，邮件保留在服务器上，多台设备同步。',
  },
};

export default terms;
