import GlassPanel from '../molecules/GlassPanel';
import { Shape } from '../atoms/Relic';

const amphora: Shape = [
  [22, 15], [26, 16], [30, 11], [40, 9], [52, 9], [60, 13], [68, 22], [78, 30], [90, 34],
  [102, 34], [114, 31], [126, 26], [138, 20], [150, 14], [160, 9], [166, 8], [172, 14], [177, 15],
];

const column: Shape = [
  [20, 30], [27, 30], [29, 25], [36, 21], [42, 17], [60, 17.5], [80, 18], [100, 18.5],
  [120, 19], [140, 19.5], [156, 20], [160, 24], [166, 25], [168, 30], [177, 30],
];

const chalice: Shape = [
  [40, 32], [52, 32], [64, 31], [76, 28], [86, 22], [94, 13], [100, 6], [110, 4], [118, 8],
  [124, 8], [132, 4], [146, 4], [156, 7], [164, 15], [170, 25], [177, 27],
];

const vase: Shape = [
  [34, 20], [39, 16], [48, 12], [58, 13], [68, 19], [80, 27], [92, 32], [104, 34],
  [116, 33], [128, 29], [140, 24], [152, 19], [164, 16], [172, 18], [177, 19],
];

const globe: Shape = [
  [52, 3], [56, 14], [62, 22], [70, 28], [80, 32], [90, 33], [100, 32], [110, 28], [118, 22],
  [124, 14], [128, 5], [144, 4], [156, 5], [164, 12], [170, 22], [177, 24],
];

const panels = [
  { shape: column, side: -1, depth: 0 },
  { shape: vase, side: 1, depth: 0 },
  { shape: globe, side: -1, depth: 1.2 },
  { shape: chalice, side: 1, depth: 1.2 },
  { shape: chalice, side: -1, depth: 2.4 },
  { shape: column, side: 1, depth: 2.4 },
  { shape: amphora, side: 0, depth: 2.8 },
];

const Presentation = () => (
  <div className="hall" aria-hidden="true">
    <div className="hall-view">
      <div className="hall-panels">
        {panels.map((panel, index) => (
          <GlassPanel key={index} order={index} {...panel} />
        ))}
      </div>
    </div>
  </div>
);

export default Presentation;
