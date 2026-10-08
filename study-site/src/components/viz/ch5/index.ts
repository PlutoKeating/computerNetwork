import type { VizRegistry } from '../kit';
import RouterPath from './RouterPath';
import Dijkstra from './Dijkstra';
import Flooding from './Flooding';
import CountToInfinity from './CountToInfinity';
import IpHeader from './IpHeader';
import SubnetCalc from './SubnetCalc';
import NatPat from './NatPat';
import Ipv6Compress from './Ipv6Compress';
import Tunnel from './Tunnel';

const registry: VizRegistry = {
  'router-path': RouterPath,
  dijkstra: Dijkstra,
  flooding: Flooding,
  'count-to-infinity': CountToInfinity,
  'ip-header': IpHeader,
  'subnet-calc': SubnetCalc,
  'nat-pat': NatPat,
  'ipv6-compress': Ipv6Compress,
  tunnel: Tunnel,
};

export default registry;
