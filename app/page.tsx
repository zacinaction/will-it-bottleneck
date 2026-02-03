import BottleneckCalculator from '@/components/BottleneckCalculator';

export default function Home() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Will It Bottleneck?
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Calculate PC performance bottlenecks and optimize your gaming, streaming, and
            content creation setup.
          </p>
        </div>
        <BottleneckCalculator />
      </div>
    </div>
  );
}
