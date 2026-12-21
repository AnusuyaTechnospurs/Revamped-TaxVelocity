export const brandLogoPath = "/assets/images/tax-velocity-logo.svg";

export function BrandLogo({ priority = false }: { priority?: boolean }) {
  return (
    <img src={brandLogoPath} alt="" width={708} height={157}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
  );
}
