// The cover of « Poser un lapin »: the rabbit has come after all, and it is waiting too. The
// cloth is the first ink, the line is the second; each finished chapter prints one thing in colour.
import { memo } from 'react';
import './cover.css';

const K = '#16203a', W = '#fff', Y = '#ffc42e';
export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  // Not won: the thing is only a line on the cloth.
  const f = (i: number, ink: string) => (won[i] ? ink : 'none');
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke={K} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0H305.5V332H0Z" fill="var(--cloth)" stroke="none" /><path d="M0 332H305.5V431H0Z" fill={f(4, '#ffd8cd')} stroke="none" /><path d="M0 332H305.5" />
      <g stroke="none" fill="#fff" className="mt-poster"><text x="20" y="66" fontSize="61" letterSpacing="-3">Poser</text><text x="20" y="117" fontSize="61" letterSpacing="-3">un lapin</text><text x="22" y="141" fontSize="14.5" letterSpacing="-.3">et 99 autres</text><text x="22" y="158" fontSize="14.5" letterSpacing="-.3">expressions françaises</text></g>
      {/* The lamp and the window */}
      <path d="M252 0V34" /><path d="M243 34H261L279 62H225Z" fill={f(3, Y)} /><path d="M242 62Q252 74 262 62Z" fill={f(3, W)} />
      {/* The empty chair, and who should be on it */}
      <path d="M48 288Q38 254 44 222M52 292L45 372M92 292L98 372" stroke={K} strokeWidth="8" /><path d="M48 288Q38 254 44 222M52 292L45 372M92 292L98 372" stroke={won[1] ? Y : 'var(--cloth)'} strokeWidth="2" /><path d="M45 284H93Q98 284 97 293H45Z" fill={won[1] ? Y : 'var(--cloth)'} />
      {/* The table */}
      <path d="M148 262V366M148 364L122 374M148 364L174 374" strokeWidth="7" /><path d="M98 258Q93 284 101 296Q111 289 121 298Q134 290 148 299Q162 290 175 298Q185 289 195 296Q203 284 198 258Z" fill={f(6, W)} /><path d="M98 258A50 7 0 0 1 198 258A50 7 0 0 1 98 258Z" fill={won[6] ? W : 'var(--cloth)'} />
      {/* Two glasses, a candle, the bill */}
      <path d="M119 256H131M125 255V244M116 222Q112 244 125 244Q138 244 134 222Z" fill={f(7, W)} /><path d="M171 256H183M177 255V244M168 222Q164 244 177 244Q190 244 186 222Z" fill={f(7, W)} />{won[7] && <path d="M115 231Q114 242 125 242Q136 242 135 231ZM167 231Q166 242 177 242Q188 242 187 231Z" fill="#1d7a46" stroke="none" />}
      <path d="M140 255Q148 249 156 255Z" fill={K} /><path d="M144.5 252V224H151.5V252Z" fill={f(8, W)} /><path d="M148 219Q141 211 148 199Q155 211 148 219Z" fill={f(2, Y)} />
      {/* The rabbit, one leg over the other */}
      <path d="M272 290Q282 254 276 220M224 294L218 372M266 294L272 372" strokeWidth="8" /><path d="M272 290Q282 254 276 220M224 294L218 372M266 294L272 372" stroke={won[1] ? Y : 'var(--cloth)'} strokeWidth="2" /><path d="M219 286H270V295H219Q216 290 219 286Z" fill={won[1] ? Y : 'var(--cloth)'} />
      <g fill={W}>
        <path d="M232 180Q210 140 220 116Q230 106 238 126Q243 146 246 174Z" /><path d="M252 173Q252 136 266 122Q280 112 292 128Q300 146 290 156Q286 160 282 152Q278 140 271 146Q266 154 265 178Z" />
        <circle cx="277" cy="268" r="9" /><path d="M236 218Q222 246 226 276Q229 287 240 287H262Q273 285 272 266Q270 240 260 218Z" />
        <path d="M240 287L214 285Q200 284 198 296L194 338Q184 340 180 346Q180 350 186 350H204Q208 350 208 344L213 303L246 304Q264 304 266 288Z" />
        <path d="M262 286Q236 296 214 297L190 322Q180 318 173 322Q170 326 175 330L190 338Q195 340 199 336L224 312Q256 312 270 294Z" />
        <path d="M224 196Q223 175 246 174Q270 175 270 197Q271 219 247 220Q222 219 224 196Z" />
      </g>
      {won[9] && <path d="M227 166Q214 138 222 124Q228 120 232 132Q236 150 238 168Z" fill="#ff9a86" stroke="none" />}
      <path d="M260 162Q265 148 276 150" strokeWidth="2.6" /><path d="M230 191H240.5M247 191H257.5" strokeWidth="3.4" /><ellipse cx="235" cy="195.5" rx="3" ry="3.8" fill={K} stroke="none" /><ellipse cx="252" cy="195.5" rx="3" ry="3.8" fill={K} stroke="none" /><path d="M246 184Q252 178 259 182" strokeWidth="2.8" /><path d="M239 202H247L243 207Z" fill={won[0] ? '#d0321a' : K} stroke="none" /><path d="M243 207V210M235 210Q243 216 251 208" strokeWidth="2.6" /><path d="M229 205L212 202M229 209L213 212M259 205L276 201M259 209L275 212" strokeWidth="1.9" />
      <path d="M245 226L229 217V235ZM245 226L261 217V235Z" fill={won[0] ? Y : 'var(--cloth)'} strokeWidth="3" /><circle cx="245" cy="226" r="3" fill={K} stroke="none" />
      <path d="M256 240Q276 252 268 268Q258 278 236 270" stroke={K} strokeWidth="13" /><path d="M256 240Q276 252 268 268Q258 278 236 270" stroke={W} strokeWidth="7" />
      {/* What time is it? */}
      <circle cx="112" cy="196" r="17" fill={f(5, W)} /><path d="M112 196V185M112 196L121 200" strokeWidth="3.6" />
      {/* The hundred */}
      <circle cx="262" cy="398" r="21" fill={won[10] ? Y : 'none'} /><text x="262" y="404.5" fontSize="18.5" letterSpacing="-.8" textAnchor="middle" className="mt-poster" fill={won[4] || won[10] ? K : W} stroke="none">100</text>
      <text x="20" y="408" fontSize="10.5" className="mt-cover-line" fill={won[4] ? K : W} stroke="none">Learn French with Natives</text>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke={K} strokeWidth="2.6" strokeLinejoin="round">
      <path d="M0 0H46V431H0Z" fill="var(--cloth)" stroke="none" /><path d="M0 332H46" strokeWidth="3.4" />
      <text transform="translate(15.5 24) rotate(90)" className="mt-poster" fontSize="25" letterSpacing="-1" fill="#fff" stroke="none">Poser un lapin</text>
      <g transform="translate(23 396) scale(.9)" fill={W}><path d="M-8 -14Q-20 -40 -13 -49Q-6 -52 -3 -40Q0 -28 0 -15Z" /><path d="M3 -15Q3 -36 10 -43Q19 -48 24 -38Q26 -28 20 -26Q15 -32 12 -28Q10 -22 10 -12Z" /><path d="M-14 0Q-15 -15 1 -15Q17 -15 16 0Q17 14 1 14Q-15 14 -14 0Z" /><path d="M-9 -3H-2M4 -3H11M-3 6Q2 9 7 5" strokeLinecap="round" /></g>
    </svg>
  );
});
