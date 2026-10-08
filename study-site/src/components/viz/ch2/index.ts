import type { VizRegistry } from '../kit';
import Fourier from './Fourier';
import CapacityCalc from './CapacityCalc';
import Media from './Media';
import Modulation from './Modulation';
import Constellation from './Constellation';
import Multiplex from './Multiplex';
import Switching from './Switching';
import Cells from './Cells';
import Cdma from './Cdma';

const registry: VizRegistry = {
  fourier: Fourier,
  'capacity-calc': CapacityCalc,
  media: Media,
  modulation: Modulation,
  constellation: Constellation,
  multiplex: Multiplex,
  switching: Switching,
  cells: Cells,
  cdma: Cdma,
};

export default registry;
