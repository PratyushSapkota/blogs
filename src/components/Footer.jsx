import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-[#deb887] py-6">
      <div className="mx-auto flex max-w-3xl items-center justify-center px-5">
        <SocialLinks />
      </div>
    </footer>
  );
}
