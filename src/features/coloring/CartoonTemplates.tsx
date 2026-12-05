import type { ColoringTemplateId } from "@/types/content";

interface CartoonTemplatesProps {
  templateId: Extract<
    ColoringTemplateId,
    | "cartoon-superhero-kid"
    | "cartoon-jungle-safari"
    | "cartoon-robot-workshop"
    | "cartoon-unicorn-meadow"
    | "cartoon-pirate-ship"
    | "cartoon-train-express"
  >;
  getFill: (partId: string) => string;
  onSelectPart: (partId: string) => void;
}

export function CartoonTemplates({
  templateId,
  getFill,
  onSelectPart,
}: CartoonTemplatesProps) {
  const p = (id: string) => ({
    fill: getFill(id),
    stroke: "#1E293B",
    strokeWidth: 4,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
    onClick: () => onSelectPart(id),
    className: "cursor-pointer transition-opacity hover:opacity-90",
  });

  if (templateId === "cartoon-superhero-kid") {
    return (
      <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
        {/* Sky & Sun */}
        <rect x="12" y="12" width="776" height="556" rx="28" {...p("sky")} />
        <circle cx="105" cy="95" r="46" {...p("sun")} />
        {/* Clouds */}
        <path d="M180 120C180 98 205 84 226 92C236 70 268 68 282 88C304 86 322 104 318 124C318 136 306 144 292 144H196C186 144 180 134 180 120Z" {...p("cloud1")} />
        <path d="M555 105C555 83 580 70 600 78C612 56 644 54 658 74C680 72 698 90 694 110C694 122 682 130 668 130H572C561 130 555 120 555 105Z" {...p("cloud2")} />

        {/* City Skyline */}
        <rect x="30" y="295" width="145" height="273" rx="8" {...p("bldg1")} />
        <rect x="180" y="245" width="135" height="323" rx="8" {...p("bldg2")} />
        <rect x="500" y="260" width="135" height="308" rx="8" {...p("bldg3")} />
        <rect x="640" y="315" width="135" height="253" rx="8" {...p("bldg4")} />
        {/* Building Windows */}
        <rect x="52" y="325" width="38" height="44" rx="6" {...p("win1")} />
        <rect x="110" y="325" width="38" height="44" rx="6" {...p("win2")} />
        <rect x="52" y="395" width="38" height="44" rx="6" {...p("win3")} />
        <rect x="110" y="395" width="38" height="44" rx="6" {...p("win4")} />
        <rect x="205" y="275" width="36" height="42" rx="6" {...p("win5")} />
        <rect x="255" y="275" width="36" height="42" rx="6" {...p("win6")} />
        <rect x="525" y="290" width="36" height="42" rx="6" {...p("win7")} />
        <rect x="575" y="290" width="36" height="42" rx="6" {...p("win8")} />
        <rect x="665" y="345" width="38" height="44" rx="6" {...p("win9")} />
        <rect x="718" y="345" width="38" height="44" rx="6" {...p("win10")} />

        {/* Comic Action Burst */}
        <path d="M510 155L545 178L586 150L578 192L622 204L582 228L604 268L560 252L535 288L528 244L486 248L516 216L488 182Z" {...p("burst")} />

        {/* Superhero Flowing Cape */}
        <path d="M350 250C265 255 190 315 168 410C225 400 282 418 338 395C362 352 380 305 385 262Z" {...p("cape")} />

        {/* Legs & Boots */}
        <path d="M368 380L332 468L364 478L398 392Z" {...p("legL")} />
        <path d="M418 380L454 468L486 456L448 372Z" {...p("legR")} />
        <path d="M326 466L368 476L360 515C340 520 312 512 315 490Z" {...p("bootL")} />
        <path d="M452 466L490 454L508 492C496 510 468 512 458 492Z" {...p("bootR")} />

        {/* Torso & Belt */}
        <path d="M362 248H448L442 365H366Z" {...p("suit")} />
        <rect x="364" y="348" width="80" height="22" rx="6" {...p("belt")} />
        <rect x="392" y="344" width="24" height="30" rx="6" {...p("buckle")} />
        {/* Chest Star */}
        <path d="M405 272L412 290L431 291L416 303L421 321L405 310L389 321L394 303L379 291L398 290Z" {...p("chestStar")} />

        {/* Arms & Gloves */}
        <path d="M365 254L295 292L312 318L372 286Z" {...p("armL")} />
        <circle cx="294" cy="306" r="20" {...p("gloveL")} />
        <path d="M445 252L508 168L482 150L428 232Z" {...p("armR")} />
        <circle cx="498" cy="154" r="22" {...p("gloveR")} />

        {/* Head, Hair & Mask */}
        <circle cx="406" cy="186" r="64" {...p("face")} />
        <path d="M342 178C340 125 385 100 428 112C462 120 475 152 468 182C450 158 424 148 398 152C374 156 355 166 342 178Z" {...p("hair")} />
        <path d="M346 176C368 164 444 164 466 176C466 196 450 206 432 204C418 202 414 192 406 192C398 192 394 202 380 204C362 206 346 196 346 176Z" {...p("mask")} />
        <circle cx="384" cy="185" r="7" fill="#1E293B" />
        <circle cx="428" cy="185" r="7" fill="#1E293B" />
        <path d="M390 218C400 228 414 228 424 218" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (templateId === "cartoon-jungle-safari") {
    return (
      <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
        <rect x="12" y="12" width="776" height="556" rx="28" {...p("sky")} />
        <circle cx="695" cy="96" r="48" {...p("sun")} />
        {/* Rolling Jungle Hills */}
        <path d="M12 395C160 315 310 340 430 390C540 330 680 325 788 380V568H12Z" {...p("hills")} />
        <path d="M12 438C220 405 520 412 788 445V568H12Z" {...p("meadow")} />

        {/* Tall Palm Tree */}
        <path d="M125 510C132 380 148 265 170 185H204C188 268 176 385 174 510Z" {...p("trunk")} />
        <path d="M185 175C130 120 68 135 48 176C105 174 148 184 185 175Z" {...p("leaf1")} />
        <path d="M188 175C160 105 196 58 242 54C232 108 214 146 188 175Z" {...p("leaf2")} />
        <path d="M192 178C248 125 315 140 336 182C282 178 232 186 192 178Z" {...p("leaf3")} />
        <path d="M185 186C135 208 98 248 92 288C136 254 166 222 185 186Z" {...p("leaf4")} />
        <circle cx="176" cy="196" r="16" {...p("coco1")} />
        <circle cx="204" cy="196" r="16" {...p("coco2")} />

        {/* Friendly Cartoon Lion */}
        <path d="M368 430C330 435 305 405 318 378" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="312" cy="368" rx="18" ry="14" {...p("lionTail")} />
        <rect x="368" y="345" width="136" height="106" rx="48" {...p("lionBody")} />
        <rect x="378" y="428" width="34" height="64" rx="16" {...p("lionLeg1")} />
        <rect x="458" y="428" width="34" height="64" rx="16" {...p("lionLeg2")} />
        {/* Lion Mane */}
        <path d="M436 176L460 194L492 188L502 218L530 232L520 262L534 290L508 310L504 342L472 346L450 368L422 350L390 364L374 338L342 332L346 300L326 276L346 250L342 218L372 210L388 182L418 194Z" {...p("lionMane")} />
        {/* Lion Ears & Face */}
        <circle cx="386" cy="212" r="20" {...p("lionEarL")} />
        <circle cx="484" cy="212" r="20" {...p("lionEarR")} />
        <circle cx="435" cy="272" r="58" {...p("lionFace")} />
        <ellipse cx="435" cy="292" rx="28" ry="20" {...p("lionSnout")} />
        <path d="M424 282H446L435 294Z" {...p("lionNose")} />
        <circle cx="414" cy="258" r="6" fill="#1E293B" />
        <circle cx="456" cy="258" r="6" fill="#1E293B" />
        <path d="M422 302C430 310 440 310 448 302" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />

        {/* Playful Cartoon Monkey */}
        <path d="M680 428C722 418 742 365 715 332" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="635" cy="405" rx="48" ry="58" {...p("monkeyBody")} />
        <ellipse cx="635" cy="410" rx="28" ry="38" {...p("monkeyBelly")} />
        <rect x="600" y="448" width="24" height="44" rx="12" {...p("monkeyLeg1")} />
        <rect x="646" y="448" width="24" height="44" rx="12" {...p("monkeyLeg2")} />
        <circle cx="585" cy="316" r="22" {...p("monkeyEarL")} />
        <circle cx="685" cy="316" r="22" {...p("monkeyEarR")} />
        <circle cx="635" cy="322" r="46" {...p("monkeyHead")} />
        <ellipse cx="635" cy="336" rx="34" ry="24" {...p("monkeyFace")} />
        <circle cx="620" cy="316" r="5" fill="#1E293B" />
        <circle cx="650" cy="316" r="5" fill="#1E293B" />
        <path d="M622 342C630 350 640 350 648 342" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />

        {/* Jungle Bushes & Flowers */}
        <path d="M225 516C225 480 265 466 292 486C314 468 354 480 354 516Z" {...p("bush1")} />
        <circle cx="268" cy="524" r="14" {...p("flower1")} />
        <circle cx="545" cy="522" r="16" {...p("flower2")} />
      </svg>
    );
  }

  if (templateId === "cartoon-robot-workshop") {
    return (
      <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
        {/* Lab Background & Floor */}
        <rect x="12" y="12" width="776" height="556" rx="28" {...p("wall")} />
        <rect x="12" y="468" width="776" height="100" rx="20" {...p("floor")} />
        {/* Starry Lab Window */}
        <rect x="52" y="48" width="168" height="148" rx="22" {...p("windowSky")} />
        <circle cx="110" cy="108" r="26" {...p("moon")} />
        <path d="M170 80L176 94L191 96L180 106L183 121L170 114L157 121L160 106L149 96L164 94Z" {...p("winStar")} />

        {/* Big Floating Gears */}
        <circle cx="685" cy="128" r="56" {...p("gear1")} />
        <circle cx="685" cy="128" r="22" {...p("gear1Center")} />
        <circle cx="595" cy="215" r="36" {...p("gear2")} />
        <circle cx="595" cy="215" r="14" {...p("gear2Center")} />

        {/* Giant Cartoon Robot */}
        {/* Antenna */}
        <rect x="392" y="66" width="16" height="36" rx="6" {...p("antStem")} />
        <circle cx="400" cy="52" r="22" {...p("antBulb")} />
        {/* Ears */}
        <rect x="275" y="138" width="26" height="56" rx="10" {...p("earL")} />
        <rect x="499" y="138" width="26" height="56" rx="10" {...p("earR")} />
        {/* Head & Visor */}
        <rect x="300" y="102" width="200" height="132" rx="34" {...p("head")} />
        <rect x="326" y="126" width="148" height="54" rx="18" {...p("visor")} />
        <circle cx="366" cy="153" r="14" {...p("eyeL")} />
        <circle cx="434" cy="153" r="14" {...p("eyeR")} />
        <rect x="352" y="194" width="96" height="22" rx="10" {...p("mouth")} />

        {/* Arms & Claws */}
        <rect x="206" y="268" width="76" height="38" rx="16" {...p("armL")} />
        <path d="M168 258C144 258 144 316 168 316H206V258Z" {...p("clawL")} />
        <rect x="518" y="268" width="76" height="38" rx="16" {...p("armR")} />
        <path d="M632 258C656 258 656 316 632 316H594V258Z" {...p("clawR")} />

        {/* Robot Body & Heart Screen */}
        <rect x="282" y="246" width="236" height="172" rx="32" {...p("torso")} />
        <rect x="322" y="274" width="156" height="96" rx="20" {...p("screen")} />
        <path d="M400 348C400 348 364 326 364 306C364 294 374 286 385 286C393 286 398 291 400 296C402 291 407 286 415 286C426 286 436 294 436 306C436 326 400 348 400 348Z" {...p("heart")} />
        <circle cx="348" cy="394" r="12" {...p("btn1")} />
        <circle cx="400" cy="394" r="12" {...p("btn2")} />
        <circle cx="452" cy="394" r="12" {...p("btn3")} />

        {/* Legs & Boots */}
        <rect x="318" y="418" width="54" height="68" rx="14" {...p("legL")} />
        <rect x="428" y="418" width="54" height="68" rx="14" {...p("legR")} />
        <rect x="300" y="476" width="84" height="44" rx="18" {...p("bootL")} />
        <rect x="416" y="476" width="84" height="44" rx="18" {...p("bootR")} />

        {/* Workbench Props */}
        <rect x="52" y="392" width="118" height="92" rx="14" {...p("table")} />
        <circle cx="110" cy="364" r="26" {...p("flask")} />
      </svg>
    );
  }

  if (templateId === "cartoon-unicorn-meadow") {
    return (
      <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
        <rect x="12" y="12" width="776" height="556" rx="28" {...p("sky")} />
        <circle cx="690" cy="92" r="44" {...p("sun")} />

        {/* 4-Band Giant Rainbow */}
        <path d="M90 365C90 185 235 65 400 65C565 65 710 185 710 365H662C662 212 544 112 400 112C256 112 138 212 138 365Z" {...p("rb1")} />
        <path d="M138 365C138 212 256 112 400 112C544 112 662 212 662 365H616C616 238 518 156 400 156C282 156 184 238 184 365Z" {...p("rb2")} />
        <path d="M184 365C184 238 282 156 400 156C518 156 616 238 616 365H570C570 264 494 200 400 200C306 200 230 264 230 365Z" {...p("rb3")} />

        {/* Distant Hills & Meadow */}
        <path d="M12 395C190 328 380 355 560 392C660 345 730 350 788 380V568H12Z" {...p("hills")} />
        <path d="M12 442C240 412 520 418 788 446V568H12Z" {...p("meadow")} />

        {/* Fluffy Clouds */}
        <path d="M58 362C58 340 84 328 106 336C120 314 152 314 166 336C188 334 206 352 200 374H72C62 374 58 368 58 362Z" {...p("cloudL")} />
        <path d="M598 362C598 340 624 328 646 336C660 314 692 314 706 336C728 334 746 352 740 374H612C602 374 598 368 598 362Z" {...p("cloudR")} />

        {/* Magical Unicorn */}
        {/* Flowing Tail */}
        <path d="M475 340C538 320 582 365 554 428C536 410 510 412 485 385Z" {...p("tail")} />
        {/* Legs & Hooves */}
        <rect x="300" y="405" width="34" height="82" rx="14" {...p("uLeg1")} />
        <rect x="348" y="405" width="34" height="82" rx="14" {...p("uLeg2")} />
        <rect x="424" y="405" width="34" height="82" rx="14" {...p("uLeg3")} />
        <rect x="466" y="405" width="34" height="82" rx="14" {...p("uLeg4")} />
        {/* Body & Neck */}
        <path d="M276 238C276 196 346 192 352 238L358 308C398 292 486 300 502 355C510 388 492 422 454 422H318C284 422 276 382 284 334Z" {...p("uBody")} />
        {/* Wing */}
        <path d="M368 318C410 264 475 268 482 310C454 332 412 342 368 318Z" {...p("wing")} />
        {/* Mane */}
        <path d="M342 206C382 212 396 248 378 276C364 264 352 260 342 252Z" {...p("mane1")} />
        <path d="M350 256C394 262 406 294 388 318C372 308 358 302 350 294Z" {...p("mane2")} />
        {/* Head, Snout, Ear & Horn */}
        <path d="M254 196L288 188L318 196L334 238L296 254C268 260 238 245 236 222C235 208 244 198 254 196Z" {...p("uHead")} />
        <path d="M294 188L312 152L326 192Z" {...p("uEar")} />
        <path d="M266 192L242 124L290 186Z" {...p("horn")} />
        <circle cx="288" cy="214" r="5" fill="#1E293B" />

        {/* Cute Meadow Mushroom & Flowers */}
        <rect x="118" y="476" width="28" height="44" rx="10" {...p("mStem")} />
        <path d="M90 480C90 442 174 442 174 480Z" {...p("mCap")} />
        <circle cx="645" cy="498" r="20" {...p("flower1")} />
        <circle cx="695" cy="512" r="16" {...p("flower2")} />
      </svg>
    );
  }

  if (templateId === "cartoon-pirate-ship") {
    return (
      <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
        <rect x="12" y="12" width="776" height="556" rx="28" {...p("sky")} />
        <circle cx="115" cy="96" r="46" {...p("sun")} />
        <path d="M560 95C560 72 585 60 606 68C618 46 650 44 664 64C686 62 704 80 700 100C700 112 688 120 674 120H576C566 120 560 110 560 95Z" {...p("cloud")} />

        {/* Pirate Island */}
        <path d="M565 445C610 385 725 385 788 445V485H565Z" {...p("island")} />
        <path d="M685 415C690 345 702 292 715 248H738C728 292 720 348 718 415Z" {...p("palmTrunk")} />
        <path d="M724 246C674 206 622 222 606 254C654 250 692 254 724 246Z" {...p("palmL1")} />
        <path d="M728 246C726 186 760 162 784 166C772 204 752 228 728 246Z" {...p("palmL2")} />

        {/* Mast & Sails */}
        <rect x="352" y="110" width="22" height="268" rx="8" {...p("mast")} />
        {/* Flag */}
        <path d="M374 114L448 134L374 156Z" {...p("flag")} />
        {/* Top Sail */}
        <path d="M276 164H450C444 202 444 222 450 248H276C284 222 284 202 276 164Z" {...p("sailTop")} />
        {/* Main Billowing Sail */}
        <path d="M228 264H494C480 308 480 338 494 374H228C244 338 244 308 228 264Z" {...p("sailMain")} />

        {/* Pirate Ship Hull */}
        <path d="M168 378H560L520 478H220Z" {...p("hull")} />
        <rect x="180" y="394" width="368" height="24" rx="8" {...p("deckStripe")} />
        {/* Portholes */}
        <circle cx="272" cy="442" r="18" {...p("port1")} />
        <circle cx="364" cy="442" r="18" {...p("port2")} />
        <circle cx="456" cy="442" r="18" {...p("port3")} />

        {/* Ocean Waves */}
        <path d="M12 468C75 444 135 444 195 468C255 492 315 492 375 468C435 444 495 444 555 468C615 492 685 492 788 464V568H12Z" {...p("seaBack")} />
        <path d="M12 508C85 486 155 486 225 508C295 530 365 530 435 508C505 486 585 486 655 508C715 524 755 522 788 510V568H12Z" {...p("seaFront")} />
      </svg>
    );
  }

  // Default big cartoon: cartoon-train-express
  return (
    <svg viewBox="0 0 800 580" className="w-full h-auto mx-auto">
      <rect x="12" y="12" width="776" height="556" rx="28" {...p("sky")} />
      <circle cx="690" cy="95" r="46" {...p("sun")} />
      {/* Rolling Hills & Track Ground */}
      <path d="M12 375C180 295 360 325 500 375C620 320 710 320 788 365V470H12Z" {...p("hills")} />
      <rect x="12" y="468" width="776" height="100" rx="20" {...p("ground")} />
      <line x1="28" y1="472" x2="772" y2="472" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />

      {/* Puffy Cartoon Steam Clouds */}
      <circle cx="215" cy="188" r="24" {...p("steam1")} />
      <circle cx="255" cy="145" r="34" {...p("steam2")} />
      <circle cx="315" cy="112" r="42" {...p("steam3")} />

      {/* Passenger Carriage */}
      <rect x="444" y="274" width="290" height="156" rx="26" {...p("coachBody")} />
      <path d="M432 274C432 246 746 246 746 274Z" {...p("coachRoof")} />
      <rect x="478" y="302" width="66" height="58" rx="12" {...p("coachWin1")} />
      <rect x="562" y="302" width="66" height="58" rx="12" {...p("coachWin2")} />
      <rect x="646" y="302" width="62" height="58" rx="12" {...p("coachWin3")} />
      <rect x="404" y="388" width="46" height="18" rx="6" {...p("hitch")} />

      {/* Steam Locomotive Engine */}
      <rect x="172" y="212" width="44" height="70" rx="10" {...p("chimney")} />
      <rect x="136" y="272" width="166" height="152" rx="28" {...p("boiler")} />
      <rect x="278" y="206" width="134" height="218" rx="22" {...p("cab")} />
      <path d="M266 208C266 178 424 178 424 208Z" {...p("cabRoof")} />
      <rect x="304" y="232" width="82" height="68" rx="14" {...p("cabWin")} />
      <path d="M136 376L88 430H148Z" {...p("cowcatcher")} />

      {/* Big Train Wheels */}
      <circle cx="195" cy="436" r="38" {...p("w1")} />
      <circle cx="195" cy="436" r="14" {...p("wh1")} />
      <circle cx="290" cy="436" r="38" {...p("w2")} />
      <circle cx="290" cy="436" r="14" {...p("wh2")} />
      <circle cx="378" cy="436" r="38" {...p("w3")} />
      <circle cx="378" cy="436" r="14" {...p("wh3")} />
      <circle cx="515" cy="436" r="36" {...p("w4")} />
      <circle cx="515" cy="436" r="13" {...p("wh4")} />
      <circle cx="662" cy="436" r="36" {...p("w5")} />
      <circle cx="662" cy="436" r="13" {...p("wh5")} />
    </svg>
  );
}
