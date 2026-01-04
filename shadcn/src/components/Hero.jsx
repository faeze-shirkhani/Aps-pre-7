import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section className="container-section grid grid-cols-1 lg:grid-cols-2 items-center">
      <div className="space-y-6">
        <h1>
          Scalable Apps <br /> with frameworks
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
          voluptate et neque earum iste hic consequatur...
        </p>
        <div className="flex gap-4">
          <Button size="lg" className="rounded-md">
            Download for Free
          </Button>
          <Button size="lg" variant="outline" className="rounded-md">
            Github Repo
          </Button>
        </div>
      </div>
      <div className="flex justify-center">
        <img src="/images/hero-source.svg" alt="" />
      </div>
    </section>
  );
}
