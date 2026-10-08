import type { VizRegistry } from '../kit';
import { DnsTree, DnsResolve } from './Dns';

const registry: VizRegistry = {
  'dns-tree': DnsTree,
  'dns-resolve': DnsResolve,
};

export default registry;
