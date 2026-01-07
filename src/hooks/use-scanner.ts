"use client";

import { useEffect, useState, useRef } from 'react';
import { Html5Qrcode, Html5QrcodeError, Html5QrcodeResult } from 'html5-qrcode';

type UseScannerProps = {
  onScanSuccess: (decodedText: string, result: Html5QrcodeResult) => void;
  onScanFailure?: (error: Html5QrcodeError) => void;
};

export function useScanner({ onScanSuccess, onScanFailure }: UseScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startScanning = async (elementId: string) => {
    if (isScanning || !document.getElementById(elementId)) {
      return;
    }

    try {
      const newScanner = new Html5Qrcode(elementId);
      scannerRef.current = newScanner;

      const cameras = await Html5Qrcode.getCameras();
      if (cameras && cameras.length) {
        setIsScanning(true);
        setError(null);
        await newScanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 150 },
          },
          onScanSuccess,
          onScanFailure || ((error) => console.warn(`Code scan error = ${error}`))
        );
      } else {
        setError("No cameras found on this device.");
      }
    } catch (err) {
      console.error("Failed to start scanner", err);
      setError("Failed to start scanner. Please check camera permissions.");
      setIsScanning(false);
    }
  };

  const stopScanning = async () => {
    if (scannerRef.current && isScanning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (err) {
        console.error("Failed to stop scanner cleanly", err);
        setError("Error stopping the scanner.");
      } finally {
        setIsScanning(false);
      }
    }
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (scannerRef.current) {
        stopScanning();
      }
    };
  }, []);

  return { isScanning, error, startScanning, stopScanning };
}
