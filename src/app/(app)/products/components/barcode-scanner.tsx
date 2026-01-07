"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { useScanner } from "@/hooks/use-scanner";
import type { Html5QrcodeResult } from "html5-qrcode";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const SCANNER_ELEMENT_ID = "barcode-scanner-container";

interface BarcodeScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export function BarcodeScanner({ onScanSuccess }: BarcodeScannerProps) {
  const handleSuccess = (decodedText: string, result: Html5QrcodeResult) => {
    stopScanning();
    onScanSuccess(decodedText);
  };

  const { isScanning, error, startScanning, stopScanning } = useScanner({ onScanSuccess: handleSuccess });

  useEffect(() => {
    startScanning(SCANNER_ELEMENT_ID);
    return () => {
      stopScanning();
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div id={SCANNER_ELEMENT_ID} className="w-full h-64 rounded-lg bg-muted overflow-hidden"></div>
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Scanner Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {!isScanning && !error && (
        <p className="text-center text-muted-foreground">Initializing scanner...</p>
      )}
    </div>
  );
}
