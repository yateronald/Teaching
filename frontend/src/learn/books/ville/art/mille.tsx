// Mille, the pigeon, with all his colours. 300 x 250, standing at 160 230.
import { f } from './clothes';

export const Mille = () => <>
  <path d="M136 232L128 184M128 232l-16 4M128 232l-2 6M128 232l14 5M180 232L178 184M178 232l-16 4M178 232l-2 6M178 232l16 5" className="o" style={{ strokeWidth: 9 }} /><path d="M136 232L128 184M128 232l-16 4M128 232l-2 6M128 232l14 5M180 232L178 184M178 232l-16 4M178 232l-2 6M178 232l16 5" className="o rd" style={{ strokeWidth: 5.6, stroke: '#f0644b' }} />
  <path d="M0 180L72 130C102 92 144 84 166 58C174 20 198 -2 226 0C254 2 268 22 266 44L296 58L264 68C264 124 236 188 158 192C118 194 90 180 68 176L6 198Z" className="f" fill="#a9b8cf" />
  {f('M166 58C172 32 184 14 200 6C222 24 244 52 264 68C264 92 258 114 248 132C212 128 176 100 166 58Z', '#4fa58a')}{f('M184 92C204 120 228 132 248 132C256 116 263 94 264 70C246 62 222 70 184 92Z', '#8d6fc4')}
  {f('M32 172C68 118 128 104 186 120C182 162 134 184 86 172Z', '#d5deea')}<path d="M90 168Q118 154 138 120M122 172Q150 156 164 122" className="o" style={{ strokeWidth: 9 }} /><path d="M90 168Q118 154 138 120M122 172Q150 156 164 122" className="o rd" style={{ strokeWidth: 6, stroke: '#4b5a7c' }} />
  {f('M266 44L296 58L264 68Q260 56 266 44Z', '#f0b54a')}{f('M256 42Q262 32 270 42Q268 50 258 50Z', '#ffffff')}<circle cx="236" cy="28" r="9" className="f" fill="#f7913d" /><circle cx="236" cy="28" r="4.4" className="k" />
</>;
