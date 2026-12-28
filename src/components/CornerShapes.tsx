/**
 * The curved shapes in two corners of a page's opening section. The first one
 * reaches up behind the top bar, which stays clear while it is there. The
 * second runs into a card-coloured section below. Needs a `relative` parent.
 */
export default function CornerShapes() {
  return (
    <>
      <svg
        data-corner
        aria-hidden="true"
        viewBox="0 0 360 240"
        className="absolute -top-24 left-0 w-56 text-card sm:w-72 lg:w-[25vw]"
      >
        <path
          fill="currentColor"
          d="M0 0h326c44 62 40 116-4 156-36 32-86 36-140 34C96 187 42 184 0 240Z"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 390 290"
        className="absolute bottom-0 right-0 hidden w-[27vw] text-card lg:block"
      >
        <path
          fill="currentColor"
          d="M390 0v290H34C-8 232-14 176 30 136c36-32 84-38 140-36 96 4 172 10 220-100Z"
        />
      </svg>
    </>
  );
}
