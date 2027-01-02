/** The Webscape Studio symbol. Dark parts use currentColor so they stay visible on any ground. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="273 172 737 574" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="logo-blue" gradientUnits="userSpaceOnUse" x1="290" y1="470" x2="450" y2="560">
          <stop stopColor="#2b8aff" />
          <stop offset="1" stopColor="#0060ff" />
        </linearGradient>
      </defs>
      <g fill="url(#logo-blue)">
        <path d="M433 312 L472 270 Q494 248 517 269 L551 305 Q569 322 551 341 L505 389 Q492 403 479 389 L434 342 Q420 327 433 312Z" />
        <path d="M289 470 L397 356 Q409 343 422 356 L469 404 Q481 418 469 432 L420 483 Q405 499 420 517 L479 579 Q492 593 479 608 L427 660 Q414 673 400 660 L289 548 Q273 531 273 510 V505 Q273 486 289 470Z" />
        <path d="M437 671 L486 622 Q498 610 512 622 L549 660 Q566 679 549 699 L514 736 Q494 756 474 736 L437 698 Q424 684 437 671Z" />
      </g>
      <g fill="currentColor">
        <path d="M796 360 L822 333 Q843 315 863 333 L889 360 Q902 373 889 387 L849 428 Q836 440 823 428 L796 400 Q778 380 796 360Z" />
        <path d="M870 406 L883 420 L869 434 L856 420Z" />
        <path d="M902 400 Q914 388 927 400 L993 467 Q1010 485 1010 508 Q1010 532 993 549 L811 732 Q787 759 760 733 L731 704 Q705 678 731 652 L860 523 Q875 505 860 483 L854 476 Q843 462 854 449Z" />
        <rect x="613" y="509" width="60" height="61" rx="9" />
      </g>
      <rect x="623" y="172" width="57" height="60" rx="9" fill="#1470ff" />
      <rect x="728" y="263" width="57" height="58" rx="9" fill="#1976ff" />
      <rect x="670" y="372" width="58" height="59" rx="9" fill="#0060ff" />
      <rect x="561" y="421" width="41" height="42" rx="7" fill="#a9c8fa" />
    </svg>
  );
}
