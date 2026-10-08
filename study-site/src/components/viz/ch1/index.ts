import type { VizRegistry } from '../kit';
import Topologies from './Topologies';
import OsiTcpip from './OsiTcpip';
import ServiceProtocol from './ServiceProtocol';
import LayerJourney from './LayerJourney';

const registry: VizRegistry = {
  topologies: Topologies,
  'osi-tcpip': OsiTcpip,
  'service-protocol': ServiceProtocol,
  'layer-journey': LayerJourney,
};

export default registry;
