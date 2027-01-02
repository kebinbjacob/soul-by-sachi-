import './SignatureLogo.css';

interface SignatureLogoProps {
  alt?: string;
}

export function SignatureLogo({ alt = 'Soul by Sachi' }: SignatureLogoProps) {
  return (
    <div className="signature-logo">
      <svg
        className="signature-logo__svg"
        viewBox="0 0 1024 447"
        role="img"
        aria-label={alt}
      >
        <defs>
          <mask id="signature-stroke-mask" maskUnits="userSpaceOnUse">
            <rect width="1024" height="447" fill="#000000" />
            {/* 1. S (Soul) */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--1"
              d="M 318 42 C 305 16 245 18 160 58 C 72 98 30 142 36 172 C 44 204 126 226 198 248 C 240 262 246 286 202 302 C 138 318 52 316 48 286 C 46 260 98 226 156 195"
              fill="none"
              stroke="#ffffff"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 2. o */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--2"
              d="M 284 285 C 266 254 246 274 256 303 C 272 306 282 272 260 260 L 288 285"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 3. u */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--3"
              d="M 294 284 L 304 264 L 298 304 L 324 270 L 322 288 C 328 302 346 302 362 292"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 4. l */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--4"
              d="M 366 288 C 386 244 406 206 418 184 C 414 198 380 250 373 296 C 378 314 398 312 420 286"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 5. b */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--5"
              d="M 450 302 C 468 258 480 212 485 194 C 472 222 456 268 456 312 C 464 268 484 254 490 278 C 488 296 472 296 508 284"
              fill="none"
              stroke="#ffffff"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 6. y */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--6"
              d="M 512 284 L 520 274 C 516 304 532 302 548 264 L 538 338 C 516 392 496 428 494 422 C 498 394 536 336 576 283"
              fill="none"
              stroke="#ffffff"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 7. S (Sachi) */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--7"
              d="M 804 140 C 786 124 726 132 664 174 C 624 202 618 224 648 248 C 682 266 742 276 750 294 C 742 312 678 318 642 308 C 640 284 666 254 702 236"
              fill="none"
              stroke="#ffffff"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 8. a */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--8"
              d="M 792 264 C 770 264 762 298 776 304 C 790 298 796 264 796 284 C 798 308 814 308 828 294"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 9. c */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--9"
              d="M 858 262 C 842 258 832 284 838 310 C 850 314 862 304 870 296"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 10. h */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--10"
              d="M 872 296 C 890 250 906 206 912 192 C 902 214 876 270 876 308 C 890 274 906 264 910 296 C 914 308 928 302 940 291"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 11. i stem */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--11"
              d="M 944 290 L 952 272 L 954 306 C 966 306 982 294 992 282"
              fill="none"
              stroke="#ffffff"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 12. i dot */}
            <path
              pathLength={100}
              className="signature-letter signature-letter--12"
              d="M 956 250 L 964 248"
              fill="none"
              stroke="#ffffff"
              strokeWidth="28"
              strokeLinecap="round"
            />
            {/* Safety settle fill so 100% of fine edges lock in cleanly after writing */}
            <rect
              className="signature-stroke-settle"
              width="1024"
              height="447"
              fill="#ffffff"
            />
          </mask>
        </defs>

        <image
          href="/signature.png"
          width="1024"
          height="447"
          preserveAspectRatio="xMidYMid meet"
          mask="url(#signature-stroke-mask)"
        />
      </svg>
    </div>
  );
}
