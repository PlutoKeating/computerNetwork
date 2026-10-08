import type { VizRegistry } from '../kit';
import { TcpHeader, UdpHeader, PseudoHeader } from './Headers';
import { UdpChecksum } from './Checksum';
import { CongestionChart } from './Congestion';
import { Handshake, Teardown, FlowWindow } from './Flows';

const registry: VizRegistry = {
  'tcp-header': TcpHeader,
  'udp-header': UdpHeader,
  'pseudo-header': PseudoHeader,
  'udp-checksum': UdpChecksum,
  congestion: CongestionChart,
  handshake: Handshake,
  teardown: Teardown,
  'flow-window': FlowWindow,
};

export default registry;
