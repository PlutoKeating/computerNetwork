import type { VizRegistry } from '../kit';
import { Handshake } from '../ch6/Flows';
import { OldSyn, SeqAck, ArpIcmp } from './Lab';
import { HandshakeFail, FtpSession } from './LabFlows';
import Topology from './Topology';

const registry: VizRegistry = {
  handshake: Handshake,
  'old-syn': OldSyn,
  'seq-ack': SeqAck,
  'arp-icmp': ArpIcmp,
  'handshake-fail': HandshakeFail,
  'lab-topology': Topology,
  'ftp-session': FtpSession,
};

export default registry;
