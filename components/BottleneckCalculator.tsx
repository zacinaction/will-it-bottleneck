'use client';

import { useState, useEffect } from 'react';

interface Component {
  name: string;
  score: number;
}

const CPUs: Component[] = [
  { name: 'Intel Core i9-14900K', score: 100 },
  { name: 'AMD Ryzen 9 7950X', score: 98 },
  { name: 'Intel Core i7-14700K', score: 85 },
  { name: 'AMD Ryzen 7 7800X3D', score: 90 },
  { name: 'Intel Core i5-14600K', score: 70 },
  { name: 'AMD Ryzen 5 7600X', score: 68 },
  { name: 'Intel Core i3-13100', score: 45 },
  { name: 'AMD Ryzen 5 5600X', score: 50 },
];

const GPUs: Component[] = [
  { name: 'NVIDIA RTX 4090', score: 100 },
  { name: 'AMD RX 7900 XTX', score: 95 },
  { name: 'NVIDIA RTX 4080', score: 85 },
  { name: 'AMD RX 7900 XT', score: 80 },
  { name: 'NVIDIA RTX 4070 Ti', score: 70 },
  { name: 'AMD RX 7800 XT', score: 68 },
  { name: 'NVIDIA RTX 4070', score: 60 },
  { name: 'AMD RX 7700 XT', score: 58 },
  { name: 'NVIDIA RTX 4060 Ti', score: 50 },
  { name: 'AMD RX 7600', score: 48 },
  { name: 'NVIDIA RTX 4060', score: 42 },
  { name: 'AMD RX 6600 XT', score: 40 },
];

type Resolution = '1080p' | '1440p' | '4K';
type Workload = 'Gaming' | 'Streaming' | 'Video Editing' | 'Productivity';

interface BottleneckResult {
  percentage: number;
  source: 'CPU-bound' | 'GPU-bound' | 'Balanced';
  explanation: string;
  tier: 'Balanced' | 'Minor' | 'Severe';
}

function calculateBottleneck(
  cpuScore: number,
  gpuScore: number,
  resolution: Resolution,
  workload: Workload
): BottleneckResult {
  // Resolution multipliers (higher resolution = more GPU load)
  const resolutionMultipliers: Record<Resolution, { cpu: number; gpu: number }> = {
    '1080p': { cpu: 1.0, gpu: 0.7 },
    '1440p': { cpu: 0.9, gpu: 0.9 },
    '4K': { cpu: 0.8, gpu: 1.2 },
  };

  // Workload multipliers
  const workloadMultipliers: Record<Workload, { cpu: number; gpu: number }> = {
    Gaming: { cpu: 1.0, gpu: 1.0 },
    Streaming: { cpu: 1.3, gpu: 0.9 },
    'Video Editing': { cpu: 1.2, gpu: 1.1 },
    Productivity: { cpu: 1.1, gpu: 0.8 },
  };

  const resMulti = resolutionMultipliers[resolution];
  const workMulti = workloadMultipliers[workload];

  const adjustedCpu = cpuScore * resMulti.cpu * workMulti.cpu;
  const adjustedGpu = gpuScore * resMulti.gpu * workMulti.gpu;

  const ratio = adjustedCpu / adjustedGpu;
  let percentage: number;
  let source: 'CPU-bound' | 'GPU-bound' | 'Balanced';

  if (ratio > 1.15) {
    // CPU is significantly stronger
    percentage = Math.round((1 - adjustedGpu / adjustedCpu) * 100);
    source = 'GPU-bound';
  } else if (ratio < 0.85) {
    // GPU is significantly stronger
    percentage = Math.round((1 - adjustedCpu / adjustedGpu) * 100);
    source = 'CPU-bound';
  } else {
    // Balanced
    percentage = Math.round(Math.abs(1 - ratio) * 50);
    source = 'Balanced';
  }

  let tier: 'Balanced' | 'Minor' | 'Severe';
  if (percentage < 10) {
    tier = 'Balanced';
  } else if (percentage < 25) {
    tier = 'Minor';
  } else {
    tier = 'Severe';
  }

  let explanation = '';
  if (source === 'Balanced') {
    explanation = `Your CPU and GPU are well-matched for ${workload.toLowerCase()} at ${resolution}. You should experience smooth performance with minimal bottlenecks.`;
  } else if (source === 'CPU-bound') {
    explanation = `Your CPU is limiting performance. Your GPU is waiting for the CPU to process data, especially in ${workload.toLowerCase()} workloads. Consider upgrading your CPU for better performance.`;
  } else {
    explanation = `Your GPU is limiting performance. Your CPU is capable of more, but the GPU can&apos;t keep up at ${resolution} in ${workload.toLowerCase()} scenarios. Consider upgrading your GPU for better performance.`;
  }

  return { percentage, source, explanation, tier };
}

export default function BottleneckCalculator() {
  const [selectedCpu, setSelectedCpu] = useState<Component>(CPUs[0]);
  const [selectedGpu, setSelectedGpu] = useState<Component>(GPUs[0]);
  const [resolution, setResolution] = useState<Resolution>('1440p');
  const [workload, setWorkload] = useState<Workload>('Gaming');
  const [result, setResult] = useState<BottleneckResult | null>(null);

  const handleCalculate = () => {
    const calcResult = calculateBottleneck(
      selectedCpu.score,
      selectedGpu.score,
      resolution,
      workload
    );
    setResult(calcResult);
  };

  // Auto-calculate on mount and when inputs change
  useEffect(() => {
    const calcResult = calculateBottleneck(
      selectedCpu.score,
      selectedGpu.score,
      resolution,
      workload
    );
    setResult(calcResult);
  }, [selectedCpu, selectedGpu, resolution, workload]);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Balanced':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Minor':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Severe':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          PC Bottleneck Calculator
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Select your components and workload type to calculate potential performance
          bottlenecks in your system.
        </p>

        <div className="space-y-6">
          <div>
            <label
              htmlFor="cpu"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              CPU
            </label>
            <select
              id="cpu"
              value={selectedCpu.name}
              onChange={(e) => {
                const cpu = CPUs.find((c) => c.name === e.target.value);
                if (cpu) setSelectedCpu(cpu);
              }}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {CPUs.map((cpu) => (
                <option key={cpu.name} value={cpu.name}>
                  {cpu.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="gpu"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              GPU
            </label>
            <select
              id="gpu"
              value={selectedGpu.name}
              onChange={(e) => {
                const gpu = GPUs.find((g) => g.name === e.target.value);
                if (gpu) setSelectedGpu(gpu);
              }}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {GPUs.map((gpu) => (
                <option key={gpu.name} value={gpu.name}>
                  {gpu.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="resolution"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Resolution
            </label>
            <select
              id="resolution"
              value={resolution}
              onChange={(e) => setResolution(e.target.value as Resolution)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="1080p">1080p (1920x1080)</option>
              <option value="1440p">1440p (2560x1440)</option>
              <option value="4K">4K (3840x2160)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="workload"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Workload Type
            </label>
            <select
              id="workload"
              value={workload}
              onChange={(e) => setWorkload(e.target.value as Workload)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Gaming">Gaming</option>
              <option value="Streaming">Streaming</option>
              <option value="Video Editing">Video Editing</option>
              <option value="Productivity">Productivity</option>
            </select>
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200"
          >
            Calculate Bottleneck
          </button>
        </div>

        {result && (
          <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Results
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${getTierColor(
                  result.tier
                )}`}
              >
                {result.tier}
              </span>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Bottleneck</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {result.percentage}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Primary Bottleneck
                </p>
                <p className="text-xl font-semibold text-gray-900 dark:text-white">
                  {result.source}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Explanation
                </p>
                <p className="text-gray-700 dark:text-gray-300">{result.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
