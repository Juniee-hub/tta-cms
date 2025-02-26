import { useState } from "react";
import BeatLoader from "react-spinners/BeatLoader";

function LoadingDialog({ isOpen }) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
      <BeatLoader
        color='#6edeac'
        loading={true}
        aria-label="Loading Spinner"
        data-testid="loader"
        className="block mx-auto"
      />
    </div>
  );
}

export default LoadingDialog;