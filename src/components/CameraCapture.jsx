import React, { useRef, useEffect, useState } from "react";
import axios from "axios";

const CameraCapture = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  // Ask for camera permission
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        console.error("Camera access denied:", err);
      });
  }, []);

  // Capture Image
  const capturePhoto = () => {
    const context = canvasRef.current.getContext("2d");
    context.drawImage(videoRef.current, 0, 0, 300, 200);
    const imageData = canvasRef.current.toDataURL("image/png");
    setCapturedImage(imageData);
  };

  // Upload Image to backend
  const uploadPhoto = async () => {
    try {
      await axios.post("http://localhost:5000/upload", { image: capturedImage });
      alert("Uploaded Successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Upload failed ❌");
    }
  };

  return (
    <div className="p-4 flex flex-col items-center">
      <h2 className="text-xl font-bold mb-2">📸 Capture Issue</h2>

      <video ref={videoRef} autoPlay playsInline width="300" className="rounded-lg border shadow-md"></video>
      <br />

      <button
        onClick={capturePhoto}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2"
      >
        Capture
      </button>

      <canvas ref={canvasRef} width="300" height="200" className="hidden"></canvas>

      {capturedImage && (
        <div className="mt-4">
          <h3 className="font-semibold">Preview:</h3>
          <img src={capturedImage} alt="Captured" className="rounded-lg border shadow-md" />
          <br />
          <button
            onClick={uploadPhoto}
            className="bg-green-500 text-white px-4 py-2 rounded-lg mt-2"
          >
            Upload
          </button>
        </div>
      )}
    </div>
  );
};

export default CameraCapture;
