import BeatLoader from "react-spinners/BeatLoader";

interface LoadingProps {
  isLoading: boolean;
}

function LoadingDialog({ isLoading }: LoadingProps) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-[9999]">
      <BeatLoader
        color='#6edeac'
        size={15}
        loading={true}
        speedMultiplier={1}
        aria-label="로딩 중"
        data-testid="loader"
      />
    </div>
  );
}

export default LoadingDialog;