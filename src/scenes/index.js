// Scene registry, in film order. `entries` are the film ids (content.js) each 3D scene covers.
import { DracoScene } from './draco.js';
import { DaciaScene } from './dacia.js';
import { CoinScene } from './coin.js';
import { Map1Scene } from './map1.js';
import { BridgeScene } from './bridge.js';
import { War2Scene } from './war2.js';
import { ColumnScene } from './column.js';
import { Map2Scene } from './map2.js';

export const SCENES = [
  { id: 'draco', Scene: DracoScene, entries: ['hero', 'draco'] },
  { id: 'dacia', Scene: DaciaScene, entries: ['dacia'] },
  { id: 'causes', Scene: CoinScene, entries: ['causes'] },
  { id: 'war1', Scene: Map1Scene, entries: ['war1'] },
  { id: 'bridge', Scene: BridgeScene, entries: ['bridge'] },
  { id: 'war2', Scene: War2Scene, entries: ['war2'] },
  { id: 'column', Scene: ColumnScene, entries: ['column'] },
  { id: 'after', Scene: Map2Scene, entries: ['after'] },
];
