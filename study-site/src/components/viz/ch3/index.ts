import type { VizRegistry } from '../kit';
import { CharCount, Stuffing } from './Framing';
import { Crc, Hamming } from './ErrorCodes';
import { SlidingWindow, StopWait, Utilization, WindowLimit } from './Protocols';

const registry: VizRegistry = {
  charcount: CharCount,
  stuffing: Stuffing,
  hamming: Hamming,
  crc: Crc,
  stopwait: StopWait,
  slidingwindow: SlidingWindow,
  windowlimit: WindowLimit,
  utilization: Utilization,
};

export default registry;
