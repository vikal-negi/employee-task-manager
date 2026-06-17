'use client';

type FooterProps = {
  backgroundColor?: string;
  paddingY?: string;
};

export function Footer({ backgroundColor = '#000', paddingY = '3rem' }: FooterProps) {
  return (
    <footer
      className="text-center text-sm text-gray-400"
      style={{ backgroundColor, padding: `${paddingY} 1.5rem` }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4">
        <p className="text-base font-semibold tracking-[0.4em] text-gray-200">
          Converiqo.ai — One Platform. Endless Salon Workflows.
        </p>
        <p>© 2025 Converiqo.ai. All rights reserved.</p>
        <p className="text-xs tracking-[0.35em]">
          Privacy Policy • Terms of Use • Contact Support
        </p>
      </div>
    </footer>
  );
}

