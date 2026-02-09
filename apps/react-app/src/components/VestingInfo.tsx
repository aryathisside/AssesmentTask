import React from 'react';

interface VestingData {
  beneficiary: string;
  totalAmount: string;
  released: string;
  releasableAmount: string;
  startTime: number;
  duration: number;
}

interface VestingInfoProps {
  data: VestingData;
  isLoading: boolean;
  onRelease: () => void;
  isReleasing: boolean;
}

/**
 * VestingInfo Component
 * 
 * Displays vesting schedule information and release button
 */
export const VestingInfo: React.FC<VestingInfoProps> = ({
  data,
  isLoading,
  onRelease,
  isReleasing,
}) => {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  const getVestingProgress = () => {
    const now = Math.floor(Date.now() / 1000);
    const end = data.startTime + data.duration;
    
    if (now < data.startTime) return 0;
    if (now >= end) return 100;
    
    return ((now - data.startTime) / data.duration) * 100;
  };

  const getVestingStatus = () => {
    const now = Math.floor(Date.now() / 1000);
    const end = data.startTime + data.duration;
    
    if (now < data.startTime) return 'Not Started';
    if (now >= end) return 'Completed';
    return 'In Progress';
  };

  const formatDuration = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    
    return parts.length > 0 ? parts.join(' ') : '< 1m';
  };

  const progress = getVestingProgress();
  const status = getVestingStatus();
  const canRelease = parseFloat(data.releasableAmount) > 0;

  if (isLoading) {
    return (
      <div className="p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
        <div className="flex items-center justify-center gap-3 py-12">
          <span className="icon-[carbon--hourglass] text-3xl animate-spin text-blue-600 dark:text-blue-400" />
          <span className="text-gray-600 dark:text-gray-400 text-lg">Loading vesting data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
            <span className="icon-[carbon--timer] text-2xl text-white" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Vesting Contract Information
          </h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 ml-14">
          Current status and available actions
        </p>
      </div>

      {/* Beneficiary */}
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
          Beneficiary Address
        </label>
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
          <div className="p-2 bg-blue-600 rounded-lg">
            <span className="icon-[carbon--user-avatar] text-white text-xl" />
          </div>
          <code className="text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
            {data.beneficiary}
          </code>
        </div>
      </div>

      {/* Vesting Schedule */}
      <div className="space-y-4 p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-100 dark:border-purple-800">
        <div className="flex items-center gap-2 mb-3">
          <span className="icon-[carbon--calendar] text-purple-600 dark:text-purple-400 text-xl" />
          <h3 className="font-bold text-gray-800 dark:text-gray-200">
            Vesting Schedule
          </h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Start Time</div>
            <div className="font-mono text-xs text-gray-800 dark:text-gray-200">{formatDate(data.startTime)}</div>
          </div>
          <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Duration</div>
            <div className="font-semibold text-lg text-purple-600 dark:text-purple-400">{formatDuration(data.duration)}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 mt-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-gray-700 dark:text-gray-300">Progress</span>
            <span className="text-purple-600 dark:text-purple-400 font-bold">{progress.toFixed(1)}%</span>
          </div>
          <div className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className={`inline-block w-2 h-2 rounded-full ${
              status === 'In Progress' ? 'bg-green-500 animate-pulse' : 
              status === 'Completed' ? 'bg-blue-500' : 'bg-gray-400'
            }`} />
            <span className="text-gray-600 dark:text-gray-400">
              Status: <span className="font-semibold text-gray-800 dark:text-gray-200">{status}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="icon-[carbon--wallet] text-white/80 text-lg" />
              <div className="text-xs uppercase tracking-wider text-blue-100 font-semibold">Total Vested</div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {parseFloat(data.totalAmount).toFixed(4)}
            </div>
            <div className="text-sm text-blue-100 font-medium">ETH</div>
          </div>
        </div>
        
        <div className="relative p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="icon-[carbon--checkmark-filled] text-white/80 text-lg" />
              <div className="text-xs uppercase tracking-wider text-purple-100 font-semibold">Already Released</div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {parseFloat(data.released).toFixed(4)}
            </div>
            <div className="text-sm text-purple-100 font-medium">ETH</div>
          </div>
        </div>
        
        <div className={`relative p-6 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 ${
          canRelease 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600'
            : 'bg-gradient-to-br from-gray-400 to-gray-500'
        }`}>
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-lg ${
                canRelease ? 'icon-[carbon--currency-dollar] text-white/80' : 'icon-[carbon--time] text-white/80'
              }`} />
              <div className={`text-xs uppercase tracking-wider font-semibold ${
                canRelease ? 'text-green-100' : 'text-gray-100'
              }`}>
                Available to Release
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {parseFloat(data.releasableAmount).toFixed(4)}
            </div>
            <div className={`text-sm font-medium ${
              canRelease ? 'text-green-100' : 'text-gray-100'
            }`}>
              ETH
            </div>
          </div>
          {canRelease && (
            <div className="absolute bottom-2 right-2">
              <span className="icon-[carbon--arrow-up-right] text-white/30 text-2xl" />
            </div>
          )}
        </div>
      </div>

      {/* Release Button */}
      <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onRelease}
          disabled={!canRelease || isReleasing}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform ${
            canRelease && !isReleasing
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95'
              : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed opacity-60'
          }`}
        >
          {isReleasing ? (
            <span className="flex items-center justify-center gap-3">
              <span className="icon-[carbon--hourglass] animate-spin text-2xl" />
              <span>Processing Release...</span>
            </span>
          ) : canRelease ? (
            <span className="flex items-center justify-center gap-3">
              <span className="icon-[carbon--currency-dollar] text-2xl" />
              <span>Release Vested ETH</span>
              <span className="icon-[carbon--arrow-right] text-xl" />
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <span className="icon-[carbon--locked] text-xl" />
              <span>No ETH Available to Release</span>
            </span>
          )}
        </button>
        
        {!canRelease && status === 'In Progress' && (
          <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-xs text-center text-amber-700 dark:text-amber-400 flex items-center justify-center gap-2">
              <span className="icon-[carbon--time]" />
              Tokens are still vesting. Check back later for available ETH.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
