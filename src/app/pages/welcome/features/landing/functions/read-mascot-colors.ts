import { MASCOT_SCENE_COLOR_TOKENS } from '../data/mascot-scene.data';
import { MascotSceneColors } from '../types/mascot-scene.interface';

export function readMascotColors(host: HTMLElement): MascotSceneColors {
  const document = host.ownerDocument;
  const view = document.defaultView;
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.display = 'none';
  host.appendChild(probe);
  const entries = Object.entries(MASCOT_SCENE_COLOR_TOKENS).map(([key, token]) => {
    probe.style.color = `var(${token})`;
    return [key, view?.getComputedStyle(probe).color ?? ''] as const;
  });
  host.removeChild(probe);
  return Object.fromEntries(entries) as unknown as MascotSceneColors;
}
