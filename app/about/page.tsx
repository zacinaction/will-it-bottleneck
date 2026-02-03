export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          About Will It Bottleneck?
        </h1>
        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-p:text-gray-700 dark:prose-p:text-gray-300">
          <p>
            Will It Bottleneck? is a comprehensive resource for PC builders, gamers, and
            content creators who want to optimize their system performance. Our mission is
            to help you understand how different components interact and identify potential
            bottlenecks before you build or upgrade your PC.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            What We Do
          </h2>
          <p>
            We provide a free, easy-to-use bottleneck calculator that analyzes your CPU,
            GPU, resolution, and workload type to estimate performance imbalances. Whether
            you&apos;re gaming at 4K, streaming your gameplay, or editing videos, our
            calculator helps you make informed decisions about your hardware.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            Our Mission
          </h2>
          <p>
            Building or upgrading a PC can be overwhelming. With so many components and
            configurations available, it&apos;s easy to create an unbalanced system that
            doesn&apos;t perform as expected. We&apos;re here to simplify that process
            and help you build a system that delivers the performance you need.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
            For Everyone
          </h2>
          <p>
            Whether you&apos;re a first-time builder or an experienced enthusiast, Will It
            Bottleneck? provides the tools and information you need to make smart hardware
            choices. Our blog covers topics ranging from basic PC building concepts to
            advanced optimization techniques.
          </p>
        </div>
      </div>
    </div>
  );
}
