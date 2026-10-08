import type { VizRegistry } from '../kit';
import { Aloha, CsmaCd } from './Access';
import { EthFrame, MacAddr, Manchester, MinFrame } from './Ethernet';
import { BackwardLearning } from './Switch';

const registry: VizRegistry = {
  aloha: Aloha,
  csmacd: CsmaCd,
  ethframe: EthFrame,
  manchester: Manchester,
  macaddr: MacAddr,
  minframe: MinFrame,
  backwardlearning: BackwardLearning,
};

export default registry;
