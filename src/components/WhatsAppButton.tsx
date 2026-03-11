export function WhatsAppButton() {
  const phone = "628578180096";
  const message = encodeURIComponent(
    "Halo, PT Nafcon, Saya mendapatkan informasi ini dari website, dan ada yang mau saya tanyakan?",
  );
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
      style={{ backgroundColor: "#25D366" }}
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8"
        fill="white"
        aria-hidden="true"
      >
        <path d="M16.003 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.363.632 4.672 1.832 6.695L2.667 29.333l6.819-1.789A13.28 13.28 0 0 0 16.003 29.333C23.366 29.333 29.333 23.363 29.333 16S23.366 2.667 16.003 2.667zm0 24.267a11.006 11.006 0 0 1-5.617-1.543l-.401-.238-4.046 1.062 1.08-3.944-.263-.415A10.981 10.981 0 0 1 5.04 16c0-6.045 4.918-10.96 10.963-10.96C22.043 5.04 26.96 9.955 26.96 16c0 6.044-4.917 10.934-10.957 10.934zm6.012-8.196c-.33-.165-1.95-.962-2.252-1.071-.303-.11-.524-.165-.744.165s-.854 1.071-1.046 1.291c-.193.22-.385.247-.714.082-.33-.165-1.394-.514-2.654-1.637-.981-.874-1.643-1.953-1.836-2.283-.193-.33-.021-.508.145-.672.15-.148.33-.385.496-.578.165-.193.22-.33.33-.55.11-.22.055-.413-.027-.578-.083-.165-.744-1.793-1.019-2.455-.269-.644-.541-.557-.744-.567l-.633-.011c-.22 0-.578.082-.88.413-.302.33-1.155 1.128-1.155 2.753s1.183 3.193 1.347 3.413c.165.22 2.327 3.554 5.64 4.986.789.341 1.404.545 1.883.697.791.252 1.511.217 2.081.132.635-.095 1.95-.797 2.225-1.567.275-.769.275-1.428.193-1.567-.082-.138-.302-.22-.632-.385z" />
      </svg>
    </a>
  );
}
