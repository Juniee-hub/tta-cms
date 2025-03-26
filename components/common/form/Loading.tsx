import BeatLoader from "react-spinners/BeatLoader";

interface LoadingProps {
  isLoading: boolean;
  downloadProgress?: number;
}

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="w-[300px] h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-blue-500 transition-all duration-300 ease-in-out"
        style={{ width: `${progress}%` }}
      />
    </div>
    <div className="text-sm text-white">
      다운로드 중... {progress}%
    </div>
  </div>
);

function LoadingDialog({ isLoading, downloadProgress }: LoadingProps) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-4 bg-black bg-opacity-70 z-[9999]">
      <BeatLoader
        color="#6edeac"
        size={15}
        loading={true}
        speedMultiplier={1}
        aria-label="로딩 중"
        data-testid="loader"
      />
      {downloadProgress && <ProgressBar progress={downloadProgress} />}
    </div>
  );
}

export default LoadingDialog;