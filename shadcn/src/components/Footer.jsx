import { Button } from "./ui/button";

export default function Footer() {
  return (
    <>
      <section className="container-limiter mb-10">
        <div className="bg-black text-white rounded-xl py-20 p-5 sm:p-10 lg:p-20 text-center space-y-8">
          <h2 className="text-2xl md:text-4xl xl:text-6xl text-center tracking-tight">
            Build faster websites
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-md">
            Pull content from anywhere and serve it fast with Astro's next-gen
            island architecture
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-black hover:bg-gray-200"
          >
            Get Started
          </Button>
        </div>
      </section>
      <footer className="py-10 text-center  text-muted-foreground">
        <p className="text-md">Copyright © 2024. All rights reserved</p>
        <p className="text-sm">Made by Web3Templates</p>
      </footer>
    </>
  );
}
