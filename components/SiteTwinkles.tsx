type SiteTwinklesProps = {
  variant?: number;
};

const starLayouts = [
  [
    { left: "8%", top: "17%" },
    { left: "34%", top: "68%" },
    { right: "12%", top: "28%" },
    { right: "37%", bottom: "14%" },
    { left: "72%", top: "82%" },
  ],
  [
    { left: "18%", top: "72%" },
    { left: "47%", top: "19%" },
    { right: "9%", top: "54%" },
    { right: "42%", bottom: "11%" },
    { left: "78%", top: "38%" },
  ],
  [
    { left: "6%", top: "48%" },
    { left: "28%", top: "12%" },
    { right: "18%", top: "76%" },
    { right: "47%", top: "41%" },
    { left: "67%", bottom: "9%" },
  ],
  [
    { left: "15%", top: "24%" },
    { left: "56%", top: "79%" },
    { right: "7%", top: "13%" },
    { right: "31%", bottom: "26%" },
    { left: "82%", top: "54%" },
  ],
  [
    { left: "11%", top: "81%" },
    { left: "39%", top: "31%" },
    { right: "14%", top: "43%" },
    { right: "52%", bottom: "13%" },
    { left: "74%", top: "16%" },
  ],
  [
    { left: "22%", top: "14%" },
    { left: "64%", top: "63%" },
    { right: "5%", top: "34%" },
    { right: "39%", bottom: "8%" },
    { left: "7%", top: "56%" },
  ],
  [
    { left: "5%", top: "29%" },
    { left: "44%", top: "84%" },
    { right: "22%", top: "18%" },
    { right: "8%", bottom: "22%" },
    { left: "79%", top: "49%" },
  ],
  [
    { left: "17%", top: "59%" },
    { left: "53%", top: "11%" },
    { right: "11%", top: "82%" },
    { right: "45%", bottom: "21%" },
    { left: "88%", top: "32%" },
  ],
];

export default function SiteTwinkles({ variant = 0 }: SiteTwinklesProps) {
  const layout = starLayouts[variant % starLayouts.length];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {layout.map((position, index) => (
        <span
          key={index}
          className="site-twinkle"
          style={{ ...position, animationDelay: `${index * 0.53}s` }}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3 w-3">
            <path
              fill="#D4AF37"
              d="M6 0 7.5 4.5 12 6 7.5 7.5 6 12 4.5 7.5 0 6 4.5 4.5Z"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
