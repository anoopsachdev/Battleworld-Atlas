// The Thor on guard: one drawing for the button and his box. An original Thor from the Corps, not one from the films or comics.
const thorArt=()=>`<g stroke="#1b1420" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
<g class="hm"><path d="M103 122V74" stroke-width="11"/><path d="M103 122V74" stroke="#a5683a" stroke-width="4.5"/><path d="M84 47l5-5h29l5 5v22l-5 5H89l-5-5z" fill="#aab6c4"/><path d="M84 47l5-5h29l5 5z" fill="#dfe7ee"/><path d="M93 53v15M114 53v15" stroke="#7b8899" stroke-width="3"/><path d="M94 101q9-6 18 0v11q-9 5-18 0z" fill="#8a4a2f"/><path d="M95 106h16" stroke-width="2.2"/></g>
<path d="M33 58Q24 80 29 101L46 104 74 104 91 101Q96 80 87 58z" fill="#b8431f"/>
<path d="M4 126Q5 101 35 95L60 104 85 95Q115 101 116 126z" fill="#33415e"/><path d="M46 100l14 12 14-12M60 112v14" fill="none" stroke="#5b6d92" stroke-width="3"/>
<path d="M3 126Q3 99 31 92l9 5Q24 106 23 126zM117 126Q117 99 89 92l-9 5q16 9 17 29z" fill="#d92f2a"/>
<circle cx="35" cy="108" r="7.5" fill="#dfe7ee"/><circle cx="85" cy="108" r="7.5" fill="#dfe7ee"/>
<path d="M39 44h42v28Q78 88 60 90 42 88 39 72z" fill="#f6cfae"/>
<path d="M66 44h15v28q-2 13-15 17z" fill="#1b1420" opacity=".12" stroke="none"/>
<path d="M37 61q5 9 13 8 6-1 10 2 4-3 10-2 8 1 13-8 5 17-2 30-6 9-15 12l-6 5-6-5q-9-3-15-12-7-13-2-30z" fill="#dc5a28"/>
<path d="M66 71q4-3 10-2 5 0 7-8 5 17-2 30-6 9-15 12z" fill="#1b1420" opacity=".13" stroke="none"/>
<path d="M52 79q8 6 16 0-1 8-8 8t-8-8z" fill="#7a1f18" stroke-width="2.6"/><path d="M54.500 80.300q5.500 2.600 11 0l-1 2.500h-9z" fill="#fff" stroke="none"/>
<path d="M60 70q-10-5-18 6 10 6 18 0 8 6 18 0-8-11-18-6z" fill="#f07a3c" stroke-width="2.8"/>
<path d="M54 101h12v6H54z" fill="#ffd23f" stroke-width="2.6"/>
<path d="M57.500 62l-2 6q4.500 3 9 0l-2-6" fill="#eebb93" stroke-width="2.400"/><g class="ey"><path d="M45.500 57.500h10.500q0 6.500-5 6.500t-5.500-6.500zM64 57.500h10.500q-.5 6.500-5.500 6.500t-5-6.500z" fill="#fff" stroke-width="2.200"/><circle cx="52" cy="60" r="2.300" fill="#1b1420" stroke="none"/><circle cx="68" cy="60" r="2.300" fill="#1b1420" stroke="none"/></g>
<g class="wl"><path d="M37 47Q14 45 6 5 19 10 28 19 35 27 40 36z" fill="#fff"/><path d="M13 22q11 5 20 14M21 36q8 1 14 5" fill="none" stroke="#9fb4c9" stroke-width="3"/></g>
<g class="wr"><path d="M83 47q23-2 31-42-13 5-22 14-7 8-12 17z" fill="#fff"/><path d="M107 22q-11 5-20 14M99 36q-8 1-14 5" fill="none" stroke="#9fb4c9" stroke-width="3"/></g>
<path d="M34 55Q31 17 60 13q29 4 26 42v13l-7 6-3-20-10-3-6 11-6-11-10 3-3 20-7-6z" fill="#c3cfdb"/>
<path d="M64 14q25 6 22 41v13l-7 6-3-20-10-3z" fill="#1b1420" opacity=".13" stroke="none"/>
<path d="M56 13.500h8L63 49l-3 7-3-7z" fill="#ffd23f" stroke-width="2.800"/><path d="M42 33q3-9 9-12" fill="none" stroke="#fff" stroke-width="4"/>
<path class="zap" d="M112 20l-13 15h8l-6 13 17-18h-9l9-10z" fill="#ffd23f" stroke-width="3"/></g>`;
document.querySelector('#thor svg').innerHTML=`<circle cx="60" cy="66" r="54" fill="#1b1420"/><circle cx="60" cy="66" r="50" fill="#ffd23f"/><circle cx="60" cy="66" r="43" fill="#23689c" stroke="#1b1420" stroke-width="4"/><clipPath id="disc"><path d="M-30-40h180V66h-45a45 45 0 0 1-90 0h-45z"/></clipPath><g clip-path="url(#disc)"><g class="up"><g transform="translate(-5.500 -1) scale(1.090)">${thorArt()}</g></g></g>`;
document.querySelector('#tip svg').innerHTML=thorArt();
